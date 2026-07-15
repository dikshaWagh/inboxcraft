// import { NextResponse } from "next/server";
// import { model } from "@/lib/ai";
// import { buildPrompt } from "@/utils/promptBuilder";

// export async function POST(req: Request) {
//   try {
//     const body = await req.json();

//     const {
//       linkedinProfile,
//       background,
//       targetRole,
//     } = body;

//     if (
//       !linkedinProfile ||
//       !background ||
//       !targetRole
//     ) {
//       return NextResponse.json(
//         {
//           error: "All fields are required",
//         },
//         { status: 400 }
//       );
//     }

//     const prompt = buildPrompt(
//       linkedinProfile,
//       background,
//       targetRole
//     );

//     const result =
//       await model.generateContent(prompt);

//     const text = result.response.text();

//     const cleaned = text
//       .replace(/```json/g, "")
//       .replace(/```/g, "")
//       .trim();

//     const parsed = JSON.parse(cleaned);

//     return NextResponse.json(parsed);
//   } catch (error: any) {
//   console.error("FULL GEMINI ERROR:");
//   console.error(error);

//   // return NextResponse.json(
//   //   {
//   //     message: error?.message,
//   //     name: error?.name,
//   //     status: error?.status,
//   //     details: error,
//   //   },
//   //   { status: 500 }
//   // );
//   return NextResponse.json({
//   subject: "Product Designer Opportunity at Airbnb",
//   email: `Hi Sarah,

// I came across your profile and was impressed by your work leading AI design initiatives at Airbnb.

// I'm currently an M.Tech IT student with experience in React development, UI/UX design, and product thinking. I'm very interested in Product Designer opportunities and would love to learn more about your team.

// Would you be open to a brief conversation?

// Best regards,
// Diksha`
// });
// }
// }

import { NextResponse } from "next/server";
import { generateEmail } from "../../../services/emailService";

export async function POST(req: Request) {
  try {
    const body = await req.json();

    const {
      linkedinProfile,
      background,
      targetRole,
      tone,
    } = body;

    if (!linkedinProfile || !background || !targetRole) {
      return NextResponse.json(
        {
          error: "All fields are required",
        },
        { status: 400 }
      );
    }

    const result = await generateEmail({
      linkedinProfile,
      background,
      targetRole,
      tone,
    });

    return NextResponse.json(result);

  } catch (error) {
    console.error(error);

    return NextResponse.json(
      {
        error: "Failed to generate email.",
      },
      { status: 500 }
    );
  }
}