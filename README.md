# ✉️ InboxCraft

Generate highly personalized recruiter outreach emails in seconds using AI.

InboxCraft helps students, job seekers, and professionals create tailored cold emails by analyzing recruiter information and matching it with the sender's background and target role.

---

## 🚀 Features

* AI-powered cold email generation
* Recruiter profile input
* User background analysis
* Target role customization
* Personalized subject line generation
* Clean and modern SaaS-inspired UI
* Built with Next.js App Router
* Gemini AI integration

---

## 📸 Preview

### Hero Section

Modern AI-inspired landing page with gradient lighting and premium typography.

### Email Generator

Users provide:

* Recruiter's LinkedIn profile information
* Their background and experience
* Target role

InboxCraft then generates:

* Personalized subject line
* Tailored cold outreach email
* Professional call-to-action

---

## 🛠 Tech Stack

### Frontend

* Next.js 15+
* React
* Tailwind CSS
* shadcn/ui
* Lucide Icons
* Framer Motion

### Backend

* Next.js API Routes

### AI

* Google Gemini API

### Deployment

* Vercel

---

## 📂 Project Structure

```bash
app/
├── api/
│   └── generate/
│       └── route.ts
├── page.tsx

components/
├── Hero.jsx
├── GenerateForm.jsx
├── HowItWorks.jsx
├── ExampleTransformation.jsx
├── Footer.jsx

lib/
├── ai.ts

utils/
├── promptBuilder.ts
```

---

## ⚙️ Environment Variables

Create a `.env.local` file:

```env
GEMINI_API_KEY=your_api_key_here
```

---

## 🧠 How It Works

1. User pastes recruiter profile information.
2. User enters their background.
3. User specifies the target role.
4. Frontend sends data to the API route.
5. Gemini AI generates a personalized outreach email.
6. Generated content is displayed instantly.

```text
GenerateForm
      ↓
Next.js API Route
      ↓
Gemini AI
      ↓
Generated Email
```

---

## 🚦 Getting Started

Clone the repository:

```bash
git clone https://github.com/yourusername/inboxcraft.git
```

Navigate into the project:

```bash
cd inboxcraft
```

Install dependencies:

```bash
npm install
```

Run the development server:

```bash
npm run dev
```

Open:

```bash
http://localhost:3000
```

---

## 🎯 Future Improvements

* LinkedIn URL parsing
* Email tone customization
* Multiple outreach styles
* Copy-to-clipboard functionality
* Email history
* Authentication
* Usage analytics
* Resume upload support


