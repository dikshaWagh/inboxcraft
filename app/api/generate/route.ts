import { NextRequest, NextResponse } from "next/server";

/**
 * POST /api/generate
 * Body: { linkedinProfile, background, targetRole, tone }
 * Returns: { subject, email }
 *
 * Uses Groq's OpenAI-compatible chat completions endpoint.
 * Requires GROQ_API_KEY in .env.local (get one free at https://console.groq.com/keys).
 */

const GROQ_MODEL = "openai/gpt-oss-120b"; // llama-3.3-70b-versatile was deprecated by Groq in June 2026

export async function POST(req: NextRequest) {
  try {
    const { linkedinProfile, background, targetRole, tone } = await req.json();

    if (!background || !targetRole) {
      return NextResponse.json(
        { error: "Missing required fields: background and targetRole." },
        { status: 400 }
      );
    }

    const apiKey = process.env.GROQ_API_KEY;
    if (!apiKey) {
      return NextResponse.json(
        { error: "Server is missing GROQ_API_KEY. Add it to .env.local and restart the server." },
        { status: 500 }
      );
    }

    const prompt = `You are an expert at writing short, highly personalized cold outreach emails from job seekers to recruiters.

Recruiter's LinkedIn profile / context (may be empty):
${linkedinProfile || "(not provided)"}

Sender's background:
${background}

Target role the sender is interested in:
${targetRole}

Desired tone: ${tone}

Write a cold outreach email from the sender to this recruiter. Requirements:
- Keep the body between 80-150 words.
- Reference specific details from the recruiter's profile if provided, to show genuine personalization. If no profile is provided, keep it general but still warm and specific about the sender's fit for the role.
- End with one clear, low-friction call-to-action (e.g. asking for a brief chat).
- Do not use generic greetings like "Dear Hiring Manager" — use "Hi [Recruiter's name]," if a name is available in the profile, otherwise "Hi there,".
- Do not include placeholder brackets like [Your Name] — sign off simply as "Best," without a name.

Respond with ONLY a single JSON object and absolutely nothing else — no explanation, no preamble, no markdown code fences, no text before or after it. Your entire response must start with { and end with }. Exact shape:
{"subject": "...", "email": "..."}`;

    const response = await fetch("https://api.groq.com/openai/v1/chat/completions", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: GROQ_MODEL,
        messages: [{ role: "user", content: prompt }],
        temperature: 0.7,
        max_completion_tokens: 1500, // gpt-oss models consume part of this budget on internal reasoning before the actual answer
        reasoning_effort: "low", // minimize reasoning overhead so more budget goes to the actual JSON output
      }),
    });

    if (!response.ok) {
      const errText = await response.text();
      console.error("Groq API error:", response.status, errText);
      return NextResponse.json(
        { error: `Groq API error (${response.status}). Check your GROQ_API_KEY is valid and not expired.` },
        { status: 502 }
      );
    }

    const data = await response.json();
    const raw = data.choices?.[0]?.message?.content?.trim() ?? "";

    // Strip markdown code fences if the model wrapped the JSON anyway
    let cleaned = raw.replace(/^```json\s*/i, "").replace(/^```\s*/i, "").replace(/```\s*$/i, "").trim();

    // Some models (esp. gpt-oss family) prepend/append commentary around the JSON.
    // Extract the first {...} block instead of requiring the whole string to be clean JSON.
    const jsonMatch = cleaned.match(/\{[\s\S]*\}/);
    if (jsonMatch) {
      cleaned = jsonMatch[0];
    }

    let parsed: { subject?: string; email?: string };
    try {
      parsed = JSON.parse(cleaned);
    } catch {
      console.error("Failed to parse model output as JSON. Raw output was:\n", raw);
      return NextResponse.json(
        { error: "AI returned an unexpected format. Try generating again." },
        { status: 502 }
      );
    }

    if (!parsed.subject || !parsed.email) {
      return NextResponse.json(
        { error: "AI response was missing subject or email." },
        { status: 502 }
      );
    }

    return NextResponse.json({ subject: parsed.subject, email: parsed.email });
  } catch (err: any) {
    console.error("Unexpected error in /api/generate:", err);
    return NextResponse.json(
      { error: err.message ?? "Something went wrong while generating the email." },
      { status: 500 }
    );
  }
}