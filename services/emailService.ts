import { client } from "@/lib/ai";
import { buildPrompt } from "@/utils/promptBuilder";

export async function generateEmail({
  linkedinProfile,
  background,
  targetRole,
  tone,
}: {
  linkedinProfile: string;
  background: string;
  targetRole: string;
  tone: string;
}) {
  const prompt = buildPrompt(
    linkedinProfile,
    background,
    targetRole,
    tone
  );

  const completion = await client.chat.completions.create({
    model: "llama-3.3-70b-versatile",
    messages: [
      {
        role: "user",
        content: prompt,
      },
    ],
    temperature: 0.7,
  });

  const text = completion.choices[0]?.message?.content ?? "";

  const cleaned = text
    .replace(/```json/g, "")
    .replace(/```/g, "")
    .trim();
    console.log(text);

  try {
  return JSON.parse(cleaned);
} catch {
  console.log("Groq returned:");
  console.log(cleaned);

  throw new Error("Groq returned invalid JSON.");
}
}