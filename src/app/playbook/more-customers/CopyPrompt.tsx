"use client";

import { useState } from "react";

/** Copies the quoting prompt. Falls back to a selected field if the clipboard is blocked. */
export default function CopyPrompt({ text }: { text: string }) {
  const [copied, setCopied] = useState(false);

  async function copy() {
    let did = false;
    try {
      await navigator.clipboard.writeText(text);
      did = true;
    } catch { /* Fall through to a selected field. */ }
    if (!did) {
      try {
        const area = document.createElement("textarea");
        area.value = text;
        area.setAttribute("readonly", "");
        area.style.position = "fixed";
        area.style.left = "-9999px";
        document.body.append(area);
        area.select();
        did = document.execCommand("copy");
        area.remove();
      } catch { did = false; }
    }
    if (!did) return;
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2000);
  }

  return (
    <button
      type="button"
      onClick={copy}
      className="press mt-3 inline-flex min-h-11 items-center justify-center rounded-full border-[1.5px] border-atlantic bg-white px-6 text-base font-extrabold text-atlantic hover:bg-[#f3f8fb]"
    >
      {copied ? "Copied" : "Copy"}
    </button>
  );
}
