import Link from "next/link";

import { BrandMark } from "@/components/brand/brand-mark";
import { MobileNav } from "@/components/layout/mobile-nav";
import { SectionNav } from "@/components/layout/section-nav";
import { site } from "@/content/site";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-line bg-canvas/85 backdrop-blur-md">
      <div className="container-page flex h-16 items-center justify-between gap-6">
        <Link
          href="/"
          className="flex items-center gap-2.5 rounded-sm"
          aria-label={`${site.name} — home`}
        >
          <BrandMark />
          <span className="flex items-baseline gap-2.5">
            <span className="whitespace-nowrap font-display text-sm font-medium tracking-tight text-fg">
              {site.name}
            </span>
            <span className="hidden whitespace-nowrap font-mono text-[10px] uppercase tracking-[0.16em] text-fg-muted lg:inline">
              BI &amp; Data Analytics
            </span>
          </span>
        </Link>

        <nav aria-label="Primary" className="hidden md:block">
          <SectionNav items={site.nav} />
        </nav>

        <a
          href={`mailto:${site.email}`}
          className="hidden whitespace-nowrap rounded-full border border-line px-4 py-2 font-mono text-[11px] uppercase tracking-[0.14em] text-fg transition-colors hover:border-accent hover:text-accent lg:inline-flex"
        >
          Get in touch
        </a>

        <MobileNav items={site.nav} />
      </div>
    </header>
  );
}
