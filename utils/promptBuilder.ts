export function buildPrompt(
  linkedinProfile: string,
  background: string,
  targetRole: string
) {
  return `
You are an expert career networking assistant.

Your task is to generate:

1. A personalized cold email subject line
2. A professional outreach email

Recruiter's LinkedIn Profile:
${linkedinProfile}

Candidate Background:
${background}

Target Role:
${targetRole}

Requirements:

- Mention specific details from recruiter profile
- Sound natural and human
- Keep email concise
- Avoid generic AI wording
- Under 200 words
- Include a clear call-to-action

Return ONLY valid JSON.

{
  "subject": "string",
  "email": "string"
}
`;
}