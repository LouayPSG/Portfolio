"use client";

import { Check, Copy } from "lucide-react";
import { useEffect, useRef, useState } from "react";

import { cn } from "@/lib/utils";

type CopyEmailProps = {
  email: string;
  className?: string;
};

export function CopyEmail({ email, className }: CopyEmailProps) {
  const [state, setState] = useState<"idle" | "copied" | "failed">("idle");
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (timer.current) clearTimeout(timer.current);
    };
  }, []);

  const reset = () => {
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(() => setState("idle"), 2000);
  };

  async function copy() {
    try {
      await navigator.clipboard.writeText(email);
      setState("copied");
      reset();
    } catch {
      setState("failed");
      reset();
    }
  }

  const label =
    state === "copied"
      ? "Email copied"
      : state === "failed"
        ? "Copy failed — select the email above"
        : `Copy ${email} to clipboard`;

  return (
    <span className={cn("inline-flex items-center gap-3", className)}>
      <button
        type="button"
        onClick={copy}
        aria-label={label}
        className="inline-flex items-center gap-2 rounded-full border border-line px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-fg-muted transition-colors hover:border-accent hover:text-accent"
      >
        {state === "copied" ? (
          <Check aria-hidden="true" size={12} />
        ) : (
          <Copy aria-hidden="true" size={12} />
        )}
        {state === "copied" ? "Copied" : state === "failed" ? "Copy failed" : "Copy"}
      </button>
      <span aria-live="polite" className="sr-only">
        {state === "idle" ? "" : label}
      </span>
    </span>
  );
}
