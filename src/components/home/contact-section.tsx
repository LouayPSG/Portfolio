import { ArrowUpRight } from "lucide-react";

import { ContactForm } from "@/components/contact/contact-form";
import { CopyEmail } from "@/components/contact/copy-email";
import { Reveal } from "@/components/motion/reveal";
import { Eyebrow } from "@/components/ui/eyebrow";
import { site } from "@/content/site";

export function ContactSection() {
  return (
    <section id="contact" className="relative scroll-mt-16 overflow-hidden py-20 md:py-32">
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_15%_30%,rgba(197,244,103,0.07),transparent_55%)]"
      />
      <span
        aria-hidden="true"
        className="text-outline pointer-events-none absolute -bottom-10 left-0 -z-10 hidden select-none font-display text-[22vw] font-medium leading-none tracking-tighter opacity-45 md:block"
      >
        Contact
      </span>

      <div className="container-page">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="space-y-8 lg:col-span-6">
            <Reveal>
              <div className="space-y-5">
                <Eyebrow>07 — Contact</Eyebrow>
                <h2 className="text-display max-w-lg text-fg">
                  Have a question worth exploring?
                </h2>
              </div>
            </Reveal>

            <Reveal delay={0.05}>
              <p className="max-w-md text-sm leading-relaxed text-fg-muted md:text-base">
                Describe the decision you need to support — a data model, a
                dashboard, or a practical internal tool. Direct email always
                works.
              </p>
            </Reveal>

            <Reveal delay={0.1}>
              <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
                <a
                  href={`mailto:${site.email}`}
                  className="group inline-flex items-baseline gap-3 border-b border-line-strong pb-2 font-mono text-sm text-fg transition-colors hover:border-accent hover:text-accent"
                >
                  {site.email}
                  <ArrowUpRight
                    aria-hidden="true"
                    size={15}
                    className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  />
                </a>
                <CopyEmail email={site.email} />
              </div>
            </Reveal>

            <Reveal delay={0.12}>
              <div className="flex flex-wrap gap-3">
                <a
                  href={site.cv.en}
                  download
                  className="inline-flex items-center gap-2 rounded-full bg-accent px-5 py-2.5 font-mono text-[11px] uppercase tracking-[0.14em] text-paper-fg transition-colors hover:bg-[#d6ff86]"
                >
                  Download CV
                  <ArrowUpRight aria-hidden="true" size={14} />
                </a>
                <a
                  href={site.cv.fr}
                  download
                  lang="fr"
                  className="inline-flex items-center gap-2 rounded-full border border-line-strong px-5 py-2.5 font-mono text-[11px] uppercase tracking-[0.14em] text-fg transition-colors hover:border-accent hover:text-accent"
                >
                  CV français
                </a>
                <a
                  href={site.linkedin}
                  target="_blank"
                  rel="me noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-line-strong px-5 py-2.5 font-mono text-[11px] uppercase tracking-[0.14em] text-fg transition-colors hover:border-accent hover:text-accent"
                >
                  LinkedIn
                  <ArrowUpRight aria-hidden="true" size={14} />
                </a>
              </div>
            </Reveal>

            <Reveal delay={0.15}>
              <dl className="grid max-w-md grid-cols-2 gap-px overflow-hidden rounded-md border border-line bg-line">
                <div className="space-y-1 bg-canvas p-4">
                  <dt className="font-mono text-[9px] uppercase tracking-[0.16em] text-fg-muted">
                    Response
                  </dt>
                  <dd className="font-mono text-[10px] uppercase tracking-[0.12em] text-fg">
                    Direct email
                  </dd>
                </div>
                <div className="space-y-1 bg-canvas p-4">
                  <dt className="font-mono text-[9px] uppercase tracking-[0.16em] text-fg-muted">
                    Format
                  </dt>
                  <dd className="font-mono text-[10px] uppercase tracking-[0.12em] text-fg">
                    Form or email
                  </dd>
                </div>
              </dl>
            </Reveal>
          </div>

          <Reveal delay={0.1} className="lg:col-span-5 lg:col-start-8">
            <ContactForm />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
