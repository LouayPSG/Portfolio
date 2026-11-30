import { Reveal } from "@/components/motion/reveal";
import { Eyebrow } from "@/components/ui/eyebrow";
import { expertise } from "@/content/home";

export function Expertise() {
  return (
    <section
      id="expertise"
      className="section-paper scroll-mt-16 border-b border-paper-fg/10 py-20 md:py-28"
    >
      <div className="container-page">
        <div className="grid gap-10 pb-14 lg:grid-cols-12">
          <Reveal className="lg:col-span-7">
            <div className="space-y-5">
              <Eyebrow>04 — Expertise</Eyebrow>
              <h2 className="text-display max-w-xl">Capability, not a score.</h2>
            </div>
          </Reveal>
          <Reveal delay={0.06} className="lg:col-span-4 lg:col-start-9 lg:self-end">
            <p className="text-sm leading-relaxed text-paper-fg">
              Grouped by what the work needs, not by percentages. Every tool here
              comes from coursework, the SECADENORD internship, or an academic
              project.
            </p>
          </Reveal>
        </div>

        <ul className="grid gap-10 border-t border-paper-fg/15 pt-10 sm:grid-cols-2 xl:grid-cols-4 xl:gap-0">
          {expertise.map((group, index) => (
            <li
              key={group.id}
              className="group xl:border-l xl:border-paper-fg/15 xl:px-6 xl:first:border-l-0 xl:first:pl-0 xl:last:pr-0"
            >
              <Reveal delay={index * 0.05}>
                <div className="space-y-5">
                  <div className="flex items-baseline justify-between gap-4">
                    <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-paper-fg/60">
                      0{index + 1}
                    </span>
                    <span
                      aria-hidden="true"
                      className="h-px flex-1 bg-paper-fg/15 transition-colors duration-300 group-hover:bg-paper-fg/35"
                    />
                  </div>

                  <div className="space-y-2">
                    <h3 className="font-display text-xl font-medium tracking-tight">
                      {group.label}
                    </h3>
                    <p className="text-sm leading-relaxed text-paper-fg/60">
                      {group.note}
                    </p>
                  </div>

                  <ul className="flex flex-wrap gap-2">
                    {group.tools.map((tool) => (
                      <li
                        key={tool}
                        className="cursor-default rounded-full border border-paper-fg/20 px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.12em] text-paper-fg transition-colors duration-200 hover:border-paper-fg hover:bg-paper-fg hover:text-paper focus-within:border-paper-fg"
                      >
                        {tool}
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            </li>
          ))}
        </ul>

        <p className="mt-12 max-w-2xl border-t border-paper-fg/15 pt-5 font-mono text-[10px] uppercase leading-relaxed tracking-[0.14em] text-paper-fg/60">
          No proficiency scores, progress rings, or invented certifications.
          Planned tools are listed only when they are actually used.
        </p>
      </div>
    </section>
  );
}
