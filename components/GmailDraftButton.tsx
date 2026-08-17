"use client";

import { useState } from "react";
import { useSession, signIn } from "next-auth/react";
import { Mail, Loader2, Check, AlertCircle } from "lucide-react";

interface GmailDraftButtonProps {
  subject: string;
  body: string;
  to?: string;
}

export default function GmailDraftButton({ subject, body, to }: GmailDraftButtonProps) {
  const { data: session, status } = useSession();
  const [state, setState] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState("");

  const handleClick = async () => {
    // Not signed in yet → kick off Google OAuth, which will bring the user
    // back to this page after granting Gmail draft permission.
    if (status !== "authenticated") {
      await signIn("google");
      return;
    }

    setState("loading");
    setErrorMsg("");
    try {
      const res = await fetch("/api/gmail/draft", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ to, subject, body }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed to create draft.");
      setState("success");
      setTimeout(() => setState("idle"), 2500);
    } catch (err: any) {
      setState("error");
      setErrorMsg(err.message);
    }
  };

  return (
    <div className="inline-flex flex-col gap-1">
      <button
        onClick={handleClick}
        disabled={state === "loading"}
        className="flex items-center gap-2 rounded-lg bg-red-500 px-4 py-2 text-sm font-medium text-white hover:bg-red-600 disabled:opacity-60"
      >
        {state === "loading" ? (
          <>
            <Loader2 size={15} className="animate-spin" /> Creating draft...
          </>
        ) : state === "success" ? (
          <>
            <Check size={15} /> Draft created in Gmail
          </>
        ) : (
          <>
            <Mail size={15} />
            {status === "authenticated" ? "Send to Gmail Drafts" : "Connect Gmail"}
          </>
        )}
      </button>
      {state === "error" && (
        <p className="flex items-center gap-1 text-xs text-red-600">
          <AlertCircle size={12} /> {errorMsg}
        </p>
      )}
    </div>
  );
}
