import type { Metadata } from "next";
import Link from "next/link";

import { Reveal } from "@/components/motion/reveal";
import { CaseState } from "@/components/work/case-state";
import { Eyebrow } from "@/components/ui/eyebrow";
import { StatusPill } from "@/components/ui/status-pill";
import { publicProjects, statusTone } from "@/content/projects";
import { projectRange } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Work",
  description:
    "Public project index — business intelligence, data analytics, and academic builds, each labelled with its real status.",
};

export default function WorkIndexPage() {
  return (
    <div>
      <header className="relative overflow-hidden border-b border-line">
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_20%_0%,rgba(197,244,103,0.08),transparent_55%)]"
        />
        <div className="container-page py-16 md:py-24">
          <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
            <div className="space-y-5 lg:col-span-7">
              <Eyebrow>
                Work index / {projectRange(publicProjects.map((project) => project.number))}
              </Eyebrow>
              <h1 className="text-display max-w-2xl text-fg">
                Every project, with its real status.
              </h1>
            </div>
            <div className="space-y-4 lg:col-span-4 lg:col-start-9">
              <p className="text-sm leading-relaxed text-fg-muted">
                Each case study separates what exists today from what is planned
                and what is not published. Missing evidence stays missing.
              </p>
              <Link
                href="/"
                className="group inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.16em] text-fg-muted transition-colors hover:text-accent"
              >
                <span
                  aria-hidden="true"
                  className="transition-transform duration-300 group-hover:-translate-x-1"
                >
                  ←
                </span>
                Back to home
              </Link>
            </div>
          </div>

          <div className="mt-14 flex flex-wrap items-center gap-x-5 gap-y-3 border-t border-line pt-5">
            <span className="font-mono text-[9px] uppercase tracking-[0.16em] text-fg-muted">
              How to read a case study
            </span>
            <CaseState state="documented" />
            <CaseState state="pending" />
            <CaseState state="unavailable" />
          </div>
        </div>
      </header>

      <section className="py-8 md:py-12">
        <div className="container-page">
          <ol>
            {publicProjects.map((project, index) => (
              <li key={project.slug}>
                <Reveal delay={index * 0.04}>
                  <Link
                    href={`/work/${project.slug}`}
                    className="group grid gap-5 border-b border-line py-8 transition-colors first:border-t md:grid-cols-12 md:items-center md:gap-8 md:py-10"
                  >
                    <div className="flex items-center gap-4 md:col-span-1">
                      <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-fg-muted transition-colors group-hover:text-accent">
                        {project.number}
                      </span>
                    </div>

                    <div className="space-y-2 md:col-span-6 lg:col-span-5">
                      <p className="font-mono text-[9px] uppercase tracking-[0.16em] text-accent">
                        {project.category}
                      </p>
                      <h2 className="font-display text-2xl font-medium tracking-tight text-fg transition-transform duration-300 group-hover:translate-x-1 md:text-3xl">
                        {project.name}
                      </h2>
                      <p className="max-w-md text-sm leading-relaxed text-fg-muted">
                        {project.summary}
                      </p>
                    </div>

                    <div className="hidden flex-wrap gap-2 md:col-span-3 lg:flex">
                      {project.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-full border border-line px-2.5 py-1 font-mono text-[9px] uppercase tracking-[0.12em] text-fg-muted"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    <div className="flex items-center justify-between gap-4 md:col-span-5 md:justify-end lg:col-span-3">
                      <StatusPill
                        label={project.statusLabel}
                        tone={statusTone(project.status)}
                      />
                      <span
                        aria-hidden="true"
                        className="font-mono text-sm text-fg-muted transition-all duration-300 group-hover:translate-x-1 group-hover:text-accent"
                      >
                        →
                      </span>
                    </div>
                  </Link>
                </Reveal>
              </li>
            ))}
          </ol>

          <p className="max-w-2xl pt-6 font-mono text-[10px] uppercase leading-relaxed tracking-[0.14em] text-fg-muted">
            Additional work is withheld until publication permission or supporting
            evidence is confirmed. Unverified projects are not indexed.
          </p>
        </div>
      </section>
    </div>
  );
}
