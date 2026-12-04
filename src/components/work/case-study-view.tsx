import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { Eyebrow } from "@/components/ui/eyebrow";
import { StatusPill } from "@/components/ui/status-pill";
import { CaseContents } from "@/components/work/case-contents";
import { CaseSections } from "@/components/work/case-sections";
import { CaseState } from "@/components/work/case-state";
import { ProjectVisual } from "@/components/work/project-visual";
import {
  getPublicProject,
  publicProjects,
  statusTone,
  type ProjectVisual as ProjectVisualKind,
} from "@/content/projects";
import { cn } from "@/lib/utils";
import { caseStudyJsonLd, jsonLdScript } from "@/lib/structured-data";

const caseProjects = publicProjects.filter((project) => project.caseStudy);

const accents: Record<ProjectVisualKind, { glow: string; text: string }> = {
  reservation: {
    glow: "bg-[radial-gradient(ellipse_at_75%_15%,rgba(197,244,103,0.10),transparent_55%)]",
    text: "text-accent",
  },
  agent: {
    glow: "bg-[radial-gradient(ellipse_at_75%_15%,rgba(100,139,255,0.16),transparent_55%)]",
    text: "text-accent-alt",
  },
  atlas: {
    glow: "bg-[radial-gradient(ellipse_at_75%_15%,rgba(242,240,233,0.08),transparent_55%)]",
    text: "text-accent",
  },
  none: {
    glow: "bg-[radial-gradient(ellipse_at_75%_15%,rgba(197,244,103,0.08),transparent_55%)]",
    text: "text-accent",
  },
};

export function caseStudyMetadata(slug: string): Metadata {
  const project = getPublicProject(slug);

  if (!project?.caseStudy) {
    return { title: "Case study not found" };
  }

  return {
    title: `${project.name} — Case study`,
    description: project.caseStudy.lead,
    alternates: { canonical: `/work/${project.slug}` },
    openGraph: {
      type: "article",
      title: `${project.name} — Case study`,
      description: project.caseStudy.lead,
      url: `/work/${project.slug}`,
      images: project.caseStudy.image
        ? [{ url: project.caseStudy.image, alt: `${project.name} — case study image` }]
        : undefined,
    },
    twitter: {
      card: "summary_large_image",
      title: `${project.name} — Case study`,
      description: project.caseStudy.lead,
      images: project.caseStudy.image ? [project.caseStudy.image] : undefined,
    },
  };
}

export function CaseStudyView({ slug }: { slug: string }) {
  const project = getPublicProject(slug);

  if (!project?.caseStudy) {
    notFound();
  }

  const { caseStudy } = project;
  const accent = accents[project.visual];
  const documentedCount = caseStudy.sections.filter(
    (section) => section.state === "documented",
  ).length;

  const currentIndex = caseProjects.findIndex((entry) => entry.slug === project.slug);
  const nextProject = caseProjects[(currentIndex + 1) % caseProjects.length];

  const jsonLd = caseStudyJsonLd(project.slug);

  return (
    <article>
      {jsonLd ? (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: jsonLdScript(jsonLd) }}
        />
      ) : null}
      <header className="relative overflow-hidden border-b border-line">
        <div aria-hidden="true" className={`absolute inset-0 -z-10 ${accent.glow}`} />

        <div className="container-page py-10 md:py-14">
          <nav aria-label="Breadcrumb">
            <ol className="flex flex-wrap items-center gap-2 font-mono text-[10px] uppercase tracking-[0.16em] text-fg-muted">
              <li>
                <Link href="/work" className="transition-colors hover:text-fg">
                  Work index
                </Link>
              </li>
              <li aria-hidden="true" className="text-line-strong">
                /
              </li>
              <li aria-current="page" className={accent.text}>
                {project.number}
              </li>
            </ol>
          </nav>

          <div className="mt-8 grid gap-10 lg:grid-cols-12 lg:items-center lg:gap-12">
            <div className="space-y-5 lg:col-span-6">
              <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
                <Eyebrow className={accent.text}>{project.category}</Eyebrow>
                <StatusPill
                  label={project.statusLabel}
                  tone={statusTone(project.status)}
                />
              </div>
              <h1 className="text-[clamp(2.5rem,6vw,4.5rem)] font-medium leading-[0.98] tracking-[-0.03em] text-fg">
                {project.name}
              </h1>
              <p className="max-w-xl text-base leading-relaxed text-fg-muted md:text-lg">
                {caseStudy.lead}
              </p>
              <ul className="flex flex-wrap gap-2">
                {project.tags.map((tag) => (
                  <li
                    key={tag}
                    className="rounded-full border border-line px-3 py-1 font-mono text-[9px] uppercase tracking-[0.14em] text-fg-muted"
                  >
                    {tag}
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-6">
              <ProjectVisual visual={project.visual} aspect="wide" />
            </div>
          </div>
        </div>
      </header>

      <div className="container-page">
        <dl className="mt-10 grid gap-px overflow-hidden rounded-md border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
          {project.record.map((entry, index) => {
            const oddOnLarge = project.record.length % 3 === 1;

            return (
              <div
                key={entry.label}
                className={cn(
                  "space-y-2 bg-canvas p-4",
                  oddOnLarge &&
                    index === project.record.length - 1 &&
                    "sm:col-span-2 lg:col-span-3",
                )}
              >
                <dt className="font-mono text-[9px] uppercase tracking-[0.16em] text-fg-muted">
                  {entry.label}
                </dt>
                <dd className="font-mono text-[11px] uppercase leading-relaxed tracking-[0.1em] text-fg">
                  {entry.value}
                </dd>
              </div>
            );
          })}
        </dl>

        <p className="mt-4 border-l border-line-strong pl-4 text-xs leading-relaxed text-fg-muted lg:hidden">
          {project.disclosure}
        </p>

        <div className="grid gap-12 py-14 lg:grid-cols-12 lg:gap-8 lg:py-20">
          <aside className="hidden lg:col-span-3 lg:block">
            <div className="space-y-6 lg:sticky lg:top-24">
              <div>
                <p className="eyebrow mb-4">Contents</p>
                <CaseContents sections={caseStudy.sections} />
              </div>

              <div className="border-t border-line pt-5">
                <p className="font-mono text-[9px] uppercase leading-relaxed tracking-[0.16em] text-fg-muted">
                  {documentedCount} of {caseStudy.sections.length} sections documented
                </p>
                <div className="mt-2.5 flex gap-1" aria-hidden="true">
                  {caseStudy.sections.map((section) => (
                    <span
                      key={section.id}
                      className={cn(
                        "h-1 flex-1 rounded-full",
                        section.state === "documented"
                          ? "bg-accent"
                          : section.state === "pending"
                            ? "bg-accent-alt/60"
                            : "bg-line-strong",
                      )}
                    />
                  ))}
                </div>
                <div className="mt-3 flex flex-wrap gap-2">
                  <CaseState state="documented" />
                  <CaseState state="pending" />
                  <CaseState state="unavailable" />
                </div>
              </div>

              <p className="border-t border-line pt-5 text-xs leading-relaxed text-fg-muted">
                {project.disclosure}
              </p>
            </div>
          </aside>

          <div className="lg:col-span-8 lg:col-start-5">
            <details className="group mb-8 rounded-md border border-line bg-surface/40 lg:hidden">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-4 py-3 font-mono text-[10px] uppercase tracking-[0.16em] text-fg-muted transition-colors hover:text-fg [&::-webkit-details-marker]:hidden">
                <span>
                  On this page
                  <span className="ml-2 text-fg-muted">
                    {documentedCount}/{caseStudy.sections.length} documented
                  </span>
                </span>
                <span
                  aria-hidden="true"
                  className="text-accent transition-transform duration-200 group-open:rotate-45"
                >
                  +
                </span>
              </summary>
              <div className="border-t border-line px-4 py-4">
                <CaseContents sections={caseStudy.sections} />
              </div>
            </details>

            <CaseSections sections={caseStudy.sections} variant={project.visual} />
          </div>
        </div>
      </div>

      <nav
        aria-label="Case study navigation"
        className="relative overflow-hidden border-t border-line"
      >
        {nextProject ? (
          <div
            aria-hidden="true"
            className={`absolute inset-0 -z-10 ${accents[nextProject.visual].glow}`}
          />
        ) : null}

        <div className="container-page grid gap-8 py-12 md:grid-cols-[1fr_auto] md:items-center md:py-16">
          <div>
            <p className="eyebrow">Next case study</p>
            {nextProject ? (
              <Link
                href={`/work/${nextProject.slug}`}
                className="group mt-4 flex flex-wrap items-center gap-x-5 gap-y-3"
              >
                <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-fg-muted">
                  {nextProject.number}
                </span>
                <span className="font-display text-[clamp(1.75rem,4vw,3rem)] font-medium leading-none tracking-tight text-fg transition-colors group-hover:text-accent">
                  {nextProject.name}
                </span>
                <span
                  aria-hidden="true"
                  className="inline-flex size-11 shrink-0 items-center justify-center rounded-full border border-line-strong font-mono text-base text-fg transition-all duration-300 group-hover:border-accent group-hover:bg-accent group-hover:text-paper-fg"
                >
                  →
                </span>
              </Link>
            ) : null}
          </div>

          <Link
            href="/work"
            className="group inline-flex w-fit items-center gap-2 rounded-full border border-line-strong px-5 py-3 font-mono text-[10px] uppercase tracking-[0.14em] text-fg transition-colors hover:border-accent hover:text-accent"
          >
            <span
              aria-hidden="true"
              className="transition-transform duration-300 group-hover:-translate-x-1"
            >
              ←
            </span>
            All work
          </Link>
        </div>
      </nav>
    </article>
  );
}
