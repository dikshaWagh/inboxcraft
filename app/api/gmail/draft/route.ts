import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";
import { createGmailDraft } from "@/lib/gmail";

export async function POST(req: NextRequest) {
  const session = await getServerSession(authOptions);
  const accessToken = (session as any)?.accessToken;

  if (!accessToken) {
    return NextResponse.json(
      { error: "Not signed in with Google, or missing Gmail permission." },
      { status: 401 }
    );
  }

  const { to, subject, body } = await req.json();

  if (!subject || !body) {
    return NextResponse.json({ error: "Missing subject or body." }, { status: 400 });
  }

  try {
    const draft = await createGmailDraft({ accessToken, to, subject, body });
    return NextResponse.json({ success: true, draftId: draft.id });
  } catch (err: any) {
    return NextResponse.json(
      { error: err.message ?? "Failed to create Gmail draft." },
      { status: 500 }
    );
  }
}
