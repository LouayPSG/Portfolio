"use client";

import { Menu, X } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useId, useRef, useState } from "react";

import type { NavItem } from "@/content/site";
import { site } from "@/content/site";

type MobileNavProps = {
  items: readonly NavItem[];
};

const FOCUSABLE =
  'a[href], button:not([disabled]), input:not([disabled]), [tabindex]:not([tabindex="-1"])';

export function MobileNav({ items }: MobileNavProps) {
  const [open, setOpen] = useState(false);
  const reduceMotion = useReducedMotion();
  const panelId = useId();
  const pathname = usePathname();
  const buttonRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  // Close when the route changes (browser back/forward, link navigation).
  // Adjusted during render instead of in an effect, per React's guidance.
  const [openPath, setOpenPath] = useState(pathname);
  if (pathname !== openPath) {
    setOpenPath(pathname);
    if (open) setOpen(false);
  }

  useEffect(() => {
    if (!open) return;

    const panel = panelRef.current;
    panel?.querySelector<HTMLAnchorElement>("a")?.focus();

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        setOpen(false);
        buttonRef.current?.focus();
        return;
      }

      if (event.key !== "Tab" || !panel) return;

      const focusable = Array.from(panel.querySelectorAll<HTMLElement>(FOCUSABLE));
      if (focusable.length === 0) return;

      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      const active = document.activeElement;

      // Keep focus inside the panel, and include the trigger so it stays reachable.
      if (event.shiftKey && (active === first || active === buttonRef.current)) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && active === last) {
        event.preventDefault();
        buttonRef.current?.focus();
      } else if (!event.shiftKey && active === buttonRef.current) {
        event.preventDefault();
        first.focus();
      }
    };

    const onPointerDown = (event: PointerEvent) => {
      const target = event.target as Node | null;
      if (!target) return;
      if (panel?.contains(target) || buttonRef.current?.contains(target)) return;
      setOpen(false);
    };

    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("pointerdown", onPointerDown);

    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("pointerdown", onPointerDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [open]);

  return (
    <div className="md:hidden">
      <button
        ref={buttonRef}
        type="button"
        aria-expanded={open}
        aria-controls={panelId}
        aria-label={open ? "Close menu" : "Open menu"}
        onClick={() => setOpen((value) => !value)}
        className="relative z-50 inline-flex size-11 items-center justify-center rounded-full border border-line text-fg transition-colors hover:border-line-strong hover:bg-surface"
      >
        {open ? <X aria-hidden="true" size={18} /> : <Menu aria-hidden="true" size={18} />}
      </button>

      {open ? (
        <>
          <div
            aria-hidden="true"
            className="absolute inset-x-0 top-full z-0 h-[calc(100dvh-4rem)] bg-canvas/80 backdrop-blur-sm"
            onClick={() => setOpen(false)}
          />
          <motion.div
            ref={panelRef}
            id={panelId}
            initial={reduceMotion ? false : { opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: reduceMotion ? 0 : 0.18, ease: "easeOut" }}
            className="absolute inset-x-0 top-full z-10 max-h-[calc(100dvh-4rem)] overflow-y-auto border-b border-line bg-canvas px-5 pb-8 pt-4"
          >
            <nav aria-label="Mobile">
              <p className="eyebrow mb-3">Menu</p>
              <ul className="flex flex-col gap-1">
                {items.map((item, index) => (
                  <li key={item.href}>
                    <a
                      href={item.href}
                      onClick={() => setOpen(false)}
                      className="group flex items-baseline gap-4 rounded-md py-3"
                    >
                      <span className="font-mono text-[9px] tracking-[0.16em] text-fg-muted transition-colors group-hover:text-accent">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <span className="font-display text-2xl text-fg transition-colors group-hover:text-accent">
                        {item.label}
                      </span>
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
            <div className="mt-4 flex flex-wrap items-center gap-3">
              <a
                href={`mailto:${site.email}`}
                onClick={() => setOpen(false)}
                className="inline-flex rounded-full border border-line-strong px-5 py-2.5 font-mono text-xs uppercase tracking-[0.14em] text-fg"
              >
                Email
              </a>
              <Link
                href="/#contact"
                onClick={() => setOpen(false)}
                className="inline-flex rounded-full bg-accent px-5 py-2.5 font-mono text-xs uppercase tracking-[0.14em] text-paper-fg"
              >
                Start a conversation
              </Link>
            </div>
            <p className="mt-6 border-t border-line pt-4 font-mono text-[10px] uppercase tracking-[0.16em] text-fg-muted">
              {site.role}
            </p>
          </motion.div>
        </>
      ) : null}
    </div>
  );
}
