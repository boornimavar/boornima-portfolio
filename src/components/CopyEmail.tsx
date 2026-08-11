"use client";

import { useEffect, useState } from "react";
import { CheckIcon } from "@/components/icons";

/**
 * The email is a real mailto link first; the copy button is an addition, not a
 * replacement. If the clipboard API is unavailable or blocked the button simply
 * reports failure rather than silently doing nothing.
 */
export function CopyEmail({ email }: { email: string }) {
  const [state, setState] = useState<"idle" | "copied" | "error">("idle");

  useEffect(() => {
    if (state === "idle") return;
    const t = setTimeout(() => setState("idle"), 2000);
    return () => clearTimeout(t);
  }, [state]);

  async function copy() {
    try {
      await navigator.clipboard.writeText(email);
      setState("copied");
    } catch {
      setState("error");
    }
  }

  return (
    <div className="flex flex-wrap items-center gap-3">
      <a
        href={`mailto:${email}`}
        className="display text-2xl break-all hover:text-accent sm:text-3xl"
      >
        {email}
      </a>
      <button
        type="button"
        onClick={copy}
        className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-rule-strong px-3 py-1 text-xs text-ink-2 transition-colors hover:border-accent hover:text-accent"
      >
        {state === "copied" && <CheckIcon className="text-accent" />}
        {state === "copied"
          ? "Copied"
          : state === "error"
            ? "Press Ctrl+C"
            : "Copy"}
      </button>
      {/* Announces the result to screen readers, which otherwise get no
          feedback from a purely visual label change. */}
      <span aria-live="polite" className="sr-only">
        {state === "copied"
          ? "Email address copied to clipboard"
          : state === "error"
            ? "Could not copy automatically"
            : ""}
      </span>
    </div>
  );
}
