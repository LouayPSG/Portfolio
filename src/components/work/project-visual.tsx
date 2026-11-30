import type { ProjectVisual as ProjectVisualKind } from "@/content/projects";
import { cn } from "@/lib/utils";

type ProjectVisualProps = {
  visual: ProjectVisualKind;
  className?: string;
  aspect?: "landscape" | "wide";
};

const captions: Record<Exclude<ProjectVisualKind, "none">, string> = {
  reservation: "Conceptual booking calendar, drawn from the project's subject.",
  agent: "Conceptual agent flow, drawn from the project's subject.",
  atlas: "Conceptual foundation layer, drawn from the project's subject.",
};

function ReservationVisual() {
  return (
    <div className="relative h-full w-full overflow-hidden bg-surface">
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[radial-gradient(circle_at_70%_10%,rgba(197,244,103,0.10),transparent_55%)]"
      />
      <div className="relative flex h-full flex-col gap-4 p-5 sm:p-7">
        <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.16em] text-fg-muted">
          <span>Reservation grid</span>
          <span className="text-accent-alt">REF / 001</span>
        </div>

        <div aria-hidden="true" className="grid flex-1 grid-cols-7 gap-1.5">
          {Array.from({ length: 42 }, (_, index) => {
            const confirmed = index === 16 || index === 17 || index === 23;
            const held = index === 9 || index === 24 || index === 30;
            const faint = index % 7 === 0;

            return (
              <div
                key={index}
                className={cn(
                  "min-h-5 rounded-[3px] border sm:min-h-7",
                  confirmed && "border-accent/70 bg-accent/80",
                  held && "border-accent-alt/60 bg-accent-alt/20",
                  !confirmed && !held && (faint ? "border-line" : "border-line/60"),
                )}
              />
            );
          })}
        </div>

        <div aria-hidden="true" className="space-y-1.5">
          <div className="h-1.5 w-3/5 rounded-full bg-accent/60" />
          <div className="h-1.5 w-4/5 rounded-full bg-accent-alt/40" />
          <div className="h-1.5 w-2/5 rounded-full bg-line-strong" />
        </div>

        <div className="flex flex-wrap gap-x-5 gap-y-2 border-t border-line pt-3 font-mono text-[9px] uppercase tracking-[0.14em] text-fg-muted">
          <span className="flex items-center gap-1.5">
            <span aria-hidden="true" className="size-1.5 rounded-full bg-accent" />
            Confirmed
          </span>
          <span className="flex items-center gap-1.5">
            <span aria-hidden="true" className="size-1.5 rounded-full bg-accent-alt" />
            Held
          </span>
          <span className="flex items-center gap-1.5">
            <span aria-hidden="true" className="size-1.5 rounded-sm border border-line-strong" />
            Available
          </span>
        </div>
      </div>
    </div>
  );
}

function AgentVisual() {
  return (
    <div className="relative h-full w-full overflow-hidden bg-[#0c0f16]">
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[radial-gradient(circle_at_50%_45%,rgba(100,139,255,0.16),transparent_60%)]"
      />
      <div className="relative flex h-full flex-col justify-between gap-4 p-5 sm:p-7">
        <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.16em] text-fg-muted">
          <span>Agent loop</span>
          <span className="text-accent-alt">PRIVATE</span>
        </div>

        <svg
          aria-hidden="true"
          viewBox="0 0 320 190"
          className="w-full"
          fill="none"
          role="presentation"
        >
          <path
            d="M52 42 C110 42 116 95 148 95"
            stroke="rgba(100,139,255,0.35)"
            strokeWidth="1"
            strokeDasharray="3 4"
          />
          <path
            d="M52 95 C100 95 116 95 148 95"
            stroke="rgba(197,244,103,0.35)"
            strokeWidth="1"
            strokeDasharray="3 4"
          />
          <path
            d="M52 148 C110 148 116 95 148 95"
            stroke="rgba(100,139,255,0.25)"
            strokeWidth="1"
            strokeDasharray="3 4"
          />
          <path
            d="M205 95 C240 95 248 62 276 62"
            stroke="rgba(197,244,103,0.4)"
            strokeWidth="1"
          />
          <path
            d="M205 95 C240 95 248 128 276 128"
            stroke="rgba(100,139,255,0.35)"
            strokeWidth="1"
          />

          {[42, 95, 148].map((y, index) => (
            <g key={y}>
              <rect
                x="22"
                y={y - 13}
                width="30"
                height="26"
                rx="4"
                stroke="rgba(245,245,245,0.18)"
              />
              <circle
                cx="37"
                cy={y}
                r="2.5"
                fill={index === 1 ? "rgb(197,244,103)" : "rgb(100,139,255)"}
              />
            </g>
          ))}

          <rect
            x="148"
            y="66"
            width="57"
            height="58"
            rx="10"
            stroke="rgba(197,244,103,0.55)"
            fill="rgba(197,244,103,0.06)"
          />
          <circle cx="176.5" cy="95" r="4" fill="rgb(197,244,103)" />
          <circle cx="176.5" cy="95" r="12" stroke="rgba(197,244,103,0.25)" />

          {[62, 128].map((y) => (
            <g key={y}>
              <rect
                x="276"
                y={y - 12}
                width="26"
                height="24"
                rx="4"
                stroke="rgba(245,245,245,0.18)"
              />
              <path
                d={`M282 ${y} h14`}
                stroke={y === 62 ? "rgba(197,244,103,0.7)" : "rgba(100,139,255,0.7)"}
                strokeWidth="1.5"
              />
            </g>
          ))}

          <text x="22" y="176" fill="rgba(146,146,155,0.8)" fontSize="7" letterSpacing="1.6">
            INPUT
          </text>
          <text x="160" y="176" fill="rgba(146,146,155,0.8)" fontSize="7" letterSpacing="1.6">
            AGENT
          </text>
          <text x="262" y="176" fill="rgba(146,146,155,0.8)" fontSize="7" letterSpacing="1.6">
            OUTPUT
          </text>
        </svg>

        <div className="flex items-end justify-between gap-4 border-t border-line pt-3 font-mono text-[9px] uppercase tracking-[0.14em] text-fg-muted">
          <span>No public demo</span>
          <span className="text-right">No code / data exposed</span>
        </div>
      </div>
    </div>
  );
}

function AtlasVisual() {
  const layers = [
    { label: "Source data", state: "partial", tone: "text-paper-fg" },
    { label: "Modelled layer", state: "pending", tone: "text-paper-fg/60" },
    { label: "Dashboards", state: "not built", tone: "text-paper-fg/60" },
  ];

  return (
    <div className="relative h-full w-full overflow-hidden bg-paper text-paper-fg">
      <div className="relative flex h-full flex-col gap-5 p-5 sm:p-7">
        <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.16em]">
          <span className="text-paper-fg/60">Foundation layer</span>
          <span className="text-paper-fg/60">ATLAS / 003</span>
        </div>

        <div aria-hidden="true" className="grid flex-1 grid-cols-12 items-end gap-1">
          {Array.from({ length: 60 }, (_, index) => {
            const row = Math.floor(index / 12);
            const height = 12 + ((index * 13) % 46);
            const filled = row >= 3;

            return (
              <div
                key={index}
                style={{ height: `${filled ? height : 6}px` }}
                className={cn(
                  "rounded-t-[2px]",
                  filled ? "bg-paper-fg/80" : "bg-paper-fg/15",
                  index % 17 === 0 && filled && "bg-[#3f6b00]",
                )}
              />
            );
          })}
        </div>

        <ul className="space-y-2 border-t border-paper-fg/15 pt-4">
          {layers.map((layer) => (
            <li
              key={layer.label}
              className="flex items-center justify-between gap-4 font-mono text-[9px] uppercase tracking-[0.14em]"
            >
              <span className={layer.tone}>{layer.label}</span>
              <span
                className={cn(
                  "flex items-center gap-1.5",
                  layer.state === "partial" ? "text-paper-fg" : "text-paper-fg/60",
                )}
              >
                <span
                  aria-hidden="true"
                  className={cn(
                    "size-1.5 rounded-full",
                    layer.state === "partial" ? "bg-[#3f6b00]" : "bg-paper-fg/25",
                  )}
                />
                {layer.state}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export function ProjectVisual({
  visual,
  className,
  aspect = "landscape",
}: ProjectVisualProps) {
  if (visual === "none") return null;

  return (
    <figure className={cn("flex h-full flex-col gap-3", className)}>
      <div
        className={cn(
          "relative overflow-hidden rounded-md border border-line",
          aspect === "wide" ? "aspect-[16/10]" : "aspect-[4/3]",
        )}
      >
        <div aria-hidden="true" className="absolute inset-0">
          {visual === "reservation" ? <ReservationVisual /> : null}
          {visual === "agent" ? <AgentVisual /> : null}
          {visual === "atlas" ? <AtlasVisual /> : null}
        </div>
      </div>
      <figcaption className="font-mono text-[10px] uppercase leading-relaxed tracking-[0.14em] text-fg-muted">
        <span className="text-accent">Visual interpretation</span> — {captions[visual]} Not a
        screenshot of the product.
      </figcaption>
    </figure>
  );
}
