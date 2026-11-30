import Link from "next/link";

import { StatusPill } from "@/components/ui/status-pill";
import { ProjectVisual } from "@/components/work/project-visual";
import { statusTone, type Project } from "@/content/projects";
import { cn } from "@/lib/utils";

type ProjectRowProps = {
  project: Project;
  index: number;
};

const layout = {
  reservation: {
    text: "lg:col-span-5",
    visual: "lg:col-span-7",
    reverse: false,
    offset: "",
  },
  agent: {
    text: "lg:col-span-5",
    visual: "lg:col-span-7",
    reverse: true,
    offset: "md:mt-8 lg:mt-16",
  },
  atlas: {
    text: "lg:col-span-4",
    visual: "lg:col-span-8",
    reverse: false,
    offset: "md:mt-4 lg:mt-8",
  },
  none: {
    text: "lg:col-span-5",
    visual: "lg:col-span-7",
    reverse: false,
    offset: "",
  },
} as const;

export function ProjectRow({ project, index }: ProjectRowProps) {
  const variant = layout[project.visual];
  const reverse = variant.reverse;

  return (
    <article
      className={cn(
        "group relative grid gap-8 border-t border-line py-12 md:grid-cols-2 md:items-center md:gap-10 md:py-16 lg:grid-cols-12 lg:gap-12",
        variant.offset,
      )}
    >
      <div
        className={cn(
          "flex flex-col gap-5",
          variant.text,
          reverse ? "md:order-2 lg:order-2" : "md:order-1 lg:order-1",
        )}
      >
        <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
          <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-fg-muted">
            Project {project.number}
          </span>
          <span aria-hidden="true" className="h-px w-8 bg-line-strong" />
          <StatusPill
            label={project.statusLabel}
            tone={statusTone(project.status)}
          />
        </div>

        <div className="space-y-4">
          <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-accent">
            {project.category}
          </p>
          <h3 className="text-display text-fg">
            <Link
              href={`/work/${project.slug}`}
              aria-label={`Open case study: ${project.name}`}
              className="after:absolute after:inset-0 after:content-['']"
            >
              {project.name}
            </Link>
          </h3>
          <p className="max-w-md text-sm leading-relaxed text-fg-muted md:text-base">
            {project.summary}
          </p>
        </div>

        <ul className="flex flex-wrap gap-2">
          {project.tags.map((tag) => (
            <li
              key={tag}
              className="rounded-full border border-line px-3 py-1 font-mono text-[9px] uppercase tracking-[0.14em] text-fg-muted transition-colors group-hover:border-line-strong"
            >
              {tag}
            </li>
          ))}
        </ul>

        <p className="max-w-md border-t border-line pt-4 text-xs leading-relaxed text-fg-muted">
          {project.disclosure}
        </p>

        <span className="inline-flex w-fit items-center gap-2 font-mono text-[10px] uppercase tracking-[0.16em] text-fg transition-colors group-hover:text-accent">
          Open case study
          <span
            aria-hidden="true"
            className="transition-transform duration-300 group-hover:translate-x-1"
          >
            →
          </span>
        </span>
      </div>

      <div
        className={cn(
          variant.visual,
          reverse ? "md:order-1 lg:order-1" : "md:order-2 lg:order-2",
          index % 2 === 0 ? "lg:pr-2" : "lg:pl-2",
        )}
      >
        <div className="transition-transform duration-500 ease-out group-hover:-translate-y-1">
          <ProjectVisual visual={project.visual} />
        </div>
      </div>
    </article>
  );
}
