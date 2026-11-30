import Image from "next/image";
import { Reveal } from "@/components/motion/reveal";
import { Eyebrow } from "@/components/ui/eyebrow";
import { about } from "@/content/home";
import portrait from "@/assets/portrait/louay-ben-ali.jpg";

export function About() {
  return (
    <section id="about" className="scroll-mt-16 border-b border-line py-20 md:py-28">
      <div className="container-page grid gap-12 lg:grid-cols-12 lg:gap-16">
        <Reveal className="lg:col-span-5">
          <figure>
            <div className="relative aspect-[4/5] overflow-hidden rounded-md border border-line bg-surface">
              <Image
                src={portrait}
                alt="Portrait of Louay Ben Ali"
                fill
                sizes="(min-width: 1024px) 40vw, 100vw"
                placeholder="blur"
                className="object-cover"
              />
              <div
                aria-hidden="true"
                className="absolute inset-x-0 top-0 h-28 bg-[linear-gradient(to_bottom,rgba(10,10,10,0.6),transparent)]"
              />
              <div
                aria-hidden="true"
                className="absolute inset-x-0 bottom-0 h-32 bg-[linear-gradient(to_top,rgba(10,10,10,0.75),transparent)]"
              />

              <div
                aria-hidden="true"
                className="absolute inset-0 flex flex-col justify-between p-6 font-mono text-[9px] uppercase tracking-[0.16em]"
              >
                <div className="flex items-center justify-between text-white/80">
                  <span>Subject / LB</span>
                  <span className="text-accent-alt">Fig. 04</span>
                </div>

                <div className="flex items-end justify-between gap-4 border-t border-white/20 pt-4 text-white/75">
                  <span>Business intelligence</span>
                  <span className="text-white/55">FSEGN / ISIC</span>
                </div>
              </div>
            </div>
            <figcaption className="mt-3 font-mono text-[10px] uppercase leading-relaxed tracking-[0.14em] text-fg-muted">
              Portrait — Louay Ben Ali.
            </figcaption>
          </figure>
        </Reveal>

        <div className="space-y-8 lg:col-span-6 lg:col-start-7">
          <Reveal>
            <div className="space-y-5">
              <Eyebrow>05 — About</Eyebrow>
              <h2 className="text-display max-w-lg text-fg">
                The person behind the data.
              </h2>
            </div>
          </Reveal>

          <Reveal delay={0.05}>
            <div className="space-y-5">
              <p className="text-lg leading-relaxed text-fg">{about.intro}</p>
              {about.paragraphs.map((paragraph) => (
                <p key={paragraph} className="text-sm leading-relaxed text-fg-muted">
                  {paragraph}
                </p>
              ))}
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <dl className="grid gap-px overflow-hidden rounded-md border border-line bg-line sm:grid-cols-2">
              {about.facts.map((fact) => (
                <div key={fact.label} className="space-y-2 bg-canvas p-4">
                  <dt className="font-mono text-[9px] uppercase tracking-[0.16em] text-fg-muted">
                    {fact.label}
                  </dt>
                  <dd className="font-mono text-[11px] uppercase tracking-[0.1em] text-fg">
                    {fact.value}
                  </dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
