# GetHireFR 🚀

> High-leverage AI Career Copilot designed by the Hustle Protocol team. Bypasses conventional HR filters to help software engineers command 10 LPA+ remote and US startup offers.

GetHireFR is a highly optimized, fully integrated Next.js 16 AI SaaS designed to be a "career agent" for top-tier engineers. It utilizes the Vercel AI SDK and Anthropic (via Z.AI API) to provide strategic, 7-step career growth paths.

---

## 🏗️ Architecture & Stack

- **Framework**: [Next.js 16](https://nextjs.org/) (App Router, Turbopack)
- **Styling**: Tailwind CSS & Framer Motion for premium micro-animations
- **Database**: [MongoDB](https://www.mongodb.com/) via Mongoose (Serverless Cached Connections)
- **Authentication**: Custom JWT HttpOnly secure cookie implementation (No external vendors like Clerk, 100% data ownership).
- **AI Streaming**: Vercel AI SDK (`@ai-sdk/react`, `ai`) seamlessly piping direct Anthropic API responses.
- **Package Manager**: [Bun](https://bun.sh/) (for ultra-fast dev environment)

---

## 🔒 Authentication & Admin Management

The app uses a fully bespoke, highly secure authentication system that leverages `bcryptjs` and `jose` to mint secure JWT tokens. 

### Roles
- **Builders**: Standard users who register to use the Copilot.
- **Admins**: Elevated users who have access to the Admin Dashboard (`/admin`) for user provisioning.

### Master Admin Override
To make Knowledge Transfer (KT) and initial setup easy, there is a hardcoded Admin Bypass built into the `POST /api/auth/login` route. 
- **Email/Username**: \`admin\`
- **Password**: \`Vsaj@jln0\`
Logging in with these credentials will immediately bypass the DB check and mint an admin JWT token, redirecting you straight to the Admin panel.

### The Admin Panel (\`/admin\`)
The admin panel is a protected route enforcing `role === 'admin'`. Here, you can visually:
- Issue new credentials for Builders.
- See a list of all provisioned Builders.
- Passwords created here are immediately hashed with bcrypt rounds before being piped into MongoDB.

---

## 🧠 The AI Copilot Engine

The AI logic is handled entirely inside `/app/api/chat/route.ts`.

### Connection Flow:
1. The frontend (`/app/dashboard/page.tsx`) uses the Vercel AI SDK \`useChat\` hook.
2. The user types a message or clicks a "Quick Option" (e.g., *Portfolio Audit*).
3. The custom `POST` backend formats the state history into an Anthropic-compliant JSON payload.
4. The backend calls `https://api.z.ai/api/anthropic/v1/messages` securely using the `Z_AI_API_KEY` environment variable.
5. We parse the incoming response string and wrap it manually using the Vercel `x-vercel-ai-data-stream: v1` protocol to send a live, flawless AI streaming response back to the client UI.

### The 7-Step Strategic Flow:
The AI is strictly guided by a heavy System Prompt that forces a conversational structure. It refuses to give generic advice blindly. Instead, it follows this 7-step sequence:
1. **Identify Bottleneck** (Gathering intelligence before diagnosing)
2. **Rapid Audit** (GitHub/LinkedIn Review)
3. **Repositioning** (Crafting value props)
4. **Target Selection** (US/remote startups)
5. **Direct Outreach** (Cold emails)
6. **Interview Hacking** (Cultural fit signaling)
7. **Comp Negotiation** (Commanding 10+ LPA)

---

## 📁 Directory Structure Breakdown

\`\`\`
my-app/
├── app/
│   ├── admin/             # Secure Admin Dashboard & User Management UI
│   ├── api/               
│   │   ├── admin/users/   # (GET/POST) Provision users, fetch user tables
│   │   ├── auth/          # (POST) Login/Logout logic and JWT assignments
│   │   └── chat/          # (POST) Connects to Z.AI Anthropic, shapes AI response
│   ├── dashboard/         # The main app. Uses \`useChat\` and hosts the Quick Actions
│   ├── login/             # Highly stylized login screen offering Email/Github Auth
│   ├── page.tsx           # Premium Landing Page (Hustle Protocol Theme)
│   └── layout.tsx         # Root layout with Inter/Poppins fonts
├── components/            # Reusable UI components (Headers, Features, Footers)
├── lib/
│   ├── auth.ts            # JWT Minting & Parsing logic using 'jose'
│   ├── models/            # Mongoose Schemas (User.ts)
│   └── mongodb.ts         # Serverless-ready MongoDB connection caching
├── .env.local             # Crucial API Keys directly required for operation
└── package.json           # Bun strictly preferred package configurations
\`\`\`

---

## 🚀 Getting Started Locally

1. **Environment Variables**
Ensure you have `.env.local` created in the root with valid values:
\`\`\`env
Z_AI_API_KEY="your_z_ai_api_key_here"
MONGODB_URI="mongodb+srv://<user>:<password>@cluster.mongodb.net/?appName=gethire"
JWT_SECRET="any_super_secret_string"
\`\`\`
*(Note: If using special characters like `@` in your MongoDB URI password, ensure they are URL-Encoded as `%40`)*

2. **Install Dependencies**
\`\`\`bash
bun install
\`\`\`
*(Vercel AI SDK packages `ai` and `@ai-sdk/react` are locked to stable versions to ensure stream protocol compatibility)*

3. **Run the Dev Server**
\`\`\`bash
bun run dev
\`\`\`

---

## 🛠️ Knowledge Transfer (KT) Quick Fixes

- **"TypeErrors on useChat"**: If `input.trim()` throws an error on rendering, ensure your `useChat` destructured variables are safely accessed via `(input || '').trim()`.
- **"Database 500 on Login"**: Double check the `MONGODB_URI` string. MongoDB strictly rejects `@` symbols in passwords unless they are `%40`.
- **"Unhandled chunk type: stream-start"**: Z.AI's Anthropic compatibility layer outputs custom chunk events that standard SDKs hate. If this happens, fallback to the manual `fetch()` block written inside `app/api/chat/route.ts` that manually wraps the text payload.
