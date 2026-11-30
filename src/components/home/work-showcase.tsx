import Link from "next/link";

import { Reveal } from "@/components/motion/reveal";
import { Eyebrow } from "@/components/ui/eyebrow";
import { ProjectRow } from "@/components/work/project-row";
import { publicProjects } from "@/content/projects";
import { projectRange } from "@/lib/utils";

export function WorkShowcase() {
  return (
    <section id="work" className="scroll-mt-16 border-b border-line py-20 md:py-28">
      <div className="container-page">
        <Reveal>
          <div className="grid gap-8 pb-6 lg:grid-cols-12 lg:items-end">
            <div className="space-y-5 lg:col-span-7">
              <Eyebrow>02 — Selected work / {projectRange(publicProjects.map((project) => project.number))}</Eyebrow>
              <h2 className="text-display max-w-2xl text-fg">
                Evidence over decoration.
              </h2>
            </div>
            <div className="space-y-5 lg:col-span-5 lg:pl-8">
              <p className="text-sm leading-relaxed text-fg-muted">
                Three public projects, each labelled with what exists today. Every
                visual below is an interpretation of the subject — not a product
                screenshot — and every case study separates delivered work from
                what is planned.
              </p>
              <Link
                href="/work"
                className="group inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.16em] text-fg transition-colors hover:text-accent"
              >
                Work index
                <span
                  aria-hidden="true"
                  className="transition-transform duration-300 group-hover:translate-x-1"
                >
                  →
                </span>
              </Link>
            </div>
          </div>
        </Reveal>

        <div>
          {publicProjects.map((project, index) => (
            <Reveal key={project.slug} delay={index * 0.04}>
              <ProjectRow project={project} index={index} />
            </Reveal>
          ))}
        </div>

        <p className="border-t border-line pt-5 font-mono text-[10px] uppercase leading-relaxed tracking-[0.14em] text-fg-muted">
          Additional work is withheld until publication permission or supporting
          evidence is confirmed. Nothing is shown as delivered before it is
          verified.
        </p>
      </div>
    </section>
  );
}
