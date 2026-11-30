import { Reveal } from "@/components/motion/reveal";
import { Eyebrow } from "@/components/ui/eyebrow";
import { approach } from "@/content/home";

export function Approach() {
  return (
    <section id="approach" className="scroll-mt-16 border-b border-line py-20 md:py-28">
      <div className="container-page">
        <div className="grid gap-10 pb-14 lg:grid-cols-12">
          <Reveal className="lg:col-span-6">
            <div className="space-y-5">
              <Eyebrow>03 — Approach</Eyebrow>
              <h2 className="text-display max-w-xl text-fg">
                A method, not a mood board.
              </h2>
            </div>
          </Reveal>
          <Reveal delay={0.06} className="lg:col-span-5 lg:col-start-8 lg:self-end">
            <div className="space-y-4">
              <p className="text-sm leading-relaxed text-fg-muted">
                The same four stages run through every project, whatever the
                dataset or the tool. Each one has to earn its place before the
                next begins.
              </p>
              <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-fg-muted">
                Figure 02 — from question to decision
              </p>
            </div>
          </Reveal>
        </div>

        <ol className="grid border-t border-line md:grid-cols-2 xl:grid-cols-4">
          {approach.map((stage, index) => (
            <li
              key={stage.id}
              className="group relative border-b border-line py-8 md:border-r md:px-6 md:first:pl-0 xl:last:border-r-0"
            >
              <span
                aria-hidden="true"
                className="absolute left-0 top-0 h-px w-10 bg-accent transition-all duration-500 ease-out group-hover:w-full xl:left-6"
              />
              <div className="flex items-center justify-between gap-4">
                <span className="text-outline font-display text-5xl leading-none">
                  {stage.number}
                </span>
                <span className="font-mono text-[9px] uppercase tracking-[0.16em] text-fg-muted">
                  Stage {index + 1} / 4
                </span>
              </div>
              <div className="mt-6 space-y-3">
                <h3 className="text-h3 text-fg">{stage.title}</h3>
                <p className="text-sm leading-relaxed text-fg-muted">
                  {stage.body}
                </p>
              </div>
            </li>
          ))}
        </ol>

        <p className="mt-6 font-mono text-[10px] uppercase tracking-[0.14em] text-fg-muted">
          A dashboard without a question is decoration.
        </p>
      </div>
    </section>
  );
}
