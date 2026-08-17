# InboxCraft

InboxCraft is a tool for generating personalized cold outreach emails to recruiters. It uses Groq's LLM API to generate an email based on the recruiter's profile, your background, target role, and preferred tone.

## Features

- Generate a personalized cold email based on recruiter profile, your background, target role, and tone
- Heuristic quality score for the generated email (length, spam phrases, personalization, CTA clarity, subject line)
- Copy the email as plain text or HTML
- Sign in with Google and push the generated email directly into Gmail Drafts

## Tech Stack

- Next.js (App Router)
- TypeScript
- Tailwind CSS
- NextAuth (Google OAuth)
- Groq API (openai/gpt-oss-120b)
- Gmail API

## Getting Started

### Prerequisites

- Node.js 18 or later
- A Groq API key (https://console.groq.com/keys)
- A Google Cloud project with the Gmail API enabled and OAuth credentials

### Installation

```bash
npm install
```

### Environment Variables

Create a `.env.local` file in the project root:

```
GROQ_API_KEY=your_groq_api_key
GOOGLE_CLIENT_ID=your_google_client_id
GOOGLE_CLIENT_SECRET=your_google_client_secret
NEXTAUTH_SECRET=generate_with_openssl_rand_base64_32
NEXTAUTH_URL=http://localhost:3000
```

### Google OAuth Setup

1. Create a project in Google Cloud Console.
2. Enable the Gmail API.
3. Create an OAuth Client ID (Web application type).
4. Add `http://localhost:3000/api/auth/callback/google` as an authorized redirect URI.
5. Add the scope `https://www.googleapis.com/auth/gmail.compose` on the OAuth consent screen.
6. Add your Google account as a test user while the app is in testing mode.

### Running Locally

```bash
npm run dev
```

The app will be available at http://localhost:3000.

## Project Structure

```
app/
  api/
    auth/[...nextauth]/route.ts   NextAuth configuration
    generate/route.ts             Email generation endpoint (Groq)
    gmail/draft/route.ts          Gmail draft creation endpoint
  providers.tsx                   SessionProvider wrapper
  layout.tsx
  page.tsx
components/
  GenerateForm.tsx                Input form
  OutputPanel.tsx                 Generated email display
  QualityScore.tsx                Email quality score UI
  CopyButton.tsx                  Copy to clipboard
  GmailDraftButton.tsx            Gmail draft creation UI
lib/
  gmail.ts                        Gmail API helper
utils/
  spamScore.ts                    Quality score heuristic
```

## Notes

- The quality score is a heuristic estimate based on length, tone, and personalization patterns. It is not a guarantee of deliverability.
- The Gmail integration only creates drafts. It does not send emails automatically.
- While the Google Cloud OAuth consent screen is in testing mode, only test users added manually can sign in.

## License

MIT
