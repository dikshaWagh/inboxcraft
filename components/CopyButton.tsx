"use client";

import { useState } from "react";
import { Copy, Check, ChevronDown } from "lucide-react";

interface CopyButtonProps {
  subject: string;
  body: string;
}

/** Converts a plain-text email body into simple HTML (paragraphs + line breaks). */
function bodyToHtml(body: string): string {
  const escaped = body
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
  const paragraphs = escaped
    .split(/\n{2,}/)
    .map((p) => `<p>${p.replace(/\n/g, "<br/>")}</p>`)
    .join("");
  return paragraphs;
}

export default function CopyButton({ subject, body }: CopyButtonProps) {
  const [copied, setCopied] = useState<null | "text" | "html">(null);
  const [menuOpen, setMenuOpen] = useState(false);

  const flash = (type: "text" | "html") => {
    setCopied(type);
    setTimeout(() => setCopied(null), 1800);
  };

  const copyPlainText = async () => {
    const full = `Subject: ${subject}\n\n${body}`;
    await navigator.clipboard.writeText(full);
    flash("text");
    setMenuOpen(false);
  };

  const copyAsHtml = async () => {
    const html = bodyToHtml(body);
    try {
      // Rich clipboard write: HTML + plain text fallback
      const item = new ClipboardItem({
        "text/html": new Blob([html], { type: "text/html" }),
        "text/plain": new Blob([body], { type: "text/plain" }),
      });
      await navigator.clipboard.write([item]);
    } catch {
      // Fallback for browsers without ClipboardItem HTML support
      await navigator.clipboard.writeText(body);
    }
    flash("html");
    setMenuOpen(false);
  };

  return (
    <div className="relative inline-block">
      <div className="flex overflow-hidden rounded-lg border border-gray-200">
        <button
          onClick={copyPlainText}
          className="flex items-center gap-2 bg-white px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50"
        >
          {copied === "text" ? (
            <>
              <Check size={15} className="text-green-600" /> Copied
            </>
          ) : (
            <>
              <Copy size={15} /> Copy
            </>
          )}
        </button>
        <button
          onClick={() => setMenuOpen((o) => !o)}
          className="border-l border-gray-200 bg-white px-2 py-2 text-gray-500 hover:bg-gray-50"
          aria-label="More copy options"
        >
          <ChevronDown size={15} />
        </button>
      </div>

      {menuOpen && (
        <div className="absolute right-0 z-10 mt-1 w-44 overflow-hidden rounded-lg border border-gray-200 bg-white shadow-lg">
          <button
            onClick={copyPlainText}
            className="block w-full px-4 py-2 text-left text-sm text-gray-700 hover:bg-gray-50"
          >
            Copy as plain text
          </button>
          <button
            onClick={copyAsHtml}
            className="block w-full px-4 py-2 text-left text-sm text-gray-700 hover:bg-gray-50"
          >
            Copy as HTML
            {copied === "html" && <Check size={13} className="ml-2 inline text-green-600" />}
          </button>
        </div>
      )}
    </div>
  );
}
