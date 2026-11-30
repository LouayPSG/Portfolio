import { Reveal } from "@/components/motion/reveal";
import { Eyebrow } from "@/components/ui/eyebrow";
import { journey } from "@/content/home";
import { cn } from "@/lib/utils";

export function Journey() {
  return (
    <section id="journey" className="scroll-mt-16 border-b border-line py-20 md:py-28">
      <div className="container-page">
        <div className="grid gap-10 pb-14 lg:grid-cols-12">
          <Reveal className="lg:col-span-7">
            <div className="space-y-5">
              <Eyebrow>06 — Journey</Eyebrow>
              <h2 className="text-display max-w-xl text-fg">
                A record, not a highlight reel.
              </h2>
            </div>
          </Reveal>
          <Reveal delay={0.06} className="lg:col-span-4 lg:col-start-9 lg:self-end">
            <p className="text-sm leading-relaxed text-fg-muted">
              Verified education and experience only. Where a date is missing, it
              is shown as missing — never inferred from the timeline around it.
            </p>
          </Reveal>
        </div>

        <div className="grid gap-12 border-t border-line pt-10 lg:grid-cols-2 lg:gap-16">
          {journey.map((track, trackIndex) => (
            <Reveal key={track.id} delay={trackIndex * 0.08}>
              <div>
                <div className="flex items-center justify-between gap-4 pb-6">
                  <h3 className="font-mono text-[10px] uppercase tracking-[0.16em] text-accent">
                    Track / {track.label}
                  </h3>
                  <span className="font-mono text-[9px] uppercase tracking-[0.16em] text-fg-muted">
                    {track.entries.length} entries
                  </span>
                </div>

                <ol className="ml-1 border-l border-line">
                  {track.entries.map((entry) => (
                    <li key={`${entry.period}-${entry.title}`} className="relative pb-9 pl-7 last:pb-0">
                      <span
                        aria-hidden="true"
                        className={cn(
                          "absolute -left-[5px] top-1.5 size-2.5 rounded-full border",
                          entry.highlight
                            ? "border-accent bg-accent shadow-[0_0_0_4px_rgba(197,244,103,0.12)]"
                            : "border-line-strong bg-canvas",
                        )}
                      />
                      <div className="space-y-2">
                        <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                          <span
                            className={cn(
                              "font-mono text-[10px] uppercase tracking-[0.16em]",
                              entry.highlight ? "text-accent" : "text-fg-muted",
                            )}
                          >
                            {entry.period}
                          </span>
                          {entry.highlight ? (
                            <span className="rounded-full border border-accent/40 px-2 py-0.5 font-mono text-[8px] uppercase tracking-[0.14em] text-accent">
                              Verified internship
                            </span>
                          ) : null}
                        </div>
                        <h4 className="text-h3 text-fg">{entry.title}</h4>
                        <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-fg-muted">
                          {entry.organisation}
                        </p>
                        {entry.note ? (
                          <p className="max-w-sm pt-1 text-sm leading-relaxed text-fg-muted">
                            {entry.note}
                          </p>
                        ) : null}
                      </div>
                    </li>
                  ))}
                </ol>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
