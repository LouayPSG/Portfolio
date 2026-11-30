import { ArrowDown, ArrowUpRight } from "lucide-react";

import { BrandMark } from "@/components/brand/brand-mark";
import { SignalField } from "@/components/signal-field/signal-field";
import { site } from "@/content/site";

const index = [
  { value: "01", label: "Business question" },
  { value: "02", label: "Data model" },
  { value: "03", label: "Dashboard or tool" },
];

export function Hero() {
  return (
    <section id="top" className="relative isolate overflow-hidden border-b border-line">
      <SignalField className="absolute inset-0 -z-20 h-full w-full" />
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_65%_35%,transparent_0%,rgba(9,10,12,0.5)_48%,rgba(9,10,12,0.96)_100%)]"
      />

      <div
        aria-hidden="true"
        className="absolute inset-y-0 right-6 hidden items-center xl:flex"
      >
        <span className="font-mono text-[10px] uppercase tracking-[0.32em] text-fg-muted [writing-mode:vertical-rl]">
          Signal field — connected data / 001
        </span>
      </div>

      <div className="container-page flex min-h-[calc(100svh-4rem)] flex-col justify-between gap-14 pb-8 pt-14 md:pt-20 lg:gap-20">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-8">
          <div className="space-y-8 lg:col-span-8">
            <div className="hero-fade flex flex-wrap items-center gap-x-4 gap-y-2">
              <span className="flex items-center gap-2.5">
                <BrandMark className="size-3.5" />
                <span className="eyebrow">Business Intelligence / Data Analytics</span>
              </span>
              <span
                aria-hidden="true"
                className="hidden h-px w-16 bg-line-strong sm:block"
              />
              <span className="hidden whitespace-nowrap font-mono text-[10px] uppercase tracking-[0.16em] text-fg-muted sm:inline">
                {site.name}
              </span>
            </div>

            <h1 className="text-hero uppercase text-fg">
              <span className="block overflow-hidden pb-[0.06em]">
                <span className="hero-line">Data</span>
              </span>{" "}
              <span className="block overflow-hidden pb-[0.06em] sm:pl-[8%]">
                <span className="hero-line hero-line-delay-1">Beyond</span>
              </span>{" "}
              <span className="block overflow-hidden pb-[0.06em]">
                <span className="hero-line hero-line-delay-2">
                  Numbers<span className="text-accent">.</span>
                </span>
              </span>
            </h1>
          </div>

          <div className="hero-fade hero-fade-delay flex flex-col justify-end gap-7 lg:col-span-4">
            <p className="max-w-sm border-l border-accent/40 pl-4 text-base leading-relaxed text-fg-muted md:text-lg">
              {site.promise}
            </p>

            <div className="flex flex-wrap items-center gap-3">
              <a
                href="#work"
                className="group inline-flex items-center justify-center gap-2 rounded-full bg-accent px-5 py-3 font-mono text-[11px] uppercase tracking-[0.14em] text-paper-fg transition-colors hover:bg-[#d6ff86]"
              >
                Selected work
                <ArrowDown
                  aria-hidden="true"
                  size={14}
                  className="transition-transform duration-300 group-hover:translate-y-0.5"
                />
              </a>
              <a
                href="#contact"
                className="group inline-flex items-center justify-center gap-2 rounded-full border border-line-strong px-5 py-3 font-mono text-[11px] uppercase tracking-[0.14em] text-fg transition-colors hover:border-accent hover:text-accent"
              >
                Get in touch
                <ArrowUpRight
                  aria-hidden="true"
                  size={14}
                  className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                />
              </a>
            </div>

            <p className="font-mono text-[10px] uppercase leading-relaxed tracking-[0.14em] text-fg-muted">
              Portfolio in development — every status on this site is real.
            </p>
          </div>
        </div>

        <div className="grid gap-5 border-t border-line pt-5 sm:grid-cols-[1fr_auto] sm:items-end">
          <ol className="grid gap-3 sm:grid-cols-3">
            {index.map((item) => (
              <li
                key={item.value}
                className="flex items-baseline gap-3 font-mono text-[10px] uppercase tracking-[0.14em] text-fg-muted"
              >
                <span className="text-accent">{item.value}</span>
                <span aria-hidden="true" className="text-line-strong">
                  /
                </span>
                <span>{item.label}</span>
              </li>
            ))}
          </ol>

          <a
            href="#work"
            aria-label="Scroll to selected work"
            className="flex items-center gap-3 font-mono text-[10px] uppercase tracking-[0.16em] text-fg-muted transition-colors hover:text-fg"
          >
            <span className="relative inline-flex h-10 w-6 items-start justify-center rounded-full border border-line-strong p-1.5">
              <span className="pulse-soft block size-1 rounded-full bg-accent" />
            </span>
            Scroll
          </a>
        </div>
      </div>
    </section>
  );
}
