import { cn } from "@/lib/utils";

type StatusPillProps = {
  label: string;
  tone?: "live" | "progress" | "neutral";
  className?: string;
};

const tones = {
  live: "border-accent/40 text-accent",
  progress: "border-accent-alt/40 text-accent-alt",
  neutral: "border-line-strong text-fg-muted",
} as const;

export function StatusPill({ label, tone = "neutral", className }: StatusPillProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-2 whitespace-nowrap rounded-full border px-3 py-1 font-mono text-[10px] uppercase tracking-[0.14em]",
        tones[tone],
        className,
      )}
    >
      <span aria-hidden="true" className="size-1.5 rounded-full bg-current" />
      {label}
    </span>
  );
}
