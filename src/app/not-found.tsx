import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Page not found",
  description: "This route does not exist on the portfolio.",
};

export default function NotFound() {
  return (
    <div className="relative overflow-hidden">
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_50%_0%,rgba(100,139,255,0.08),transparent_55%)]"
      />
      <span
        aria-hidden="true"
        className="text-outline pointer-events-none absolute -bottom-10 right-0 -z-10 select-none font-display text-[38vw] leading-none tracking-tighter opacity-50"
      >
        404
      </span>

      <div className="container-page flex min-h-[70svh] flex-col justify-center py-20">
        <p className="eyebrow">404 — Signal lost</p>
        <h1 className="mt-5 max-w-xl text-display text-fg">
          This page has no signal.
        </h1>
        <p className="mt-4 max-w-md text-sm leading-relaxed text-fg-muted">
          The route you followed does not exist, or the work is not published.
          Nothing is shown here that has not been verified.
        </p>

        <div className="mt-8 flex flex-wrap gap-3">
          <Link
            href="/"
            className="inline-flex rounded-full bg-accent px-5 py-3 font-mono text-[11px] uppercase tracking-[0.14em] text-paper-fg transition-colors hover:bg-[#d6ff86]"
          >
            Back to home
          </Link>
          <Link
            href="/work"
            className="inline-flex rounded-full border border-line-strong px-5 py-3 font-mono text-[11px] uppercase tracking-[0.14em] text-fg transition-colors hover:border-accent hover:text-accent"
          >
            Work index
          </Link>
        </div>
      </div>
    </div>
  );
}
