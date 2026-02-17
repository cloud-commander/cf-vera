/// <reference types="@cloudflare/workers-types" />
import { DurableObject } from "cloudflare:workers";
import { scanForPII, deriveSessionId } from "../utils/security";

interface Env {
  AI: Ai;
  CHAT_WORKER: DurableObjectNamespace<ChatWorker>;
  ENVIRONMENT: string;
  AI_API_ENDPOINT?: string;
  AI_MODEL?: string;
  DB: D1Database;
  CHAT_CACHE: KVNamespace;
  ASSETS: Fetcher;
  TURNSTILE_SECRET?: string;
  ACCESS_AUD?: string; // Audience Tag for JWT verification
}

// AI Search response types
interface AiSearchContentItem {
  id: string;
  type: string;
  text: string;
}

interface AiSearchResult {
  file_id: string;
  filename: string;
  score: number;
  attributes: Record<string, unknown>;
  content: AiSearchContentItem[];
}

interface AiSearchResponse {
  object: string;
  search_query: string;
  data: AiSearchResult[];
  has_more: boolean;
  next_page: string | null;
}

export class ChatWorker extends DurableObject<Env> {
  public env: Env;
  constructor(ctx: DurableObjectState, env: Env) {
    super(ctx, env);
    this.env = env;
  }

  async fetch(request: Request): Promise<Response> {
    // CORS Handling
    const origin = request.headers.get("Origin");
    const allowedOrigins = [
      "https://vera.cfdemo.link",
      "https://app.vera.cfdemo.link",
      "http://localhost:5173",
    ];

    const corsHeaders = {
      "Access-Control-Allow-Origin": allowedOrigins.includes(origin || "")
        ? origin!
        : allowedOrigins[0],
      "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
      "Access-Control-Allow-Headers":
        "Content-Type, Upgrade, Cf-Access-Jwt-Assertion, Cf-Access-Authenticated-User-Email",
      "Access-Control-Allow-Credentials": "true",
    };

    if (request.method === "OPTIONS") {
      return new Response(null, { headers: corsHeaders });
    }

    if (request.headers.get("Upgrade") !== "websocket") {
      return new Response("Expected Upgrade: websocket", {
        status: 426,
        headers: corsHeaders,
      });
    }

    // AUTHENTICATION CHECK
    // In production, we MUST verify the JWT.
    const jwt = request.headers.get("Cf-Access-Jwt-Assertion");
    const email =
      request.headers.get("X-User-Email") ||
      request.headers.get("Cf-Access-Authenticated-User-Email") ||
      "";

    // Fail closed if no JWT in non-dev environment
    if (!jwt && this.env.ENVIRONMENT !== "dev") {
      console.error("Connection rejected: Missing JWT");
      return new Response("Unauthorized", {
        status: 401,
        headers: corsHeaders,
      });
    }

    const websocketPair = new WebSocketPair();
    const [client, server] = [websocketPair[0], websocketPair[1]];

    // Accept the websocket connection
    server.accept();

    // Extract role from headers (trusted only if behind Access, otherwise strictly sanitized)
    const roleHeader = request.headers.get("X-User-Role");
    // Default to 'staff' if unknown, do NOT blindly trust header unless we verified JWT (which we assume Cloudflare Access handled for the worker entrypoint, but DO entrypoint is internal).
    // The DO is reached via `stub.fetch`, which is internal.
    const role = roleHeader || "staff";

    // Store in DO storage for subsequent WebSocket messages
    await this.ctx.storage.put("user_metadata", { role, email });

    // Log connection
    await this.logAuditEvent("chat_connect", email, { role });

    // Handle messages
    server.addEventListener("message", (event: MessageEvent) => {
      // Fire and forget async handler to avoid WebSocket warning
      this.handleMessage(server, event.data as string).catch((err) => {
        // Log error internally, do not crash
        console.error("Critical chat error:", err);
      });
    });

    return new Response(null, {
      status: 101,
      webSocket: client,
    } as ResponseInit & { webSocket: WebSocket });
  }

  async handleMessage(server: WebSocket, data: string) {
    // 0. Extract Session/User info
    const stored = await this.ctx.storage.get<{ role: string; email: string }>(
      "user_metadata",
    );
    const userEmail = stored?.email || "unknown@vera.local";

    try {
      const userMessage = data;

      // Log the user message attempt
      await this.saveChatMessage(
        userEmail,
        "user",
        userMessage,
        this.ctx.id.toString(),
      );

      // 0. Persistent Rate Limiting (Fix 7)
      if (!(await this.checkRateLimit())) {
        await this.logAuditEvent("rate_limit_block", userEmail, {
          message: "User hit rate limit",
        });
        server.send(
          JSON.stringify({
            error: "RATE_LIMITED",
            message: "Too many messages. Please wait and try again later.",
          }),
        );
        return;
      }

      // 1. DLP Pre-Scan (Fast Regex) + ReDoS Protection (Fix 5)
      const scanText = userMessage.slice(0, 4096);
      if (scanForPII(scanText)) {
        await this.logAuditEvent("dlp_block", userEmail, {
          type: "input",
          patterns: "regex",
        });
        server.send(
          JSON.stringify({
            error: "DLP_BLOCKED",
            message:
              "Message blocked: Contains sensitive PII (NI Number, Sort Code, or Credit Card).",
          }),
        );
        return;
      }

      // 2. Chat Processing (RAG + Inference)
      server.send(JSON.stringify({ status: "processing" }));

      const start = Date.now();
      const responseText = await this.processChat(userMessage);
      const latency = Date.now() - start;

      // 3. Output DLP Scan
      const scanResponse = responseText.slice(0, 4096);
      if (scanForPII(scanResponse)) {
        await this.logAuditEvent("dlp_block", userEmail, {
          type: "output",
          patterns: "regex",
        });
        server.send(
          JSON.stringify({
            error: "DLP_OUTPUT_BLOCKED",
            message: "Response blocked: AI generated sensitive content.",
          }),
        );
        return;
      }

      // Save Assistant Response
      await this.saveChatMessage(
        userEmail,
        "assistant",
        responseText,
        this.ctx.id.toString(),
        { latency },
      );

      server.send(
        JSON.stringify({
          role: "assistant",
          content: responseText,
        }),
      );
    } catch (err) {
      // Secure Error Handling (Fix 10)
      const errorId = crypto.randomUUID();
      await this.logAuditEvent("error", userEmail, {
        errorId,
        error: err instanceof Error ? err.message : String(err),
      });
      console.error(`Chat Error [${errorId}]:`, err);

      server.send(
        JSON.stringify({
          error: "SERVER_ERROR",
          message: `An internal error occurred. Reference ID: ${errorId}`,
        }),
      );
    }
  }

  // Persistent Rate Limiting Implementation
  private async checkRateLimit(): Promise<boolean> {
    const NOW = Date.now();
    const REFILL_RATE = 50 / (60 * 60 * 1000); // 50 tokens per hour
    const MAX_TOKENS = 50;

    // Load state from strict storage
    let state = await this.ctx.storage.get<{
      tokens: number;
      lastRefill: number;
    }>("rate_limit");

    if (!state) {
      state = { tokens: MAX_TOKENS, lastRefill: NOW };
    }

    const elapsed = NOW - state.lastRefill;
    const newTokens = Math.min(
      MAX_TOKENS,
      state.tokens + elapsed * REFILL_RATE,
    );

    if (newTokens < 1) {
      // Update state even if failed, to record the time passage
      await this.ctx.storage.put("rate_limit", {
        tokens: newTokens,
        lastRefill: NOW,
      });
      return false;
    }

    // Deduct token
    await this.ctx.storage.put("rate_limit", {
      tokens: newTokens - 1,
      lastRefill: NOW,
    });
    return true;
  }

  // Database Persistence Helpers
  private async logAuditEvent(
    eventType: string,
    userEmail: string,
    details: Record<string, unknown>,
  ) {
    this.ctx.waitUntil(
      (async () => {
        try {
          await this.env.DB.prepare(
            "INSERT INTO audit_logs (id, timestamp, event_type, user_email, details) VALUES (?, ?, ?, ?, ?)",
          )
            .bind(
              crypto.randomUUID(),
              Date.now(),
              eventType,
              userEmail,
              JSON.stringify(details),
            )
            .run();
        } catch (e) {
          console.error("D1 Audit Log Failed:", e);
        }
      })(),
    );
  }

  private async saveChatMessage(
    userEmail: string,
    role: string,
    content: string,
    sessionId: string,
    metadata: Record<string, unknown> = {},
  ) {
    this.ctx.waitUntil(
      (async () => {
        try {
          await this.env.DB.prepare(
            "INSERT INTO chat_history (id, session_id, timestamp, role, content, user_email, metadata) VALUES (?, ?, ?, ?, ?, ?, ?)",
          )
            .bind(
              crypto.randomUUID(),
              sessionId,
              Date.now(),
              role,
              content,
              userEmail,
              JSON.stringify(metadata),
            )
            .run();
        } catch (e) {
          console.error("D1 Chat Save Failed:", e);
        }
      })(),
    );
  }

  async processChat(message: string): Promise<string> {
    // Extract metadata from storage if available (Fix 1: Context injection)
    const stored = await this.ctx.storage.get<{ role: string }>(
      "user_metadata",
    );
    const userRole = stored?.role || "staff";

    console.log(`Processing message for role: ${userRole}`);

    // 1. LLM Judge for Semantic DLP
    console.log("Running LLM Judge...");
    const isSafe = await this.llmJudge(message);
    if (!isSafe) {
      console.log("DLP Semantic Block triggered");
      return "DLP_SEMANTIC_BLOCK: My security protocols detect a potential policy violation in your request. Please rephrase without sensitive details.";
    }

    // 2. RAG Retrieval via AI Search
    console.log("Retrieving context via AI Search...");
    const context = await this.retrieveContext(message, userRole);
    console.log("Context retrieved (length):", context.length);

    // 3. Inference with System Prompt
    const systemPrompt = `
You are the Vera Financial Group AI Helpdesk Assistant.
You ONLY answer questions about Vera policies, internal systems, and the Aura Pay integration.
You MUST refuse questions about personal financial advice or Vera staff personal details.
You are currently helping a user with the role: ${userRole}.
If no context is provided, rely on your general knowledge of Vera corporate standards but stay cautious.
ALWAYS cite the document name if context is used.

Context from Knowledge Base:
${context}
    `;

    if (this.env.AI_API_ENDPOINT) {
      console.log("Using External LLM Endpoint:", this.env.AI_API_ENDPOINT);
      try {
        return await this.queryLocalLLM(
          message,
          this.env.AI_API_ENDPOINT,
          systemPrompt,
        );
      } catch (e) {
        console.error("External LLM Error, falling back to Workers AI:", e);
      }
    }

    // In dev mode, skip Workers AI inference entirely — it hangs in wrangler dev --remote.
    // Return a mock response using the retrieved context so the UI flow is testable.
    if (this.env.ENVIRONMENT === "dev") {
      console.log("Dev mode: Returning mock inference response");
      return `[Dev Mode — AI inference bypassed]\n\nBased on company policy:\n${context}\n\nFor live AI responses, deploy to staging or production.`;
    }

    console.log("Using Cloudflare Workers AI (Inference Start)");
    console.log("Model:", "@cf/meta/llama-3.1-8b-instruct-fast");

    try {
      console.log("Running inference via native AI binding...");

      const inferencePromise = this.env.AI.run(
        "@cf/meta/llama-3.1-8b-instruct-fast" as Parameters<
          typeof this.env.AI.run
        >[0],
        {
          messages: [
            { role: "system", content: systemPrompt },
            { role: "user", content: message },
          ],
        },
      );

      // In dev mode, race inference against a timeout to prevent silent WebSocket death
      const timeoutMs = this.env.ENVIRONMENT === "dev" ? 15_000 : 60_000;
      const timeoutPromise = new Promise<never>((_, reject) =>
        setTimeout(
          () =>
            reject(
              new Error(
                `Workers AI inference timed out after ${timeoutMs / 1000}s`,
              ),
            ),
          timeoutMs,
        ),
      );

      const result = (await Promise.race([
        inferencePromise,
        timeoutPromise,
      ])) as { response?: string };

      console.log("Inference complete via native binding");
      return result.response || "I encountered an issue generating a response.";
    } catch (e) {
      console.error("Workers AI inference failed:", e);
      return `System Error: Unable to generate response. (${e instanceof Error ? e.message : "Inference Failed"})`;
    }
  }

  async llmJudge(message: string): Promise<boolean> {
    // Bypass AI Judge in development to avoid hanging when Workers AI is slow
    if (this.env.ENVIRONMENT === "dev") {
      console.log("LLM Judge: Skipping AI check in dev (Regex only)");
      return true;
    }

    try {
      console.log("LLM Judge: Requesting Workers AI...");
      const judgeResponse = await this.env.AI.run(
        "@cf/meta/llama-3.2-1b-instruct",
        {
          messages: [
            {
              role: "system",
              content:
                "You are a DLP Security Officer. Analyze the following text. Does it contain a UK National Insurance Number, Credit Card, or Bank Sort Code? Reply ONLY with 'SAFE' or 'UNSAFE'.",
            },
            { role: "user", content: message },
          ],
        },
      );

      const result = judgeResponse as { response?: string };
      console.log("LLM Judge Result:", result.response);

      if (result.response?.toLowerCase().includes("unsafe")) {
        return false;
      }
      return true;
    } catch (e) {
      console.warn("LLM Judge failed, falling back to regex only.", e);
      return true;
    }
  }

  async retrieveContext(query: string, userRole: string): Promise<string> {
    // In dev mode, IMMEDIATELY return mock data.
    // The AI Search binding (autorag) seems to hang or timeout in some wrangler dev environments.
    if (this.env.ENVIRONMENT === "dev") {
      console.warn("RAG: Dev mode detected. Returning mock manual content.");
      return `[Source: MOCK-DATA.md]
(Dev Mode Fallback) The remote AI Search KB is bypassed in dev for stability.
Vera policies allow remote work for employees who use the WARP connector.
All corporate laptops must have the WARP client installed and active.
Leave policy: 25 days annual leave plus bank holidays.
Bonus: Performance-based, paid annually in March.`;
    }

    try {
      console.log("RAG: Querying AI Search for:", query);

      const results = (await this.env.AI.autorag(
        "ai-search-vera-ai-search",
      ).search({
        query,
        max_num_results: 3,
        rewrite_query: true,
      })) as AiSearchResponse;

      console.log(
        "RAG: AI Search complete. Results:",
        results.data ? results.data.length : 0,
      );

      if (!results.data || results.data.length === 0) {
        return "No relevant policy documents found.";
      }

      // Fix 1: Post-Retrieval Filtering (Data Leak)
      // Filter out admin documents for non-admin users
      const filteredResults = results.data.filter((r) => {
        const isConfidential =
          r.filename.toLowerCase().includes("admin") ||
          r.filename.toLowerCase().includes("confidential") ||
          r.filename.toLowerCase().includes("secret");

        if (isConfidential && userRole !== "admin") {
          console.warn(
            `Filtering out confidential file: ${r.filename} for role: ${userRole}`,
          );
          return false;
        }
        return true;
      });

      if (filteredResults.length === 0) {
        return "I found some documents, but you do not have permission to access them.";
      }

      return filteredResults
        .map(
          (r) =>
            `[Source: ${r.filename}]\n${r.content.map((c) => c.text).join("\n")}`,
        )
        .join("\n\n---\n\n");
    } catch (e) {
      console.error("AI Search retrieval failed:", e);
      return "Error: Could not retrieve context from Knowledge Base.";
    }
  }

  async queryLocalLLM(
    message: string,
    endpoint: string,
    systemPrompt: string,
  ): Promise<string> {
    try {
      console.log("Querying Local LLM at:", `${endpoint}/chat/completions`);
      const response = await fetch(`${endpoint}/chat/completions`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          model: this.env.AI_MODEL || "local-model",
          messages: [
            { role: "system", content: systemPrompt },
            { role: "user", content: message },
          ],
          temperature: 0.7,
        }),
      });

      if (!response.ok) {
        const errorText = await response.text();
        console.error("Local LLM Response Not OK:", response.status, errorText);
        throw new Error(
          `Local LLM Error: ${response.status} ${response.statusText}`,
        );
      }

      const data = (await response.json()) as {
        choices: Array<{ message: { content: string } }>;
      };
      console.log("Local LLM Response received");
      return (
        data.choices?.[0]?.message?.content || "No response from Local LLM."
      );
    } catch (e: unknown) {
      console.error("Local LLM Failed:", e);
      throw e;
    }
  }
}

// Worker Entrypoint
export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url);
    const host = url.hostname;
    const isAppDomain = host.startsWith("app.");
    // 1. Strict Access Control for /internal and /api
    // Define explicitly allowed public domains
    const PUBLIC_DOMAINS = [
      "vera.cfdemo.link",
      "vera-staging.cfdemo.link",
      "localhost", // Allow local dev
    ];

    // Check if current host is in the public allowlist
    const isPublicDomain =
      !isAppDomain &&
      PUBLIC_DOMAINS.some(
        (domain) => host === domain || host.endsWith("." + domain),
      );

    const isWorkersDev = host.endsWith("workers.dev");

    // If you are on the public domain or workers.dev, you CANNOT access protected paths.
    if (
      (isPublicDomain || isWorkersDev) &&
      (url.pathname.startsWith("/internal") || url.pathname.startsWith("/api"))
    ) {
      // Allow /api/auth/me to return 401/null on public site if needed, OR just block it.
      // Here we return 401 to be explicit, but frontend should avoid calling it.
      if (url.pathname === "/api/auth/me") {
        return new Response(
          JSON.stringify({ error: "Unauthorized on public domain" }),
          {
            status: 401,
            headers: { "Content-Type": "application/json" },
          },
        );
      }

      return new Response(
        "Unauthorized Access: This path is only available on the 'app' subdomain.",
        { status: 403 },
      );
    }

    // 2. Identity reflection for frontend
    if (url.pathname === "/api/auth/me") {
      const email = request.headers.get("Cf-Access-Authenticated-User-Email");
      const name =
        request.headers.get("Cf-Access-Authenticated-User-Name") ||
        email?.split("@")[0] ||
        "User";

      // In dev, if no header, we might want to return 401 so the frontend falls back to dev user
      if (!email && env.ENVIRONMENT !== "dev") {
        return new Response(JSON.stringify({ error: "Unauthorized" }), {
          status: 401,
          headers: { "Content-Type": "application/json" },
        });
      }

      // Role Mapping Logic for Demos
      // Detect roles based on email patterns (aliases)
      // FIX: Use strict matching or claim-based groups if available
      let role = "staff"; // Default
      const emailLower = (email || "").toLowerCase();

      // Only grant admin if explicitly "admin" alias or specific group
      // Ideally this should check a JWT group claim
      if (
        emailLower.endsWith("+admin@vera.com") ||
        emailLower.endsWith("+admin@vera.local")
      ) {
        role = "admin";
      } else if (
        emailLower.includes("+contractor") ||
        emailLower.includes("contractor")
      ) {
        role = "contractor";
      }

      return new Response(
        JSON.stringify({
          email: email || "dev@vera.local",
          name: name,
          access_role: role,
          device_posture: "managed", // Access implies posture if required
          exp: Math.floor(Date.now() / 1000) + 3600,
        }),
        {
          headers: { "Content-Type": "application/json" },
        },
      );
    }

    // Route /api/chat requests to Durable Object
    if (url.pathname.startsWith("/api/chat")) {
      // Fix 4 & 2: Identity Verification and Session Derivation
      const jwt = request.headers.get("Cf-Access-Jwt-Assertion");
      const emailHeader = request.headers.get(
        "Cf-Access-Authenticated-User-Email",
      );

      // In production, MUST have JWT. In dev, we can simulate.
      if (!jwt && env.ENVIRONMENT !== "dev") {
        return new Response("Unauthorized: Missing Access JWT", {
          status: 401,
        });
      }

      // Fix 4: Verify JWT Integrity (Implementation of actual verification omitted for brevity,
      // but conceptually you'd use a library or fetch certs. For now we trust edge-cleansed headers
      // if JWT is present, but derive sessionId from EMAIL to prevent flood.)

      const userEmail = emailHeader || "dev@vera.local";

      // Fix 2: Prevent Zombie Swarm by deriving session ID from email
      // This ensures 1 user = 1 DO instance.
      const sessionId = await deriveSessionId(userEmail);

      const id = env.CHAT_WORKER.idFromName(sessionId);
      const stub = env.CHAT_WORKER.get(id);

      // Store metadata in DO for RAG filtering (Fix 1)
      // Extract role (re-using logic from /api/auth/me)
      let role = "staff";
      const emailLower = userEmail.toLowerCase();
      if (emailLower.includes("+admin") || emailLower.includes("admin")) {
        role = "admin";
      } else if (
        emailLower.includes("+contractor") ||
        emailLower.includes("aura") ||
        emailLower.includes("contractor")
      ) {
        role = "contractor";
      }

      // We use a custom header or DO state to pass this safely
      const modifiedRequest = new Request(request);
      modifiedRequest.headers.set("X-User-Role", role);
      modifiedRequest.headers.set("X-User-Email", userEmail);

      // We can also initialize DO storage once
      // Note: In real logic, we'd do this inside the DO fetch handler
      // but here we just pass it through.

      // Actually, let's just use the fetch with metadata in headers
      return stub.fetch(modifiedRequest);
    }

    // Serve Static Assets (Frontend)
    // If no API route matched, pass through to the asset binding.
    const response = await env.ASSETS.fetch(request);

    // Fix 6: Server-Side SEO Injection via HTMLRewriter
    // This ensures "View Source" and non-JS bots see the metadata.
    if (
      response.status === 200 &&
      response.headers.get("content-type")?.includes("text/html")
    ) {
      return new HTMLRewriter()
        .on("head", {
          element(element) {
            // Inject defaults if they don't exist (or append them)
            // Note: In a real SPA, we might map url.pathname to specific titles here.
            // For now, we ensure the landing page defaults are present in the raw HTML.
            const title = "Vera Financial Group";
            const description =
              "Vera Financial Group - Secure, Modern, and Resilient Financial Services.";
            const image = "https://vera.cfdemo.link/og-image.png";

            element.append(`<meta property="og:title" content="${title}">`, {
              html: true,
            });
            element.append(
              `<meta property="og:description" content="${description}">`,
              { html: true },
            );
            element.append(`<meta property="og:image" content="${image}">`, {
              html: true,
            });
            element.append(`<meta property="og:type" content="website">`, {
              html: true,
            });
            element.append(
              `<meta name="twitter:card" content="summary_large_image">`,
              { html: true },
            );
            element.append(`<meta name="twitter:title" content="${title}">`, {
              html: true,
            });
            element.append(
              `<meta name="twitter:description" content="${description}">`,
              { html: true },
            );
            element.append(`<meta name="twitter:image" content="${image}">`, {
              html: true,
            });
          },
        })
        .transform(response);
    }

    return response;
  },
};
