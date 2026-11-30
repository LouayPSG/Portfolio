import type { CaseSectionState } from "@/content/projects";
import { cn } from "@/lib/utils";

const states: Record<
  CaseSectionState,
  { label: string; className: string; dot: string }
> = {
  documented: {
    label: "Documented",
    className: "border-accent/40 text-accent",
    dot: "bg-accent",
  },
  pending: {
    label: "Pending documentation",
    className: "border-accent-alt/40 text-accent-alt",
    dot: "bg-accent-alt",
  },
  unavailable: {
    label: "Not published",
    className: "border-line-strong text-fg-muted",
    dot: "bg-fg-muted",
  },
};

export function CaseState({
  state,
  className,
}: {
  state: CaseSectionState;
  className?: string;
}) {
  const config = states[state];

  return (
    <span
      className={cn(
        "inline-flex items-center gap-2 rounded-full border px-2.5 py-1 font-mono text-[9px] uppercase tracking-[0.14em]",
        config.className,
        className,
      )}
    >
      <span aria-hidden="true" className={cn("size-1.5 rounded-full", config.dot)} />
      {config.label}
    </span>
  );
}
