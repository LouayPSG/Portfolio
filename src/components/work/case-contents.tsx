"use client";

import { useEffect, useState } from "react";

import type { CaseSection } from "@/content/projects";
import { cn } from "@/lib/utils";

export function CaseContents({ sections }: { sections: readonly CaseSection[] }) {
  const [active, setActive] = useState<string>(sections[0]?.id ?? "");

  useEffect(() => {
    const elements = sections
      .map((section) => document.getElementById(section.id))
      .filter((element): element is HTMLElement => Boolean(element));

    if (elements.length === 0) return;

    let frame = 0;

    const update = () => {
      frame = 0;

      const atBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 2;

      if (atBottom) {
        setActive(elements[elements.length - 1].id);
        return;
      }

      const line = window.scrollY + window.innerHeight * 0.14;
      let current = elements[0].id;

      for (const element of elements) {
        const top = element.getBoundingClientRect().top + window.scrollY;
        if (top <= line) current = element.id;
      }

      setActive(current);
    };

    const onScroll = () => {
      if (frame === 0) frame = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);

    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [sections]);

  return (
    <ol className="space-y-2.5 border-l border-line pl-4">
      {sections.map((section) => {
        const current = section.id === active;

        return (
          <li key={section.id} className="relative">
            {current ? (
              <span
                aria-hidden="true"
                className="absolute -left-4 top-2.5 h-px w-3 bg-accent"
              />
            ) : null}
            <a
              href={`#${section.id}`}
              aria-current={current ? "location" : undefined}
              className={cn(
                "group flex items-start gap-3 text-sm transition-colors",
                current ? "text-fg" : "text-fg-muted hover:text-fg",
              )}
            >
              <span
                className={cn(
                  "font-mono text-[9px] leading-5 tracking-[0.14em]",
                  current
                    ? "text-accent"
                    : "text-fg-muted group-hover:text-accent",
                )}
              >
                {section.label}
              </span>
              <span className="leading-5">{section.title}</span>
            </a>
          </li>
        );
      })}
    </ol>
  );
}
