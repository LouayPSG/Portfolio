import { CaseState } from "@/components/work/case-state";
import type { CaseSection, ProjectVisual } from "@/content/projects";
import { cn } from "@/lib/utils";

function SectionBody({ section }: { section: CaseSection }) {
  if (section.body && section.body.length > 0) {
    return (
      <div className="space-y-3">
        {section.body.map((paragraph) => (
          <p key={paragraph} className="max-w-2xl text-sm leading-relaxed text-fg-muted">
            {paragraph}
          </p>
        ))}
      </div>
    );
  }

  return (
    <div
      className={cn(
        "max-w-2xl border-l py-0.5 pl-4",
        section.state === "unavailable"
          ? "border-line-strong"
          : "border-dashed border-line-strong",
      )}
    >
      <p className="text-sm leading-relaxed text-fg-muted">
        {section.note ?? "This part of the record is not available yet."}
      </p>
    </div>
  );
}

function EditorialSections({ sections }: { sections: readonly CaseSection[] }) {
  return (
    <ol>
      {sections.map((section) => (
        <li
          key={section.id}
          id={section.id}
          className="scroll-mt-24 border-t border-line py-10 first:border-t-0 first:pt-0 md:grid md:grid-cols-[4rem_minmax(0,1fr)] md:gap-8"
        >
          <span className="text-outline mb-4 block font-display text-3xl leading-none md:mb-0">
            {section.label}
          </span>
          <div className="space-y-4">
            <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
              <h2 className="text-h3 text-fg">{section.title}</h2>
              <CaseState state={section.state} />
            </div>
            <SectionBody section={section} />
          </div>
        </li>
      ))}
    </ol>
  );
}

function DossierSections({ sections }: { sections: readonly CaseSection[] }) {
  return (
    <ol className="grid gap-4 sm:grid-cols-2">
      {sections.map((section) => (
        <li
          key={section.id}
          id={section.id}
          className="scroll-mt-24 flex flex-col gap-4 rounded-md border border-line bg-surface/50 p-5"
        >
          <div className="flex items-start justify-between gap-3">
            <span className="font-mono text-[9px] uppercase tracking-[0.16em] text-fg-muted">
              {section.label}
            </span>
            <CaseState state={section.state} />
          </div>
          <h2 className="text-h3 text-fg">{section.title}</h2>
          <SectionBody section={section} />
        </li>
      ))}
    </ol>
  );
}

function LedgerSections({ sections }: { sections: readonly CaseSection[] }) {
  return (
    <ol className="border-t border-line">
      {sections.map((section) => (
        <li
          key={section.id}
          id={section.id}
          className="scroll-mt-24 grid gap-3 border-b border-line py-7 md:grid-cols-[2.5rem_minmax(0,1fr)_12rem] md:items-start md:gap-6"
        >
          <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-fg-muted">
            {section.label}
          </span>
          <div className="space-y-3">
            <h2 className="text-h3 text-fg">{section.title}</h2>
            <SectionBody section={section} />
          </div>
          <div className="md:flex md:justify-end">
            <CaseState state={section.state} />
          </div>
        </li>
      ))}
    </ol>
  );
}

export function CaseSections({
  sections,
  variant,
}: {
  sections: readonly CaseSection[];
  variant: ProjectVisual;
}) {
  if (variant === "agent") return <DossierSections sections={sections} />;
  if (variant === "atlas") return <LedgerSections sections={sections} />;
  return <EditorialSections sections={sections} />;
}
