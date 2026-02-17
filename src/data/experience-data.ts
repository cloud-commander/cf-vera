export type Persona =
  | "public"
  | "architect"
  | "contractor"
  | "auditor"
  | "staff";

export interface ExperienceMoment {
  id: string;
  type: "lesson" | "assurance" | "both";
  title: string;
  description?: string; // For lessons
  message?: string; // For assurance
  executive?: "CTO" | "CFO" | "CSO" | "CIO" | "CRO" | "COO";
  avatar?: string;
  persona?: Persona[];
  priority?: number;
  delay?: number;
  icon?: string; // Lucide icon name or emoji
}

export const EXPERIENCE_DATA: ExperienceMoment[] = [
  // Phase 1: Public & Authentication
  {
    id: "edge-headers",
    type: "lesson",
    title: "Edge Security Filtering",
    description:
      "Every request to this page is scanned by Cloudflare's Edge. Malicious headers, SQL injection attempts, and bot traffic are stripped away before they even reach our Workers, ensuring zero compute waste on bad actors.",
    delay: 1000,
    persona: ["public", "architect"],
  },
  {
    id: "edge-caching",
    type: "both",
    title: "Global Edge Network",
    description:
      "Notice how this page loaded instantly? That's because it's cached at the Cloudflare Edge, within 50ms of your location. We protect the public site from DDoS attacks without you lifting a finger.",
    executive: "CTO",
    avatar: "👨‍💻",
    message:
      "We've flattened the network. By caching the core site at the Edge, we've eliminated the 'latency tax' usually associated with security proxies.",
    delay: 2000,
    persona: ["public", "architect"],
  },
  {
    id: "ma-context",
    type: "assurance",
    title: "Strategic Acquisition",
    executive: "CTO",
    avatar: "👨‍💻",
    message:
      "Aura Pay isn't just a new feature—it's a new engine. We're integrating their payments stack into Vera's regulated core using Zero Trust to maintain strict isolation while enabling developer agility.",
    persona: ["public", "architect", "staff"],
  },
  {
    id: "access-login",
    type: "lesson",
    title: "The Death of the VPN",
    description:
      "Traditional VPNs are high-latency 'holes' in your network. Cloudflare Access replaces them with Identity-based gating. We verify your email and device POST-auth, not just once. No passwords, no legacy bottlenecks.",
    persona: ["public", "architect", "staff", "contractor"],
  },

  // Phase 2: Onboarding & Connectivity
  {
    id: "device-posture",
    type: "both",
    title: "Zero Trust Device Posture",
    description:
      "We're installing a lightweight connector that proves your device is secure. This replaces the old legacy VPN and grants you instant, password-less access to internal tools.",
    executive: "CSO",
    avatar: "🛡️",
    message:
      "Device health is the new perimeter. If your OS isn't patched or your disk isn't encrypted, you don't get in. Simple, automated compliance.",
    delay: 1000,
    persona: ["public", "contractor", "staff", "architect"],
  },
  {
    id: "warp-latency",
    type: "assurance",
    title: "Low-Latency Connectivity",
    executive: "CIO",
    avatar: "⚡",
    message:
      "Our WARP client ensures sub-50ms latency to our PoPs. Traditional VPNs average 180ms due to 'hairpinning' traffic back to HQ. We route your traffic over Cloudflare's private backbone.",
    persona: ["contractor", "staff", "architect"],
  },

  // Phase 3: Secure Internal Portal
  {
    id: "portal-welcome",
    type: "both",
    title: "Integrated Secure Portal",
    description:
      "This portal unifies Vera and Aura Pay systems. Despite the complex merger, engineers see one clean interface. Behind the scenes, Zero Trust handles the granular permissioning across both legacy domains.",
    executive: "CTO",
    avatar: "👨‍💻",
    message:
      "Notice that we didn't touch a single line of core app code. Access sits invisibly in front, identity-gating all traffic at the Edge.",
    persona: ["architect", "contractor", "staff", "auditor"],
  },
  {
    id: "integration-onboarding",
    type: "assurance",
    title: "Rapid M&A Onboarding",
    executive: "CIO",
    avatar: "⚡",
    message:
      "214 Aura Pay contractors were successfully onboarded in 48 hours via clientless ZTNA. No shipping hardware, no complex network routing, no friction.",
    persona: ["architect", "auditor"],
  },
  {
    id: "browser-isolation",
    type: "lesson",
    title: "Pixel-Streamed Security",
    description:
      "When viewing sensitive compliance docs, your session runs in a remote browser container. You see the pixels, but the data never touches your local storage, making remote exfiltration impossible.",
    persona: ["auditor", "staff", "architect"],
  },

  // Phase 4: AI & Policy Hub
  {
    id: "hr-policy-hub",
    type: "lesson",
    title: "Regulated Policy Governance",
    description:
      "You're looking at 1,400+ lines of complex financial regulation. Usually, employees spend 20 minutes searching for a single clause. Our AI Chatbot indexed this entire bucket in seconds.",
    persona: ["staff", "contractor", "auditor"],
  },
  {
    id: "ai-search-benefit",
    type: "assurance",
    title: "Millisecond Retrieval",
    executive: "CIO",
    avatar: "⚡",
    message:
      "Instead of manual search, we use RAG. Employees get exact citations from HR docs instantly. Efficiency isn't just about speed—it's about accuracy under pressure.",
    persona: ["staff", "contractor", "auditor"],
  },
  {
    id: "ai-cache-hit",
    type: "lesson",
    title: "Efficient AI Caching",
    description:
      "See the ⚡ icon? That answer was served from our Edge cache. By caching common regulatory queries, we reduce LLM costs by 60% and eliminate inference latency entirely.",
    persona: ["architect", "auditor"],
  },
  {
    id: "ai-cost-control",
    type: "assurance",
    title: "Financial Guardrails",
    executive: "CFO",
    avatar: "📊",
    message:
      "We've implemented strict rate limits and aggressive caching. This ensures our AI spend is predictable and scales without 'surprise' bills during peaks.",
    persona: ["contractor", "staff", "architect"],
  },
  {
    id: "data-residency",
    type: "assurance",
    title: "Sovereign Data Protection",
    executive: "CSO",
    avatar: "🛡️",
    message:
      "Our DLP engine inspects every request. UK PII is blocked before it ever reaches an LLM, ensuring regulatory compliance by design.",
    persona: ["contractor", "staff", "architect", "auditor"],
  },
  {
    id: "ai-abuse-prevention",
    type: "assurance",
    title: "Multi-Layer Defense",
    executive: "CSO",
    avatar: "🛡️",
    message:
      "Beyond DLP, we use Bot Protection and WAF at the entry point. The AI isn't just smart—it's the most protected asset in our DMZ.",
    persona: ["architect", "auditor"],
  },

  // Phase 5: Architecture & ROI
  {
    id: "architecture-simplicity",
    type: "assurance",
    title: "Unified Control Plane",
    executive: "CIO",
    avatar: "⚡",
    message:
      "Operational simplicity wins. One control plane for ZTNA, AI Gateway, and DLP means faster integrations and fewer human configuration errors.",
    persona: ["architect", "auditor"],
  },
  {
    id: "roi-consolidated",
    type: "both",
    title: "Decommissioning Legacy",
    description:
      "By replacing our legacy VPN and VDI stacks with Cloudflare, we're reducing employee login latency by 65% and eliminating £420,000 in annual licensing fees.",
    executive: "CFO",
    avatar: "📊",
    message:
      "Consolidation is our primary efficiency lever. Decommissioning three legacy vendors this quarter pays for the entire Zero Trust rollout.",
    persona: ["auditor", "architect"],
  },
  {
    id: "scaling-concurrency",
    type: "assurance",
    title: "Edge Scale Persistence",
    executive: "COO",
    avatar: "🏢",
    message:
      "Durable Objects handle thousands of simultaneous chat sessions with state persistence. We scale horizontally across 330+ cities without managing servers.",
    persona: ["architect", "auditor"],
  },
  {
    id: "board-resilience",
    type: "assurance",
    title: "Operational Resilience",
    executive: "COO",
    avatar: "🏢",
    message:
      "Zero single point of failure. Multi-region failover, versioned policies, and exported evidence logs ensure the board can sign off on our risk appetite.",
    persona: ["auditor", "architect"],
  },
];
