"use client";

import { useEffect, useState } from "react";
import { LayoutGrid, Play, Radio, RotateCcw } from "lucide-react";

const STREAM_FRAMES = [
  { type: "RUN_STARTED", detail: '{ "threadId": "hr-fast-track", "runId": "run_091" }' },
  { type: "TOOL_CALL_START", detail: '{ "toolName": "query_engineer_profile", "strict": true }' },
  { type: "STATE_DELTA", detail: '{ "op": "replace", "path": "/matchScore", "value": "98%" }' },
  { type: "A2UI_SURFACE", detail: '{ "surfaceId": "candidate-card", "catalog": ["Card", "Metric", "Button"] }' },
  { type: "RUN_FINISHED", detail: '{ "status": "ok", "latencyMs": 312 }' },
];

export function ProtocolSimulator() {
  const [step, setStep] = useState(0);
  const [running, setRunning] = useState(false);

  useEffect(() => {
    if (!running || step >= STREAM_FRAMES.length) return;
    const timer = window.setTimeout(() => {
      setStep((s) => {
        const next = s + 1;
        if (next >= STREAM_FRAMES.length) setRunning(false);
        return next;
      });
    }, 650);
    return () => window.clearTimeout(timer);
  }, [running, step]);

  const startSim = () => {
    setStep(1);
    setRunning(true);
  };

  return (
    <div className="mt-5 grid gap-4 md:grid-cols-2">
      <div className="rounded-[var(--radius-md)] border border-[var(--color-ink-subtle)]/20 bg-[#0c101d] p-4 text-slate-100">
        <div className="mb-3 flex items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 font-mono text-xs text-emerald-400">
            <Radio size={13} className={running ? "animate-pulse" : undefined} />
            AG-UI + A2UI Event Stream
          </span>
          <div className="flex gap-1.5">
            <button
              type="button"
              onClick={startSim}
              className="inline-flex items-center gap-1 rounded-full bg-[var(--color-accent)] px-3 py-1 text-[11px] font-semibold text-white hover:bg-[var(--color-accent-hover)]"
            >
              <Play size={10} fill="currentColor" />
              {step === 0 ? "Simulate Stream" : "Replay"}
            </button>
            {step > 0 && (
              <button
                type="button"
                onClick={() => {
                  setRunning(false);
                  setStep(0);
                }}
                aria-label="Reset stream"
                className="rounded-full border border-white/15 p-1 text-slate-400 hover:text-white"
              >
                <RotateCcw size={12} />
              </button>
            )}
          </div>
        </div>

        <div className="space-y-2 font-mono text-[11px]">
          {step === 0 && (
            <p className="text-slate-400">
              Click &ldquo;Simulate Stream&rdquo; to see how an agent streams AG-UI events and composes an A2UI surface live.
            </p>
          )}
          {STREAM_FRAMES.slice(0, step).map((frame, idx) => (
            <div key={frame.type} className="rounded bg-white/5 p-2">
              <span className="font-bold text-amber-300">
                [{idx + 1}] {frame.type}
              </span>
              <p className="mt-0.5 break-all text-emerald-300/90">{frame.detail}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="flex flex-col justify-between rounded-[var(--radius-md)] border-2 border-dashed border-[var(--color-ink-subtle)]/30 bg-[var(--color-paper-muted)]/75 p-4">
        <div>
          <span className="inline-flex items-center gap-1.5 font-hand text-xs font-semibold text-[var(--color-accent)]">
            <LayoutGrid size={12} aria-hidden="true" />
            Rendered Native A2UI Surface
          </span>
          {step < 4 ? (
            <p className="mt-3 text-xs text-[var(--color-ink-muted)]">
              {step === 0
                ? "Waiting for agent surfaceUpdate payload..."
                : `Streaming protocol step ${step} / ${STREAM_FRAMES.length}...`}
            </p>
          ) : (
            <div className="mt-3 rounded-[var(--radius-md)] border-2 border-[var(--color-sticker-outline)] bg-[var(--color-paper)] p-3.5 shadow-[3px_4px_0_var(--color-shadow)]">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-[var(--color-ink)]">
                  Sriram Kulkarni · Agentic Systems
                </span>
                <span className="rounded-full bg-emerald-500/15 px-2 py-0.5 text-[10px] font-bold text-emerald-700">
                  98% Fit
                </span>
              </div>
              <p className="mt-1.5 text-[11px] leading-relaxed text-[var(--color-ink-muted)]">
                Verified PR #1274 in AgentScope Java, 4-agent Voice AI (VidyutSeva), RAGAS-evaluated AyuMitraAI, and 3rd Place at IISc/IBM/Cisco.
              </p>
            </div>
          )}
        </div>
        <p className="mt-3 text-[10px] text-[var(--color-ink-subtle)]">
          Zero untrusted HTML/JS—only catalog components hydrated by typed AG-UI state deltas.
        </p>
      </div>
    </div>
  );
}
