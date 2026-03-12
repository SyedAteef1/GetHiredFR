---
name: ai_saas_architecture
description: Guidelines and best practices for building a professional, scalable AI SaaS architecture.
---

# Professional AI SaaS Architecture

Building a professional AI SaaS requires a transition from "wrapper" scripts to a robust, scalable architecture. Focus on high-throughput patterns and modularity that allow for rapid model swapping (e.g., switching from OpenAI to Anthropic or local LLMs).

## 1. Essential Tech Stack & Skills
To build a top-tier AI SaaS, focus on type safety and asynchronous processing.

### Core Engineering Skills
*   **Asynchronous Programming**: Mastery of Node.js Event Loop or asyncio (Python). AI responses are slow; blocking the main thread is a non-starter.
*   **Vector Databases**: Proficiency in Pinecone, Weaviate, or pgvector (PostgreSQL) for RAG (Retrieval-Augmented Generation).
*   **LLM Orchestration**: Advanced usage of LangChain or LlamaIndex, specifically for creating custom "Chains" and "Agents."
*   **Prompt Engineering & Versioning**: Treating prompts as code. Skills in using tools like LangSmith or Weights & Biases for tracing and evaluation.

### Infrastructure Skills
*   **Serverless/Edge Functions**: Deploying logic to the edge (Vercel/Cloudflare) to reduce latency.
*   **GPU Orchestration**: Knowledge of Modal, RunPod, or AWS Bedrock for scaling inference.
*   **Streaming**: Implementing WebSockets or Server-Sent Events (SSE) for "typewriter" style UI responses.

## 2. High-Level Application Architecture
An AI SaaS is typically split into three distinct layers to ensure that a slow AI model doesn't crash your user dashboard.

### The Three-Layer Model
1.  **The Interface (Frontend)**: Next.js or React. Must handle optimistic UI updates and streaming state management.
2.  **The Orchestrator (Backend API)**: FastAPI, Node.js/Express, or Go. Handles Auth (Clerk/Supabase), Rate Limiting, and Database (PostgreSQL/Prisma/Mongoose).
3.  **The Intelligence (Worker/Queue)**: Using Celery or BullMQ. Long-running AI tasks (like processing a 100-page PDF) should happen here, not in the API request.

## 3. Code Structure (Modular Directory Pattern)
For a professional AI application, use a Service-Oriented Structure. This separates your business logic from your AI logic.

\`\`\`text
/src (or /app for Next.js)
 ├── /api            # Route handlers (FastAPI/Express/Next.js APIs)
 ├── /services       # Business logic (User management, Billing)
 ├── /ai             # The "AI Engine"
 │    ├── /prompts   # Structured templates (Jinja2 or string literals)
 │    ├── /chains    # Logic for combining multiple LLM calls
 │    ├── /evals     # Scripts to test output quality
 │    └── /providers # Wrappers for OpenAI, Anthropic, or Local LLMs
 ├── /lib            # Shared utilities (Vector DB clients, Logger)
 ├── /workers        # Background job definitions
 └── /models         # Database schemas (Prisma/SQLAlchemy/Mongoose)
\`\`\`

## 4. Professional Best Practices

### The "Circuit Breaker" Pattern
AI APIs fail frequently. Your code should implement circuit breakers to stop calling an expensive or failing model and provide a fallback (e.g., switching from GPT-4o to a faster, cheaper model).

### Streaming by Default
Users perceive "fast" apps by how quickly the first word appears.
*   **Backend**: Use StreamingResponse (FastAPI) or Web streams (Next.js Edge).
*   **Frontend**: Use the \`ai\` package (from Vercel) to hook into the stream effortlessly.

### Observability (Tracing)
You cannot debug AI with standard logs. You need a trace ID that follows a request from the user's click, through the vector search, into the prompt, and out of the LLM. 
