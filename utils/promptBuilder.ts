const toneGuide: Record<string, string> = {
  Professional:
    "Use a formal, polished, and respectful tone. Avoid slang and keep the language professional.",

  Friendly:
    "Use a warm, conversational, and approachable tone while remaining professional.",

  Confident:
    "Highlight the candidate's strengths confidently without sounding arrogant or exaggerating achievements.",

  Concise:
    "Keep the email under 120 words. Use short sentences and get straight to the point.",

  Enthusiastic:
    "Show genuine excitement for the opportunity while maintaining professionalism.",
};

export function buildPrompt(
  linkedinProfile: string,
  background: string,
  targetRole: string,
  tone: string
) {
  return `
You are an expert career networking assistant.

Your job is to write a personalized recruiter outreach email.

========================
Recruiter's LinkedIn Profile
========================
${linkedinProfile}

========================
Candidate Background
========================
${background}

========================
Target Role
========================
${targetRole}

========================
Writing Style
========================
${toneGuide[tone]}

Instructions:

- Carefully analyze the recruiter's profile.
- Personalize the email based on the recruiter's interests.
- Connect the candidate's background naturally.
- Do NOT invent facts.
- Do NOT exaggerate experience.
- Include a clear call-to-action.
- Keep the email concise.
- Match the requested writing style.

IMPORTANT:

Return ONLY a valid JSON object.

Do NOT write:
- Here is your email
- Here are the emails
- Any explanation
- Markdown
- Triple backticks

The response MUST start with {
and end with }

Return exactly this format:

{
  "subject": "Subject line here",
  "email": "Complete email here"
}
`;
}