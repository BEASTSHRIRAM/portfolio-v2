import { cn } from "@/lib/utils";

type ProjectArtworkProps = {
  id: string;
  title: string;
  className?: string;
};

const PALETTES: Record<string, { from: string; to: string; accent: string; label: string }> = {
  nexus: { from: "#0f172a", to: "#1e3a8a", accent: "#38bdf8", label: "MICROSERVICES · AWS" },
  ayumitra: { from: "#064e3b", to: "#0f766e", accent: "#34d399", label: "MULTI-AGENT RAG · RAGAS" },
  vidyut: { from: "#1e1b4b", to: "#4338ca", accent: "#fbbf24", label: "VAPI VOICE AI · GRID" },
  expedite: { from: "#172554", to: "#0369a1", accent: "#fb923c", label: "LANGGRAPH OUTREACH" },
  kaisen: { from: "#18181b", to: "#7f1d1d", accent: "#f87171", label: "DEEP Q-LEARNING SOC" },
  "voice-agent": { from: "#090d16", to: "#312e81", accent: "#22d3ee", label: "LIVEKIT WEBRTC VOICE" },
  eliyonix: { from: "#14532d", to: "#065f46", accent: "#facc15", label: "SOLAR IOT · BEDROCK" },
  tice: { from: "#1f091d", to: "#581c87", accent: "#f472b6", label: "3D THREAT GLOBE · OSINT" },
  glaze: { from: "#1e293b", to: "#0f766e", accent: "#2dd4bf", label: "QDRANT SEMANTIC DRIVE" },
  readyindia: { from: "#7c2d12", to: "#991b1b", accent: "#fde047", label: "MULTILINGUAL CRISIS PWA" },
  issuepilot: { from: "#1e293b", to: "#334155", accent: "#60a5fa", label: "AI TICKET TRIAGE" },
  briefify: { from: "#0c4a6e", to: "#155e75", accent: "#fb923c", label: "SPRING OCR · GROQ" },
  wanderpal: { from: "#134e4a", to: "#1d4ed8", accent: "#a7f3d0", label: "AGENTIC TRAVEL GRAPH" },
  rakshak: { from: "#27272a", to: "#9f1239", accent: "#fda4af", label: "ADAPTIVE AI SHIELD" },
  beastxfitness: { from: "#111827", to: "#9a3412", accent: "#fb923c", label: "SPRING BOOT · WELLNESS" },
  workoutapp: { from: "#0f172a", to: "#4c1d95", accent: "#c4b5fd", label: "ASTRA DB · RAG COACH" },
};

function DomainVector({ id, accent }: { id: string; accent: string }) {
  switch (id) {
    case "nexus":
      return (
        <g stroke={accent} strokeWidth="1.6" fill="none">
          <rect x="44" y="34" width="52" height="28" rx="6" fill={accent} fillOpacity="0.16" />
          <rect x="134" y="24" width="52" height="28" rx="6" fill={accent} fillOpacity="0.16" />
          <rect x="224" y="34" width="52" height="28" rx="6" fill={accent} fillOpacity="0.16" />
          <rect x="128" y="96" width="64" height="30" rx="6" fill={accent} fillOpacity="0.24" />
          <path d="M96 48h38M186 38l38 10M70 62l75 34M160 52v44M250 62l-75 34" strokeDasharray="4 3" />
          <circle cx="160" cy="111" r="4" fill={accent} />
        </g>
      );
    case "ayumitra":
      return (
        <g stroke={accent} strokeWidth="1.8" fill="none">
          <circle cx="96" cy="78" r="28" fill={accent} fillOpacity="0.14" />
          <path d="M96 64v28M82 78h28" strokeWidth="3.5" strokeLinecap="round" />
          <rect x="166" y="42" width="108" height="24" rx="5" fill={accent} fillOpacity="0.14" />
          <rect x="166" y="80" width="108" height="24" rx="5" fill={accent} fillOpacity="0.2" />
          <path d="M124 72l42-18M124 84l42 8" strokeDasharray="3 3" />
          <circle cx="182" cy="54" r="3" fill={accent} />
          <circle cx="182" cy="92" r="3" fill={accent} />
        </g>
      );
    case "vidyut":
      return (
        <g stroke={accent} strokeWidth="1.8" fill="none">
          <path d="M84 36l-16 38h22l-10 38 30-46H88l16-30Z" fill={accent} fillOpacity="0.25" />
          {[0, 1, 2, 3, 4, 5].map((i) => (
            <rect
              key={i}
              x={148 + i * 18}
              y={78 - (i % 3) * 18}
              width="9"
              height={24 + (i % 3) * 32}
              rx="4"
              fill={accent}
              fillOpacity={0.3 + (i % 3) * 0.22}
            />
          ))}
        </g>
      );
    case "kaisen":
    case "rakshak":
      return (
        <g stroke={accent} strokeWidth="1.8" fill="none">
          <path d="M160 28l48 18v32c0 28-20 48-48 58-28-10-48-30-48-58V46l48-18Z" fill={accent} fillOpacity="0.15" />
          <circle cx="160" cy="76" r="18" strokeDasharray="5 3" />
          <circle cx="160" cy="76" r="6" fill={accent} />
          <path d="M74 52l38 14M246 52l-38 14M74 108l44-16M246 108l-44-16" strokeOpacity="0.6" />
        </g>
      );
    case "tice":
      return (
        <g stroke={accent} strokeWidth="1.5" fill="none">
          <circle cx="160" cy="78" r="46" fill={accent} fillOpacity="0.1" />
          <ellipse cx="160" cy="78" rx="22" ry="46" />
          <ellipse cx="160" cy="78" rx="46" ry="18" />
          <circle cx="136" cy="64" r="4.5" fill={accent} />
          <circle cx="188" cy="84" r="4.5" fill={accent} />
          <path d="M136 64Q162 42 188 84" strokeWidth="2" />
        </g>
      );
    case "voice-agent":
      return (
        <g stroke={accent} strokeWidth="2" fill="none">
          <circle cx="160" cy="76" r="44" strokeOpacity="0.25" />
          <circle cx="160" cy="76" r="28" strokeOpacity="0.45" />
          {[-48, -32, -16, 0, 16, 32, 48].map((dx, i) => {
            const h = [18, 34, 48, 60, 46, 30, 18][i] ?? 20;
            return (
              <rect
                key={dx}
                x={156 + dx}
                y={76 - h / 2}
                width="8"
                height={h}
                rx="4"
                fill={accent}
                fillOpacity="0.8"
              />
            );
          })}
        </g>
      );
    default:
      return (
        <g stroke={accent} strokeWidth="1.6" fill="none">
          <circle cx="90" cy="78" r="16" fill={accent} fillOpacity="0.18" />
          <circle cx="160" cy="48" r="14" fill={accent} fillOpacity="0.22" />
          <circle cx="160" cy="108" r="14" fill={accent} fillOpacity="0.18" />
          <circle cx="232" cy="78" r="18" fill={accent} fillOpacity="0.24" />
          <path d="M105 71l41-17M105 85l41 17M173 53l42 18M173 103l42-18" />
          <circle cx="160" cy="48" r="4" fill={accent} />
          <circle cx="232" cy="78" r="5" fill={accent} />
        </g>
      );
  }
}

export function ProjectArtwork({ id, title, className }: ProjectArtworkProps) {
  const palette = PALETTES[id] ?? {
    from: "#0f172a",
    to: "#1e293b",
    accent: "#38bdf8",
    label: "SYSTEM ARCHITECTURE",
  };
  const gradId = `proj-grad-${id}`;

  return (
    <div
      className={cn(
        "relative mb-2 aspect-[16/10] w-full overflow-hidden rounded-[var(--radius-md)] border-2 border-[var(--color-sticker-outline)]",
        className,
      )}
    >
      <svg viewBox="0 0 320 180" className="h-full w-full" aria-hidden="true">
        <defs>
          <linearGradient id={gradId} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor={palette.from} />
            <stop offset="100%" stopColor={palette.to} />
          </linearGradient>
        </defs>
        <rect width="320" height="180" fill={`url(#${gradId})`} />
        {/* Subtle blueprint grid */}
        <path
          d="M0 36h320M0 72h320M0 108h320M0 144h320M40 0v180M80 0v180M120 0v180M160 0v180M200 0v180M240 0v180M280 0v180"
          stroke="#ffffff"
          strokeOpacity="0.06"
          strokeWidth="1"
        />
        <DomainVector id={id} accent={palette.accent} />
        <rect x="14" y="14" width="6" height="6" rx="1" fill={palette.accent} />
        <text
          x="26"
          y="20"
          fill="#ffffff"
          fillOpacity="0.72"
          fontSize="8.5"
          fontWeight="700"
          letterSpacing="1.2"
        >
          {palette.label}
        </text>
        <text
          x="16"
          y="162"
          fill="#ffffff"
          fontSize="16"
          fontWeight="700"
        >
          {title}
        </text>
      </svg>
    </div>
  );
}
