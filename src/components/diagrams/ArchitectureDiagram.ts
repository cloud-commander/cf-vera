export const ARCHITECTURE_DIAGRAM = `
graph TD
    User((User)) -- "HTTPS/JWT" --> Edge["Cloudflare Edge (330+ PoPs)"]
    Edge -- "Device Posture (WARP)" --> Access["Cloudflare Access"]
    Access -- "Identity (OTP/SSO)" --> Gateway["Zero Trust Gateway"]
    
    subgraph "Security Layer"
        Gateway -- "WAF Rules" --> WAF["Web App Firewall"]
        Gateway -- "DLP Scan" --> AIGateway["AI Gateway"]
        Gateway -- "Browser Isolation" --> RBI["Remote Browser"]
    end
    
    subgraph "Application Layer (Vera Financial)"
        WAF -- "Public Site" --> Pages["Cloudflare Pages"]
        WAF -- "Internal Portal" --> Portal["Portal Worker"]
        WAF -- "Aura Dashboard" --> Dashboard["Dashboard Worker"]
        RBI -- "Compliance" --> Docs["Secure Docs"]
    end
    
    subgraph "AI & Data Layer"
        Portal -- "Chat Stream" --> Chatbot["AI Chatbot DO"]
        Chatbot -- "Inference" --> WorkersAI["Workers AI (Llama 3)"]
        WorkersAI -- "RAG" --> AiSearch["Managed AI Search"]
        AiSearch -- "Source Docs" --> R2[(R2 Storage)]
        Chatbot -- "Session State" --> KV[(Workers KV)]
        Chatbot -- "User Feedback" --> D1[(D1 Database)]
    end
    
    style User fill:#0F172A,stroke:#CAAF88,color:#fff
    style Edge fill:#FDE68A,stroke:#CAAF88,color:#0F172A
    style Access fill:#0F172A,stroke:#CAAF88,color:#fff
    style Gateway fill:#0F172A,stroke:#CAAF88,color:#fff
    style WorkersAI fill:#F1F5F9,stroke:#94A3B8,color:#64748B
    style AiSearch fill:#F1F5F9,stroke:#94A3B8,color:#64748B
`;
