"use client";

import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

import type { NavItem } from "@/content/site";
import { cn } from "@/lib/utils";

type SectionNavProps = {
  items: readonly NavItem[];
};

export function SectionNav({ items }: SectionNavProps) {
  const pathname = usePathname();
  const [active, setActive] = useState<string | null>(null);

  useEffect(() => {
    if (pathname !== "/") return;

    const sections = items
      .map((item) => document.getElementById(item.section))
      .filter((element): element is HTMLElement => Boolean(element));

    const hero = document.getElementById("top");

    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (!visible[0]) return;
        setActive(visible[0].target.id === "top" ? null : visible[0].target.id);
      },
      { rootMargin: "-35% 0px -50% 0px", threshold: [0, 0.2, 0.5, 1] },
    );

    sections.forEach((section) => observer.observe(section));
    if (hero) observer.observe(hero);
    return () => observer.disconnect();
  }, [pathname, items]);

  const workRouteActive = pathname.startsWith("/work");

  return (
    <ul className="flex items-center gap-8">
      {items.map((item) => {
        const current =
          pathname === "/"
            ? active === item.section
            : workRouteActive && item.section === "work";

        return (
          <li key={item.href}>
            <a
              href={item.href}
              aria-current={current ? "location" : undefined}
              className={cn(
                "relative inline-block py-2 font-mono text-[11px] uppercase tracking-[0.16em] transition-colors",
                current ? "text-fg" : "text-fg-muted hover:text-fg",
              )}
            >
              {item.label}
              <span
                aria-hidden="true"
                className={cn(
                  "absolute inset-x-0 bottom-0 h-px bg-accent transition-opacity",
                  current ? "opacity-100" : "opacity-0",
                )}
              />
            </a>
          </li>
        );
      })}
    </ul>
  );
}
