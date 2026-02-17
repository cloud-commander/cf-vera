import { describe, it, expect, vi, beforeEach } from "vitest";
import { ChatWorker } from "./chat";

// Mock WebSocket
class MockWebSocket {
  listeners: Record<string, Function[]> = {};
  sentMessages: string[] = [];

  accept() {}
  addEventListener(event: string, callback: Function) {
    if (!this.listeners[event]) this.listeners[event] = [];
    this.listeners[event].push(callback);
  }
  send(data: string) {
    this.sentMessages.push(data);
  }
  close() {}

  // Test helper to trigger events
  trigger(event: string, data: any) {
    this.listeners[event]?.forEach((cb) => cb(data));
  }
}

// Mock WebSocketPair
class MockWebSocketPair {
  0: MockWebSocket;
  1: MockWebSocket;
  constructor() {
    this[0] = new MockWebSocket();
    this[1] = new MockWebSocket();
  }
}
(globalThis as any).WebSocketPair = MockWebSocketPair as any;
(globalThis as any).Response = class Response {
  body: any;
  status: number;
  webSocket: any;
  headers: Map<string, string>;
  constructor(body: any, init: any) {
    this.body = body;
    this.status = init?.status || 200;
    this.webSocket = init?.webSocket;
    this.headers = new Map(Object.entries(init?.headers || {}));
  }
} as any;

describe("ChatWorker Unit Tests", () => {
  let worker: ChatWorker;
  let mockState: any;
  let mockEnv: any;
  let mockStorage: Map<string, any>;

  beforeEach(() => {
    mockStorage = new Map();
    mockState = {
      id: { toString: () => "mock-id" },
      storage: {
        put: vi.fn(async (k, v) => mockStorage.set(k, v)),
        get: vi.fn(async (k) => mockStorage.get(k)),
      },
      waitUntil: vi.fn((promise) => promise),
    };

    mockEnv = {
      AI: {
        run: vi.fn(),
        autorag: vi.fn(() => ({ search: vi.fn() })),
      },
      DB: {
        prepare: vi.fn(() => ({
          bind: vi.fn(() => ({
            run: vi.fn(),
          })),
        })),
      },
      CHAT_CACHE: {},
      ASSETS: { fetch: vi.fn() },
      ENVIRONMENT: "test",
    };

    worker = new ChatWorker(mockState, mockEnv);
  });

  it("should reject non-websocket upgrade requests", async () => {
    const req = {
      headers: new Map([
        ["Upgrade", "http"],
        ["Cf-Access-Jwt-Assertion", "valid-jwt"],
      ]),
      method: "GET",
    } as any;

    const res = await worker.fetch(req);
    expect(res.status).toBe(426);
  });

  it("should accept websocket upgrade requests", async () => {
    const req = {
      headers: new Map([
        ["Upgrade", "websocket"],
        ["X-User-Email", "test@example.com"],
        ["Cf-Access-Jwt-Assertion", "valid-jwt"],
      ]),
      method: "GET",
    } as any;

    const res = await worker.fetch(req);
    expect(res.status).toBe(101);
    expect(res.webSocket).toBeDefined();
  });

  it("should store user metadata on connection", async () => {
    const req = {
      headers: new Map([
        ["Upgrade", "websocket"],
        ["X-User-Email", "test@example.com"],
        ["X-User-Role", "admin"],
        ["Cf-Access-Jwt-Assertion", "valid-jwt"],
      ]),
      method: "GET",
    } as any;

    await worker.fetch(req);

    expect(mockState.storage.put).toHaveBeenCalledWith("user_metadata", {
      role: "admin",
      email: "test@example.com",
    });
  });

  it("should block PII in messages", async () => {
    const mockServerSocket = new MockWebSocket();
    mockServerSocket.send = vi.fn();

    // Pre-populate storage
    mockStorage.set("user_metadata", {
      role: "staff",
      email: "test@example.com",
    });
    // Mock rate limit
    mockStorage.set("rate_limit", { tokens: 50, lastRefill: Date.now() });

    // Test PII Block
    await worker.handleMessage(
      mockServerSocket as any,
      "My NI is AB 12 34 56 C",
    );

    expect(mockServerSocket.send).toHaveBeenCalledWith(
      expect.stringContaining("DLP_BLOCKED"),
    );
  });

  it("should log connection event to D1 audit_logs", async () => {
    const req = {
      headers: new Map([
        ["Upgrade", "websocket"],
        ["X-User-Email", "test@example.com"],
        ["X-User-Role", "staff"],
        ["Cf-Access-Jwt-Assertion", "valid-jwt"],
      ]),
      method: "GET",
    } as any;

    let waitUntilPromise: Promise<any> | undefined;
    mockState.waitUntil.mockImplementation((p: Promise<any>) => {
      waitUntilPromise = p;
    });

    await worker.fetch(req);
    if (waitUntilPromise) await waitUntilPromise;

    // Initial log event
    expect(mockEnv.DB.prepare).toHaveBeenCalledWith(
      expect.stringContaining("INSERT INTO audit_logs"),
    );
  });

  it("should persist user messages to D1 chat_history", async () => {
    const mockServerSocket = new MockWebSocket();
    mockServerSocket.send = vi.fn();

    // Pre-populate storage for context
    mockStorage.set("user_metadata", {
      role: "staff",
      email: "test@example.com",
    });

    // Mock rate limit storage (Tokens available)
    mockStorage.set("rate_limit", { tokens: 50, lastRefill: Date.now() });

    let waitUntilPromise: Promise<any> | undefined;
    mockState.waitUntil.mockImplementation((p: Promise<any>) => {
      waitUntilPromise = p;
    });

    // Use a simpler message that won't trigger PII
    await worker.handleMessage(mockServerSocket as any, "Hello AI");
    if (waitUntilPromise) await waitUntilPromise;

    expect(mockEnv.DB.prepare).toHaveBeenCalledWith(
      expect.stringContaining("INSERT INTO chat_history"),
    );
  });

  it("should use RAG context in AI prompt", async () => {
    const mockServerSocket = new MockWebSocket();
    mockServerSocket.send = vi.fn();

    mockStorage.set("user_metadata", {
      role: "staff",
      email: "test@example.com",
    });
    // Mock rate limit
    mockStorage.set("rate_limit", { tokens: 50, lastRefill: Date.now() });

    mockEnv.ENVIRONMENT = "production"; // Ensure we don't hit dev bypass

    // Mock AI Judge to pass (safe)
    mockEnv.AI.run.mockResolvedValueOnce({ response: "SAFE" });

    // Mock RAG response
    const mockSearchResults = {
      data: [
        {
          filename: "policy.md",
          content: [{ text: "Vera Policy: Remote work is allowed." }],
        },
      ],
    };

    // Setup nested mock for autorag().search()
    const searchMock = vi.fn().mockResolvedValue(mockSearchResults);
    mockEnv.AI.autorag.mockReturnValue({ search: searchMock });

    // Mock Inference response
    mockEnv.AI.run.mockResolvedValueOnce({ response: "Based on policy, yes." });

    await worker.handleMessage(mockServerSocket as any, "Can I work remotely?");

    // Check RAG was called
    expect(mockEnv.AI.autorag).toHaveBeenCalledWith("ai-search-vera-ai-search");

    // Check Inference was called with context
    // The second call to AI.run is the inference call
    const inferenceCall = mockEnv.AI.run.mock.calls[1];
    expect(inferenceCall[1].messages[0].content).toContain(
      "Vera Policy: Remote work is allowed.",
    );

    // Check response sent to user
    expect(mockServerSocket.send).toHaveBeenCalledWith(
      expect.stringContaining("Based on policy, yes."),
    );
  });

  it("should handle AI service failure gracefully", async () => {
    const mockServerSocket = new MockWebSocket();
    mockServerSocket.send = vi.fn();
    mockStorage.set("user_metadata", {
      role: "staff",
      email: "test@example.com",
    });
    // Mock rate limit
    mockStorage.set("rate_limit", { tokens: 50, lastRefill: Date.now() });

    mockEnv.ENVIRONMENT = "production";

    mockEnv.AI.run.mockResolvedValueOnce({ response: "SAFE" });

    // Mock RAG failure
    mockEnv.AI.autorag.mockReturnValue({
      search: vi.fn().mockRejectedValue(new Error("Vector DB Down")),
    });

    // Mock Inference to also fail
    mockEnv.AI.run.mockRejectedValueOnce(new Error("AI Down"));

    await worker.handleMessage(mockServerSocket as any, "Help me");

    // Expect friendly system error message
    expect(mockServerSocket.send).toHaveBeenCalledWith(
      expect.stringContaining("System Error"),
    );
  });
});
