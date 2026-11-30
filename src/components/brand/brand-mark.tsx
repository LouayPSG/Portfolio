import { cn } from "@/lib/utils";

export function BrandMark({ className }: { className?: string }) {
  return (
    <span
      aria-hidden="true"
      className={cn("grid size-3.5 grid-cols-2 grid-rows-2 gap-[3px]", className)}
    >
      <span className="rounded-full bg-accent" />
      <span className="rounded-full bg-fg-muted/45" />
      <span className="rounded-full bg-fg-muted/45" />
      <span className="rounded-full bg-accent-alt/70" />
    </span>
  );
}
