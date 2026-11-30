import type { ReactNode } from "react";

import { Eyebrow } from "@/components/ui/eyebrow";
import { cn } from "@/lib/utils";

type SectionHeadingProps = {
  eyebrow: string;
  title: ReactNode;
  description?: ReactNode;
  className?: string;
};

export function SectionHeading({
  eyebrow,
  title,
  description,
  className,
}: SectionHeadingProps) {
  return (
    <div className={cn("max-w-2xl space-y-4", className)}>
      <Eyebrow>{eyebrow}</Eyebrow>
      <h2 className="text-h2 text-fg">{title}</h2>
      {description ? (
        <p className="text-base leading-relaxed text-fg-muted">{description}</p>
      ) : null}
    </div>
  );
}
