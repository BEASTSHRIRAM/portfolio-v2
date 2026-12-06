"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  ChevronLeft,
  ChevronRight,
  Compass,
  Pause,
  Play,
  X,
} from "lucide-react";
import { useSmoothScroll } from "@/components/motion/GsapChoreography";
import { cn } from "@/lib/utils";

type TourStep = {
  id: string;
  mode?: "rope-start" | "rope-sweep";
  badge: string;
  title: string;
  summary: string;
  durationMs: number;
};

const TOUR_STEPS: TourStep[] = [
  {
    id: "profile",
    badge: "01 · Who I Am",
    title: "Sriram Kulkarni — AI & Full-Stack Engineer",
    summary:
      "AI Engineer Intern @ Zysk Technologies, Open Source Contributor to AgentScope Java (PR #1274 merged), and B.E. Information Science (8.2 GPA) in Bengaluru.",
    durationMs: 3600,
  },
  {
    id: "hackathons",
    badge: "02 · Awards & Hackathons",
    title: "Proven Under Pressure",
    summary:
      "3rd Place at IndiaAI Impact Gen-AI (IISc Bengaluru · IBM · Cisco), Top 24 Finalist out of 5,600+ teams at Cognizant Technoverse 2026, and Hacktoberfest Level 6 Super Contributor.",
    durationMs: 4200,
  },
  {
    id: "skills",
    badge: "03 · Technical Arsenal",
    title: "Production Stack & Core CS",
    summary:
      "Shipping end-to-end systems with Java, Python, TypeScript, Spring Boot, FastAPI, React/Next.js, LangGraph, Qdrant RAG, AWS, Docker, and strong CS fundamentals.",
    durationMs: 3600,
  },
  {
    id: "experience",
    badge: "04 · Experience & OSS",
    title: "Real Engineering & Community Impact",
    summary:
      "Building practical GenAI workflows at Zysk Technologies, enforcing strict tool schema propagation in AgentScope Java, and mentoring peers as Google Student Ambassador.",
    durationMs: 4200,
  },
  {
    id: "certifications",
    badge: "05 · Credentials",
    title: "Verified Cloud & AI Certifications",
    summary:
      "Oracle Cloud Infrastructure 2025 AI Foundations Associate, AWS ML Foundations, AWS Educate Generative AI, and Deloitte Technology Simulation.",
    durationMs: 3400,
  },
  {
    id: "projects",
    mode: "rope-start",
    badge: "06 · Projects on the Rope",
    title: "16 Shipped Systems",
    summary:
      "From NEXUS AWS microservices and AyuMitraAI (RAGAS-evaluated) to VidyutSeva 4-agent Voice AI and Kaisen LLM security.",
    durationMs: 2600,
  },
  {
    id: "projects",
    mode: "rope-sweep",
    badge: "06b · Clothesline Sweep",
    title: "Gliding Across the Build Line",
    summary:
      "Watch the rope glide through flagship builds—click any card anytime for a full architectural deep dive.",
    durationMs: 6800,
  },
  {
    id: "blogs",
    badge: "07 · Engineering Notes",
    title: "Protocol & Architecture Writing",
    summary:
      "Deep-dive markdown articles on AG-UI streaming agent events, Google's declarative A2UI protocol, and deterministic LLM tool contracts.",
    durationMs: 3800,
  },
];

type QuickTourProps = {
  active: boolean;
  onClose: () => void;
};

export function QuickTour({ active, onClose }: QuickTourProps) {
  const { scrollTo } = useSmoothScroll();
  const [stepIndex, setStepIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [speed, setSpeed] = useState<1 | 1.5>(1);
  const [elapsedPct, setElapsedPct] = useState(0);
  const isProgrammaticScroll = useRef(false);

  const currentStep = TOUR_STEPS[stepIndex] ?? TOUR_STEPS[0]!;

  // Highlight active section
  useEffect(() => {
    document
      .querySelectorAll("[data-tour-spotlight='true']")
      .forEach((el) => el.removeAttribute("data-tour-spotlight"));

    if (!active) return;
    const target = document.getElementById(currentStep.id);
    if (target) {
      target.setAttribute("data-tour-spotlight", "true");
    }

    return () => {
      document
        .querySelectorAll("[data-tour-spotlight='true']")
        .forEach((el) => el.removeAttribute("data-tour-spotlight"));
    };
  }, [active, currentStep.id]);

  // Scroll to step
  useEffect(() => {
    if (!active) return;

    const step = TOUR_STEPS[stepIndex];
    if (!step) return;

    isProgrammaticScroll.current = true;
    const clearFlagTimer = window.setTimeout(() => {
      isProgrammaticScroll.current = false;
    }, 900);

    if (step.mode === "rope-start" || step.mode === "rope-sweep") {
      const st = ScrollTrigger.getById("projects-rope-scroll");
      if (st) {
        const targetY = step.mode === "rope-start" ? st.start + 12 : st.end - 12;
        const duration =
          step.mode === "rope-sweep"
            ? Math.max(2.5, (step.durationMs / 1000 / speed) * 0.92)
            : 1.05;
        scrollTo(targetY, { offset: 0, duration });
        return () => window.clearTimeout(clearFlagTimer);
      }
    }

    const el = document.getElementById(step.id);
    if (el) {
      scrollTo(el, { offset: -76, duration: 1.05 });
    }

    return () => window.clearTimeout(clearFlagTimer);
  }, [active, stepIndex, speed, scrollTo]);

  // Pause automatically if user manually wheels or touches
  useEffect(() => {
    if (!active || paused) return;

    const handleUserScrollIntent = () => {
      if (!isProgrammaticScroll.current) {
        setPaused(true);
      }
    };

    window.addEventListener("wheel", handleUserScrollIntent, { passive: true });
    window.addEventListener("touchstart", handleUserScrollIntent, { passive: true });

    return () => {
      window.removeEventListener("wheel", handleUserScrollIntent);
      window.removeEventListener("touchstart", handleUserScrollIntent);
    };
  }, [active, paused]);

  // Esc to close
  useEffect(() => {
    if (!active) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [active, onClose]);

  const advanceStep = useCallback(
    (delta: -1 | 1) => {
      setElapsedPct(0);
      const next = stepIndex + delta;
      if (next < 0) {
        setStepIndex(0);
        return;
      }
      if (next >= TOUR_STEPS.length) {
        onClose();
        return;
      }
      setStepIndex(next);
    },
    [onClose, stepIndex],
  );

  // Step timer & smooth progress bar
  useEffect(() => {
    if (!active || paused) return;

    const totalMs = Math.round(currentStep.durationMs / speed);
    const start = performance.now();

    const interval = window.setInterval(() => {
      const elapsed = performance.now() - start;
      const pct = Math.min(100, (elapsed / totalMs) * 100);
      setElapsedPct(pct);
      if (elapsed >= totalMs) {
        window.clearInterval(interval);
        advanceStep(1);
      }
    }, 60);

    return () => window.clearInterval(interval);
  }, [active, paused, stepIndex, speed, currentStep.durationMs, advanceStep]);

  if (!active) return null;

  return (
    <aside
      aria-label="Guided hiring manager tour"
      className="fixed right-4 bottom-4 left-4 z-50 mx-auto max-w-2xl rounded-2xl border-2 border-[var(--color-accent-on-mat)]/70 bg-[#0d101b]/95 p-3.5 text-slate-100 shadow-[0_18px_50px_rgba(0,0,0,0.65)] backdrop-blur-md sm:p-4"
    >
      {/* Chapter progress bar */}
      <div className="mb-2.5 flex items-center gap-1">
        {TOUR_STEPS.map((step, idx) => {
          const fill =
            idx < stepIndex ? 100 : idx === stepIndex ? elapsedPct : 0;
          return (
            <button
              key={`${step.id}-${idx}`}
              type="button"
              onClick={() => {
                setElapsedPct(0);
                setStepIndex(idx);
              }}
              aria-label={`Jump to ${step.title}`}
              className="h-1.5 flex-1 overflow-hidden rounded-full bg-white/15 transition hover:bg-white/25"
            >
              <div
                className="h-full bg-[var(--color-accent-on-mat)] transition-[width] duration-75"
                style={{ width: `${fill}%` }}
              />
            </button>
          );
        })}
      </div>

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[var(--color-accent)]/25 px-2.5 py-0.5 font-hand text-xs font-semibold text-[var(--color-accent-on-mat)]">
              <span className="h-1.5 w-1.5 rounded-full bg-[var(--color-accent-on-mat)]" aria-hidden="true" />
              {currentStep.badge}
            </span>
            <span className="truncate text-xs font-semibold text-white">
              {currentStep.title}
            </span>
          </div>
          <p className="mt-1 text-xs leading-relaxed text-slate-300">
            {currentStep.summary}
          </p>
        </div>

        <div className="flex shrink-0 items-center justify-end gap-1.5">
          <button
            type="button"
            onClick={() => advanceStep(-1)}
            disabled={stepIndex === 0}
            aria-label="Previous tour chapter"
            className="flex h-8 w-8 items-center justify-center rounded-full border border-white/20 bg-white/5 text-slate-200 hover:bg-white/15 disabled:opacity-35"
          >
            <ChevronLeft size={15} />
          </button>

          <button
            type="button"
            onClick={() => setPaused((p) => !p)}
            aria-label={paused ? "Resume tour" : "Pause tour"}
            className={cn(
              "inline-flex h-8 items-center gap-1 rounded-full px-3 text-xs font-semibold transition",
              paused
                ? "bg-emerald-500 text-slate-950 hover:bg-emerald-400"
                : "bg-[var(--color-accent)] text-white hover:bg-[var(--color-accent-hover)]",
            )}
          >
            {paused ? <Play size={12} /> : <Pause size={12} />}
            <span>{paused ? "Resume" : "Pause"}</span>
          </button>

          <button
            type="button"
            onClick={() => advanceStep(1)}
            aria-label="Next tour chapter"
            className="flex h-8 w-8 items-center justify-center rounded-full border border-white/20 bg-white/5 text-slate-200 hover:bg-white/15"
          >
            <ChevronRight size={15} />
          </button>

          <button
            type="button"
            onClick={() => setSpeed((s) => (s === 1 ? 1.5 : 1))}
            aria-label="Toggle tour speed"
            className="inline-flex h-8 items-center gap-1 rounded-full border border-white/20 bg-white/5 px-2.5 font-mono text-[11px] text-slate-200 hover:bg-white/15"
          >
            <Compass size={11} className="text-[var(--color-accent-on-mat)]" />
            {speed}x
          </button>

          <button
            type="button"
            onClick={onClose}
            aria-label="Exit guided tour"
            className="flex h-8 w-8 items-center justify-center rounded-full border border-white/15 text-slate-400 hover:bg-white/10 hover:text-white"
          >
            <X size={15} />
          </button>
        </div>
      </div>
    </aside>
  );
}
