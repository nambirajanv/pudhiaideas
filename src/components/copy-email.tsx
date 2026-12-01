"use client";

import { useState } from "react";

export function CopyEmail({ email }: { email: string }) {
  const [copied, setCopied] = useState(false);

  async function copy() {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = `mailto:${email}`;
    }
  }

  return (
    <button
      type="button"
      onClick={copy}
      className="group btn btn-primary"
    >
      <span>{email}</span>
      <span
        aria-live="polite"
        className="rounded bg-background/15 px-1.5 py-0.5 text-[11px]"
      >
        {copied ? "Copied ✓" : "Copy"}
      </span>
    </button>
  );
}
