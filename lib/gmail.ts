/**
 * Minimal Gmail API client for creating a draft email.
 * Uses fetch directly against the Gmail REST API (no googleapis dependency needed).
 */

interface CreateDraftParams {
  accessToken: string;
  to?: string; // optional — leave blank so the user fills it in Gmail
  subject: string;
  body: string;
}

/** Builds an RFC 2822 message and base64url-encodes it, as required by the Gmail API. */
function buildRawMessage({ to, subject, body }: Omit<CreateDraftParams, "accessToken">): string {
  const headers = [
    to ? `To: ${to}` : null,
    `Subject: ${subject}`,
    "Content-Type: text/plain; charset=utf-8",
    "MIME-Version: 1.0",
  ]
    .filter(Boolean)
    .join("\r\n");

  const message = `${headers}\r\n\r\n${body}`;

  // base64url encode (Gmail requires URL-safe base64, no padding)
  return Buffer.from(message)
    .toString("base64")
    .replace(/\+/g, "-")
    .replace(/\//g, "_")
    .replace(/=+$/, "");
}

export async function createGmailDraft(params: CreateDraftParams) {
  const raw = buildRawMessage(params);

  const res = await fetch("https://gmail.googleapis.com/gmail/v1/users/me/drafts", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${params.accessToken}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      message: { raw },
    }),
  });

  if (!res.ok) {
    const errBody = await res.text();
    throw new Error(`Gmail API error (${res.status}): ${errBody}`);
  }

  return res.json(); // contains draft id + message id
}
