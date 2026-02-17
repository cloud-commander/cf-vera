# Vera Financial Group - Intranet (PoC)

![Vera Financial](https://placeholder-logo-url.com)

> **Corporate Intranet & Zero Trust Demo**
> A modern, secure, and AI-powered intranet for Vera Financial Group, demonstrating the power of Cloudflare Zero Trust, Workers, and AI.

## 📖 Overview

This project serves as a **Proof of Concept (PoC)** for a secure corporate intranet environment. It replaces legacy VPNs with **Cloudflare Zero Trust** and introduces an AI-driven "Helpdesk" powered by **Cloudflare Workers AI**.

The application is built to demonstrate:

- **Zero Trust Access**: Seamless, identity-aware access via both **Web Browser** (OTP) and **Cloudflare WARP** client.
- **AI-Powered Helpdesk**: A RAG (Retrieval-Augmented Generation) chatbot for internal policy queries.
- **Data Sovereignty**: Compliance with UK/EU data residency requirements via Cloudflare DLS.
- **Performance**: High-performance edge delivery using Cloudflare Workers and Pages.

## 🚀 Key Features

### 🔐 Security & Access

- **VPN-Less Access**: Protected globally by Cloudflare Access.
- **Device Posture**: Checks for OS version and disk encryption before granting access.
- **DLP Integration**: Scans all AI interactions for PII (NI Numbers, Sort Codes) using **AI Gateway**.

### 🤖 AI Helpdesk (SOPHIA)

- **RAG Pipeline**: Fully-managed search over Vera's policy documents (backed by **R2** and indexed by **AI Search**).
- **Safety Guardrails**: Strict system prompts to prevent hallucinations and out-of-scope answers.
- **Cost Efficient**: Uses **Durable Objects** for chat state and **Hibernation API** for billing efficiency.

### ⚡ Technical Highlights

- **Edge Rendering**: React application served via Cloudflare Pages/Workers.
- **Interactive Simulations**: "ROI Calculator" and "Latency Simulator" to demonstrate Zero Trust value.
- **Modern UI**: Built with React 19, Tailwind CSS, and Framer Motion.

---

## 🛠️ Technology Stack

| Layer         | Technology              | Purpose                                     |
| :------------ | :---------------------- | :------------------------------------------ |
| **Frontend**  | React 19, Vite          | Core application framework                  |
| **Styling**   | Tailwind CSS, ShadCN UI | Design system and responsive layout         |
| **Compute**   | Cloudflare Workers      | Serverless backend and API                  |
| **State**     | Durable Objects         | WebSocket chat state and session management |
| **Database**  | D1 (SQLite)             | Structured data (Feedback, audit logs)      |
| **Vector DB** | AI Search               | Managed RAG Knowledge Base (R2-backed)      |
| **Cache**     | KV                      | Key-Value storage for chat history/sessions |
| **AI**        | Workers AI, AI Gateway  | LLM inference, logging, and rate limiting   |

---

## 🚦 Getting Started

### Prerequisites

- **Node.js**: v20+
- **Package Manager**: `pnpm` (recommended) or `npm`
- **Cloudflare Account**: Required for deployment and AI services.
- **Wrangler CLI**: `npm install -g wrangler`

### Installation

1.  **Clone the repository**:

    ```bash
    git clone https://github.com/vera-financial/intranet.git
    cd intranet
    ```

2.  **Install dependencies**:
    ```bash
    pnpm install
    ```

### Local Development

1.  **Login to Cloudflare**:

    ```bash
    npx wrangler login
    ```

2.  **Start the Development Server**:
    This starts Vite for the frontend and Wrangler for the edge functions.
    ```bash
    pnpm dev
    ```
    > Open `http://localhost:5173` in your browser.

---

## ☁️ Cloudflare Integration

To move from local mocks to actual cloud services, you need to provision resources in your Cloudflare account.

### 1. Provision Resources

Run these commands and **note down the IDs** returned:

```bash
# 1. Database for structured data
npx wrangler d1 create vera-db

# 2. KV Namespace for caching
npx wrangler kv:namespace create CHAT_CACHE

# 3. R2 Bucket for RAG Storage
npx wrangler r2 bucket create vera-ai
```

### 2. Configure AI Search (formerly AutoRAG)

1.  Log in to the [Cloudflare Dashboard](https://dash.cloudflare.com/).
2.  Navigate to **AI** > **AI Search**.
3.  Create an instance named `ai-search-vera-ai-search`.
4.  Connect it to the `vera-ai` R2 bucket.
5.  Upload your policy documents to the bucket; AI Search will index them automatically.

### 3. AI Gateway Configuration

1.  Navigate to **AI** > **AI Gateway**.
2.  Create a gateway named `vera-ai-gateway`.
3.  In your `wrangler.jsonc`, the `ai` binding is already configured to route through this gateway.
4.  Enable **Logs** and **Rate Limiting** in the Gateway settings to monitor your staff interactions.

### 3. Local LLM Support (LM Studio)

You can use a local LLM (like Llama 3) via LM Studio for development:

1.  Install [LM Studio](https://lmstudio.ai/).
2.  Start the **Local Inference Server** on port `1234`.
3.  Uncomment the local `AI_API_ENDPOINT` in `wrangler.jsonc`.

### 4. Update Configuration

1. Copy the example config: `cp wrangler.example.jsonc wrangler.jsonc`
2. Edit `wrangler.jsonc` and paste your IDs:

```jsonc
// wrangler.jsonc
"account_id": "YOUR_ACCOUNT_ID",
"kv_namespaces": [
  { "binding": "CHAT_CACHE", "id": "YOUR_KV_ID", "preview_id": "YOUR_PREVIEW_KV_ID" }
],
"d1_databases": [
  { "binding": "DB", "database_name": "vera-db", "database_id": "YOUR_D1_ID", "preview_database_id": "YOUR_PREVIEW_D1_ID" }
],
"ai": {
  "binding": "AI",
  "gateway": "vera-ai-gateway"
},
"vars": {
  "ENVIRONMENT": "dev",
  // Option 1: Local LLM (LM Studio)
  // "AI_API_ENDPOINT": "http://127.0.0.1:1234/v1",

  // Optional: Specify model
  // "AI_MODEL": "@cf/meta/llama-3.3-70b-instruct-fp8-fast",
}
```

---

---

---

## 🛡️ Zero Trust Setup (Staging & Production)

This project uses a **Subdomain Architecture** to separate the public site from the protected intranet.

### 1. DNS & Domains (Cloudflare Dashboard)

Instead of manual DNS records, use the **Custom Domains** feature in the Worker settings for automatic DNS and SSL management:

1.  Go to **Workers & Pages** > `vera-intranet`.
2.  Go to **Settings** > **Triggers** > **Custom Domains**.
3.  Add the domains for your environment:

| Env         | Domains to Add                                             |
| ----------- | ---------------------------------------------------------- |
| **Staging** | `vera-staging.cfdemo.link`, `app.vera-staging.cfdemo.link` |
| **Prod**    | `vera.cfdemo.link`, `app.vera.cfdemo.link`                 |

---

### 1. DNS & Domains (Cloudflare Dashboard)

### 2. Access Applications (Cloudflare Zero Trust)

Create **one** Self-Hosted Application for the `app` subdomain in each environment.

#### **A. Staging: Vera Intranet (Staging)**

- **Domain**: `app.vera-staging.cfdemo.link`
- **Policy**: `Allow` -> `Include: Everyone` (Universal OTP)

#### **B. Production: Vera Intranet**

- **Domain**: `app.vera.cfdemo.link`
- **Policy**: `Allow` -> `Include: Everyone` (or specific email group)

### 3. Host-Based Security Enforcement

The Worker automatically secures your routes. You do not need path-based rules.

- **Blocked Bypass**: Attempts to access `/internal/*` via the public root (e.g., `vera.cfdemo.link/internal`) return a **403 Forbidden**.
- **`workers_dev`**: Is disabled by default to prevent direct URL access.

### 4. Web vs App (WARP) Access

- **Standard**: Any browser with OTP access.
- **Enhanced**: Add a **Require** rule for `WARP` in your Access Policy to enforce device posture (managed devices only).

---

## 📘 User Guide

### 1. Zero Trust Simulation (Dev Mode)

In development (`pnpm dev`), Zero Trust authentication is **simulated** via mock headers.

1.  **Mock Login**:
    - Navigate to `http://localhost:5173`.
    - Use any email ending in `@vera.com` (e.g., `user@vera.com`) to simulate an authenticated employee.
    - **Device Posture**: The app mocks device checks (OS version, disk encryption). You can toggle these in the "Debug Panel" (if enabled) or by modifying `src/mocks/headers.ts`.

2.  **Access Policies**:
    - The `ChatWorker` checks for the `Cf-Access-Jwt-Assertion` header.
    - In `dev` mode, a mock JWT is injected to allow API requests to succeed.

### 2. Live Zero Trust (Staging/Prod)

To test **real** Zero Trust enforcement:

1.  **Deploy to Cloudflare**:
    ```bash
    npx wrangler deploy
    ```
2.  **Unblock your IP**:
    - Ensure your IP is allowed in the Cloudflare Zero Trust dashboard or that you are running WARP.
3.  **Access the URL**:
    - Visit your `*.workers.dev` URL.
    - You should be redirected to the Cloudflare Access login screen.
    - Authenticate with your One-Time Pin (OTP).
4.  **Verify Headers**:
    - After login, the application will receive real identity headers (`Cf-Access-Authenticated-User-Email`) from Cloudflare.

---

### Logging In

1.  Navigate to the application URL.
2.  Enter your work email address.
3.  Enter the One-Time Pin (OTP) sent to your email.
4.  _Note: If your device does not meet security requirements, access will be denied._

### Using the AI Helpdesk

1.  Click the chat bubble icon in the bottom right corner.
2.  Ask questions about company policy (e.g., _"What is the parental leave policy?"_).
3.  **Safety**: Do not enter sensitive PII (e.g., credit cards). The system will block it.
4.  **Feedback**: If an answer is incorrect, use the thumbs-down icon to report it.

### VPN Replacement Demo

1.  Navigate to the **Network** tab.
2.  Use the **Latency Simulator** to compare "Legacy VPN" vs. "Cloudflare Zero Trust".
3.  Observe the performance difference in real-time.

---

## 🧪 Testing

We use **Vitest** for unit testing and **Playwright** for end-to-end (E2E) testing.

### Run Unit Tests

```bash
pnpm test
```

### Run E2E Tests

```bash
# Install browsers first
npx playwright install

# Run all E2E tests
pnpm test:e2e

# Run with UI
npx playwright test --ui
```

---

## 📦 Deployment

Deploy the entire stack (Assets + Worker) to the Cloudflare Edge.

```bash
npx wrangler deploy
```

**Access URL**: `https://vera-intranet.<your-subdomain>.workers.dev`

> _Note: Custom domains (e.g., `intranet.vera.cfdemo.link`) can be configured via `wrangler.jsonc` routes._

---

## 🏛️ Project Structure

- `functions/`: Cloudflare Worker code (API, Chat, Durable Objects).
- `src/`: React Frontend.
  - `components/`: Reusable UI components.
  - `pages/`: Main application views.
  - `lib/`: Shared utilities (validation, formatting).
  - `data/`: Static content and mock data.
- `tests/`: E2E tests.
