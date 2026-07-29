# ✉️ InboxCraft

Generate personalized recruiter outreach emails in seconds using AI.

InboxCraft is an AI-powered outreach assistant that helps students, job seekers, and professionals craft personalized cold emails based on recruiter information, career goals, and communication style.

---

## 🚀 Features

- 🤖 AI-powered recruiter outreach email generation
- 👤 Recruiter profile analysis
- 📝 Candidate background customization
- 🎯 Target role selection
- 💼 Outreach purpose selection
  - Apply for a Role
  - Networking
  - Referral Request
  - Internship
- 🎨 Email tone customization
  - Professional
  - Friendly
  - Confident
  - Concise
  - Enthusiastic
- 📩 Personalized subject line generation
- ⚡ Fast AI responses using Groq
- 🎨 Modern SaaS-inspired UI built with Tailwind CSS
- 📱 Responsive design
- 🔒 Server-side AI API integration with Next.js App Router

---

# 📸 Preview

## Hero Section

A modern AI-inspired landing page featuring premium typography, gradients, and glassmorphism.

---

## Email Generator

Users provide:

- Recruiter's LinkedIn profile
- Their professional background
- Target role
- Outreach purpose
- Preferred writing tone

InboxCraft generates:

- Personalized subject line
- Tailored outreach email
- Professional call-to-action

---

# 🛠 Tech Stack

## Frontend

- Next.js 15 (App Router)
- React
- TypeScript
- Tailwind CSS
- Lucide React

## Backend

- Next.js API Routes

## AI

- Groq API
- Llama 3.3 70B (via Groq)

## Deployment

- Vercel

---

# 📂 Project Structure

```
app/
├── api/
│   └── generate/
│       └── route.ts
├── page.tsx

components/
├── Hero.tsx
├── GenerateForm.tsx
├── OutputPanel.tsx
├── HowItWorks.tsx
├── ExampleTransformation.tsx
├── Footer.tsx

services/
├── emailService.ts

lib/
├── ai.ts

utils/
├── promptBuilder.ts
```

---

# ⚙️ Environment Variables

Create a `.env.local` file.

```env
GROQ_API_KEY=your_api_key_here
```

---

# 🧠 How It Works

1. Paste the recruiter's LinkedIn profile.
2. Enter your professional background.
3. Specify your target role.
4. Select your outreach purpose.
5. Choose your preferred email tone.
6. AI generates a personalized subject line and outreach email.

```
GenerateForm
      │
      ▼
Next.js API Route
      │
      ▼
Prompt Builder
      │
      ▼
Groq AI (Llama 3.3)
      │
      ▼
Generated Email
```

---

# 🚦 Getting Started

Clone the repository

```bash
git clone https://github.com/yourusername/inboxcraft.git
```

Navigate into the project

```bash
cd inboxcraft
```

Install dependencies

```bash
npm install
```

Run the development server

```bash
npm run dev
```

Open your browser

```
http://localhost:3000
```

---

# 🎯 Current Workflow

- Enter recruiter information
- Add your background
- Select your target role
- Choose your outreach purpose
- Pick your preferred writing tone
- Generate a personalized recruiter email instantly

---

# 🔮 Upcoming Features

- ✨ AI-generated follow-up emails
- 📄 Resume upload and parsing
- 🔗 LinkedIn profile URL parsing
- 📊 Email quality score
- 💬 LinkedIn connection request generator
- 📧 Gmail draft integration
- 📋 One-click copy
- 💾 Email history
- 🔐 Authentication
- 📈 Usage analytics

---

# 💡 Why InboxCraft?

Instead of asking users to write prompts manually, InboxCraft guides them through a structured workflow by combining:

- Recruiter context
- Candidate background
- Career objective
- Communication style

to generate outreach emails that feel more relevant and personalized.

---
