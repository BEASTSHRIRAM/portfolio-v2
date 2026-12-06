"use client";

import { useEffect, useMemo, useState } from "react";
import { Briefcase, Check, CheckCircle2, Copy, ExternalLink, Search, X } from "lucide-react";
import {
  achievements,
  certifications,
  experiences,
  projects,
  resumeLink,
  skillCategories,
} from "@/data/portfolio";
import { useSmoothScroll } from "@/components/motion/GsapChoreography";
import { cn } from "@/lib/utils";

type RolePreset = {
  id: string;
  label: string;
  keywords: string[];
  pitch: string;
};

const ROLE_PRESETS: RolePreset[] = [
  {
    id: "ai-agent",
    label: "AI & Agentic Engineer",
    keywords: ["LangGraph", "LangChain", "RAG", "Qdrant", "Gemini", "AgentScope", "Voice", "LLM"],
    pitch:
      "Ships production multi-agent workflows (AgentScope Java PR #1274, 4-agent VidyutSeva, RAGAS-evaluated AyuMitraAI) + AI Engineer Intern @ Zysk Technologies.",
  },
  {
    id: "backend-java",
    label: "Java / Backend Engineer",
    keywords: ["Java", "Spring Boot", "FastAPI", "PostgreSQL", "MongoDB", "Redis", "Docker", "AWS"],
    pitch:
      "Strong Java + Spring Boot + FastAPI backend foundation with microservices (NEXUS on AWS EC2/S3/Redis), strict schema contracts in AgentScope Java, and Kafka/SQL.",
  },
  {
    id: "fullstack",
    label: "Full-Stack TypeScript",
    keywords: ["React", "Next.js", "TypeScript", "Node.js", "Tailwind", "Supabase", "Vercel"],
    pitch:
      "Builds end-to-end TypeScript/React/Next.js products from scratch—16+ shipped applications with live deployments, clean APIs, and responsive UI craft.",
  },
  {
    id: "security-cloud",
    label: "Cloud & Security Systems",
    keywords: ["AWS", "TensorFlow", "Three.js", "Electron", "OSINT", "Docker", "MQTT"],
    pitch:
      "Built Kaisen (LLM + infra security telemetry) & TICE (OSINT threat globe), plus OCI AI Foundations & AWS ML/GenAI certified.",
  },
];

type RoleFitDrawerProps = {
  open: boolean;
  onClose: () => void;
};

export function RoleFitDrawer({ open, onClose }: RoleFitDrawerProps) {
  const [presetId, setPresetId] = useState<string>("ai-agent");
  const [query, setQuery] = useState("");
  const [copied, setCopied] = useState(false);
  const { stop, start } = useSmoothScroll();

  useEffect(() => {
    if (!open) return;
    stop();
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      start();
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open, onClose, stop, start]);

  const activePreset = ROLE_PRESETS.find((p) => p.id === presetId) ?? ROLE_PRESETS[0]!;

  const activeTokens = useMemo(() => {
    const custom = query
      .split(/[\s,]+/)
      .map((s) => s.trim())
      .filter(Boolean);
    return custom.length > 0 ? custom : activePreset.keywords;
  }, [query, activePreset]);

  const matchedSkills = useMemo(() => {
    const allSkills = skillCategories.flatMap((c) => c.items);
    return allSkills.filter((skill) =>
      activeTokens.some(
        (tok) =>
          skill.toLowerCase().includes(tok.toLowerCase()) ||
          tok.toLowerCase().includes(skill.toLowerCase()),
      ),
    );
  }, [activeTokens]);

  const matchedProjects = useMemo(() => {
    return projects
      .map((project) => {
        const haystack = [
          project.title,
          project.tagline,
          project.content,
          ...(project.highlights ?? []),
          ...project.stack.map((s) => s.name),
        ]
          .join(" ")
          .toLowerCase();

        const hits = activeTokens.filter((tok) => haystack.includes(tok.toLowerCase()));
        return { project, score: hits.length, hits };
      })
      .filter((entry) => entry.score > 0)
      .sort((a, b) => b.score - a.score)
      .slice(0, 4);
  }, [activeTokens]);

  if (!open) return null;

  const summaryText = `Sriram Kulkarni — ${activePreset.label} Match\n• ${activePreset.pitch}\n• Top Projects: ${matchedProjects.map((m) => m.project.title).join(", ")}\n• Recognition: ${achievements[0]?.event} (${achievements[0]?.position}), ${achievements[1]?.event} (${achievements[1]?.position})`;

  const copySummary = () => {
    navigator.clipboard?.writeText(summaryText).catch(() => {});
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1800);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label="Hiring Manager Role-Fit Scanner"
      onClick={onClose}
    >
      <div
        data-lenis-prevent
        className="relative flex max-h-[88vh] w-full max-w-2xl flex-col overflow-hidden rounded-[var(--radius-lg)] border-4 border-[var(--color-sticker-outline)] bg-[var(--color-paper)] shadow-[0_24px_60px_rgba(0,0,0,0.6)]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-3 border-b border-[var(--color-ink-subtle)]/15 px-5 py-4">
          <div>
            <span className="inline-flex items-center gap-1.5 font-hand text-xs font-semibold text-[var(--color-accent)]">
              <Briefcase size={13} aria-hidden="true" />
              Recruiter &amp; Hiring Manager Shortcut
            </span>
            <h3 className="text-lg font-bold text-[var(--color-ink)]">Role-Fit Evidence Scanner</h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close role-fit scanner"
            className="rounded-full p-1 text-[var(--color-ink-muted)] hover:bg-[var(--color-paper-muted)] hover:text-[var(--color-ink)]"
          >
            <X size={18} />
          </button>
        </div>

        <div className="flex-1 space-y-4 overflow-y-auto p-5">
          {/* Role Presets */}
          <div className="flex flex-wrap gap-1.5">
            {ROLE_PRESETS.map((preset) => (
              <button
                key={preset.id}
                type="button"
                onClick={() => {
                  setPresetId(preset.id);
                  setQuery("");
                }}
                className={cn(
                  "rounded-full border px-3 py-1 text-xs font-semibold transition-colors",
                  presetId === preset.id && !query.trim()
                    ? "border-[var(--color-accent)] bg-[var(--color-accent)] text-white"
                    : "border-[var(--color-ink-subtle)]/30 bg-[var(--color-paper-muted)] text-[var(--color-ink)] hover:border-[var(--color-accent)]",
                )}
              >
                {preset.label}
              </button>
            ))}
          </div>

          {/* Custom keyword filter */}
          <div className="relative">
            <Search
              size={14}
              className="pointer-events-none absolute top-1/2 left-3 -translate-y-1/2 text-[var(--color-ink-subtle)]"
            />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Or type required skills (e.g. Spring Boot, RAG, AWS, React)..."
              className="w-full rounded-lg border border-[var(--color-ink-subtle)]/30 bg-[var(--color-paper-muted)] py-2 pr-3 pl-9 text-xs text-[var(--color-ink)] placeholder-[var(--color-ink-subtle)] outline-none focus:border-[var(--color-accent)]"
            />
          </div>

          {/* Executive Pitch */}
          <div className="rounded-[var(--radius-md)] border border-[var(--color-accent)]/30 bg-[var(--color-paper-muted)] p-3.5">
            <div className="flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[var(--color-ink)]">
                <CheckCircle2 size={13} className="text-[var(--color-accent)]" />
                Why Sriram Fits
              </span>
              <button
                type="button"
                onClick={copySummary}
                className="inline-flex items-center gap-1 rounded-full bg-[var(--color-paper)] px-2.5 py-1 text-[11px] font-semibold text-[var(--color-ink)] shadow-[1px_2px_0_var(--color-shadow)] hover:text-[var(--color-accent)]"
              >
                {copied ? <Check size={11} className="text-emerald-600" /> : <Copy size={11} />}
                {copied ? "Copied ATS Summary" : "Copy Summary"}
              </button>
            </div>
            <p className="mt-1.5 text-xs leading-relaxed text-[var(--color-ink-muted)]">
              {activePreset.pitch}
            </p>
            {matchedSkills.length > 0 && (
              <div className="mt-2.5 flex flex-wrap gap-1">
                {matchedSkills.slice(0, 10).map((s) => (
                  <span
                    key={s}
                    className="rounded bg-[var(--color-paper)] px-2 py-0.5 text-[10px] font-semibold text-[var(--color-accent)]"
                  >
                    ✓ {s}
                  </span>
                ))}
              </div>
            )}
          </div>

          {/* Top Matching Projects */}
          <div>
            <h4 className="mb-2 text-xs font-semibold uppercase tracking-wide text-[var(--color-ink-muted)]">
              Strongest Project Proof ({matchedProjects.length})
            </h4>
            <div className="grid gap-2.5 sm:grid-cols-2">
              {matchedProjects.map(({ project, hits }) => (
                <div
                  key={project.id}
                  className="rounded-[var(--radius-md)] border border-[var(--color-ink-subtle)]/20 bg-[var(--color-paper-muted)]/60 p-3"
                >
                  <div className="flex items-baseline justify-between gap-2">
                    <span className="text-sm font-bold text-[var(--color-ink)]">{project.title}</span>
                    <span className="font-mono text-[10px] text-[var(--color-accent)]">
                      {hits.slice(0, 3).join(" · ")}
                    </span>
                  </div>
                  <p className="mt-1 text-[11px] leading-snug text-[var(--color-ink-muted)]">
                    {project.tagline}
                  </p>
                  <div className="mt-2 flex gap-2 text-[11px] font-medium">
                    {project.github && (
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-0.5 text-[var(--color-accent)] hover:underline"
                      >
                        GitHub <ExternalLink size={10} />
                      </a>
                    )}
                    {project.link && (
                      <a
                        href={project.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-0.5 text-[var(--color-ink)] hover:underline"
                      >
                        Live <ExternalLink size={10} />
                      </a>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Quick Credibility Snapshot */}
          <div className="flex flex-wrap items-center justify-between gap-2 rounded-[var(--radius-md)] border border-[var(--color-ink-subtle)]/20 bg-[var(--color-paper-muted)]/40 px-3.5 py-2.5 text-xs text-[var(--color-ink-muted)]">
            <span>
              <strong className="text-[var(--color-ink)]">{experiences.length}</strong> roles/OSS ·{" "}
              <strong className="text-[var(--color-ink)]">{certifications.length}</strong> verified certs
            </span>
            <a
              href={resumeLink}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 rounded-full bg-[var(--color-accent)] px-3 py-1 font-semibold text-white hover:bg-[var(--color-accent-hover)]"
            >
              Open Resume3.pdf <ExternalLink size={11} />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
