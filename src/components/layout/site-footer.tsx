import Link from "next/link";

import { site } from "@/content/site";

export function SiteFooter() {
  return (
    <footer className="border-t border-line">
      <div className="container-page grid gap-10 py-12 md:grid-cols-[1.2fr_1fr] md:py-16">
        <div className="space-y-3">
          <p className="font-display text-lg text-fg">{site.name}</p>
          <p className="max-w-sm text-sm leading-relaxed text-fg-muted">
            {site.role}. Case studies are published only when their evidence is
            verified.
          </p>
        </div>

        <div className="flex flex-col gap-6 md:items-end">
          <nav aria-label="Footer">
            <ul className="flex flex-wrap gap-x-6 gap-y-2 md:justify-end">
              {site.nav.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="inline-block py-1 font-mono text-[11px] uppercase tracking-[0.16em] text-fg-muted transition-colors hover:text-fg"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
              <li>
                <Link
                  href="/work"
                  className="inline-block py-1 font-mono text-[11px] uppercase tracking-[0.16em] text-fg-muted transition-colors hover:text-fg"
                >
                  Work index
                </Link>
              </li>
            </ul>
          </nav>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 md:justify-end">
            <a
              href={site.linkedin}
              target="_blank"
              rel="me noopener noreferrer"
              className="inline-block py-1 font-mono text-[11px] uppercase tracking-[0.16em] text-fg-muted transition-colors hover:text-accent"
            >
              LinkedIn
            </a>
            <a
              href={site.github}
              target="_blank"
              rel="me noopener noreferrer"
              className="inline-block py-1 font-mono text-[11px] uppercase tracking-[0.16em] text-fg-muted transition-colors hover:text-accent"
            >
              GitHub
            </a>
            <a
              href={site.cv.en}
              download
              className="inline-block py-1 font-mono text-[11px] uppercase tracking-[0.16em] text-fg-muted transition-colors hover:text-accent"
            >
              CV (EN)
            </a>
            <a
              href={site.cv.fr}
              download
              lang="fr"
              className="inline-block py-1 font-mono text-[11px] uppercase tracking-[0.16em] text-fg-muted transition-colors hover:text-accent"
            >
              CV (FR)
            </a>
          </div>
          <a
            href={`mailto:${site.email}`}
            className="inline-block py-1 font-mono text-xs text-fg underline decoration-line-strong underline-offset-4 transition-colors hover:text-accent hover:decoration-accent"
          >
            {site.email}
          </a>
        </div>
      </div>

      <div className="border-t border-line">
        <div className="container-page flex flex-col gap-2 py-6 font-mono text-[10px] uppercase tracking-[0.16em] text-fg-muted sm:flex-row sm:items-center sm:justify-between">
          <p>{site.name} — {site.location}</p>
          <p>Business Intelligence &amp; Data Analytics</p>
        </div>
      </div>
    </footer>
  );
}
