"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  ChevronLeft,
  ChevronRight,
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
  durationMs: number;
};

const TOUR_STEPS: TourStep[] = [
  {
    id: "profile",
    badge: "01 · Intro",
    title: "Sriram Kulkarni — AI Engineer Intern @ Zysk",
    durationMs: 3400,
  },
  {
    id: "hackathons",
    badge: "02 · Awards",
    title: "IndiaAI 3rd Place · Technoverse Top 24 / 5,600+",
    durationMs: 3800,
  },
  {
    id: "skills",
    badge: "03 · Stack",
    title: "Java, Python, TypeScript, Spring Boot, LangGraph, RAG & AWS",
    durationMs: 3200,
  },
  {
    id: "experience",
    badge: "04 · Experience",
    title: "Zysk Technologies & Google Student Ambassador",
    durationMs: 3600,
  },
  {
    id: "certifications",
    badge: "05 · Certs",
    title: "Oracle OCI AI, AWS ML & GenAI, Deloitte",
    durationMs: 3000,
  },
  {
    id: "projects",
    mode: "rope-start",
    badge: "06 · Projects",
    title: "16 Shipped Builds on the Rope",
    durationMs: 2400,
  },
  {
    id: "projects",
    mode: "rope-sweep",
    badge: "06 · Sweeping",
    title: "Gliding across flagship builds →",
    durationMs: 6400,
  },
  {
    id: "blogs",
    badge: "07 · Notes",
    title: "Engineering Notes on AG-UI, A2UI & Schemas",
    durationMs: 3400,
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
        const targetY = step.mode === "rope-start" ? st.start + 8 : st.end - 8;
        const duration =
          step.mode === "rope-sweep"
            ? Math.max(2.4, (step.durationMs / 1000 / speed) * 0.92)
            : 1.0;
        scrollTo(targetY, { offset: 0, duration });
        return () => window.clearTimeout(clearFlagTimer);
      }
    }

    const el = document.getElementById(step.id);
    if (el) {
      scrollTo(el, { offset: -76, duration: 1.0 });
    }

    return () => window.clearTimeout(clearFlagTimer);
  }, [active, stepIndex, speed, scrollTo]);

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
      className="fixed right-3 bottom-3 left-3 z-50 mx-auto max-w-xl rounded-2xl border border-[var(--color-accent-on-mat)]/65 bg-[#0d101b]/92 px-3 py-2 text-slate-100 shadow-[0_12px_36px_rgba(0,0,0,0.6)] backdrop-blur-md"
    >
      <div className="mb-1.5 flex items-center gap-1">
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
              className="h-1 flex-1 overflow-hidden rounded-full bg-white/15 transition hover:bg-white/25"
            >
              <div
                className="h-full bg-[var(--color-accent-on-mat)] transition-[width] duration-75"
                style={{ width: `${fill}%` }}
              />
            </button>
          );
        })}
      </div>

      <div className="flex items-center justify-between gap-2">
        <div className="flex min-w-0 flex-1 items-center gap-2">
          <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-[var(--color-accent)]/25 px-2 py-0.5 font-hand text-[11px] font-semibold text-[var(--color-accent-on-mat)]">
            <span className="h-1.5 w-1.5 rounded-full bg-[var(--color-accent-on-mat)]" aria-hidden="true" />
            {currentStep.badge}
          </span>
          <span className="truncate text-xs font-medium text-white">
            {currentStep.title}
          </span>
        </div>

        <div className="flex shrink-0 items-center gap-1">
          <button
            type="button"
            onClick={() => advanceStep(-1)}
            disabled={stepIndex === 0}
            aria-label="Previous tour chapter"
            className="flex h-7 w-7 items-center justify-center rounded-full border border-white/15 bg-white/5 text-slate-200 hover:bg-white/15 disabled:opacity-35"
          >
            <ChevronLeft size={13} />
          </button>

          <button
            type="button"
            onClick={() => setPaused((p) => !p)}
            aria-label={paused ? "Resume tour" : "Pause tour"}
            className={cn(
              "inline-flex h-7 items-center gap-1 rounded-full px-2.5 text-[11px] font-semibold transition",
              paused
                ? "bg-emerald-500 text-slate-950 hover:bg-emerald-400"
                : "bg-[var(--color-accent)] text-white hover:bg-[var(--color-accent-hover)]",
            )}
          >
            {paused ? <Play size={11} /> : <Pause size={11} />}
            <span className="hidden sm:inline">{paused ? "Resume" : "Pause"}</span>
          </button>

          <button
            type="button"
            onClick={() => advanceStep(1)}
            aria-label="Next tour chapter"
            className="flex h-7 w-7 items-center justify-center rounded-full border border-white/15 bg-white/5 text-slate-200 hover:bg-white/15"
          >
            <ChevronRight size={13} />
          </button>

          <button
            type="button"
            onClick={() => setSpeed((s) => (s === 1 ? 1.5 : 1))}
            aria-label="Toggle tour speed"
            className="inline-flex h-7 items-center rounded-full border border-white/15 bg-white/5 px-2 font-mono text-[10px] text-slate-200 hover:bg-white/15"
          >
            {speed}x
          </button>

          <button
            type="button"
            onClick={onClose}
            aria-label="Exit guided tour"
            className="flex h-7 w-7 items-center justify-center rounded-full border border-white/15 text-slate-400 hover:bg-white/10 hover:text-white"
          >
            <X size={13} />
          </button>
        </div>
      </div>
    </aside>
  );
}
