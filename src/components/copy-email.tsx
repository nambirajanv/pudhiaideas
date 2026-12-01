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
      className="group inline-flex items-center gap-3 rounded-full bg-foreground px-6 py-3 text-sm font-medium text-background transition-opacity hover:opacity-85"
    >
      <span>{email}</span>
      <span
        aria-live="polite"
        className="rounded-full bg-background/15 px-2 py-0.5 text-xs"
      >
        {copied ? "Copied ✓" : "Copy"}
      </span>
    </button>
  );
}
