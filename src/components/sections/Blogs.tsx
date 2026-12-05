"use client";

import { useEffect, useRef, useState } from "react";
import {
  BookOpen,
  Calendar,
  Check,
  ChevronLeft,
  ChevronRight,
  Clock,
  Copy,
  FileCode2,
  Play,
  Radio,
  RotateCcw,
  Sparkles,
  X,
} from "lucide-react";
import type { BlogPost } from "@/lib/blogs";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { TapedCard } from "@/components/decor/Decor";
import { useSmoothScroll } from "@/components/motion/GsapChoreography";
import { cn } from "@/lib/utils";

function BlogCoverSvg({ slug }: { slug: string }) {
  if (slug.includes("ag-ui")) {
    return (
      <svg viewBox="0 0 320 110" className="h-full w-full" aria-hidden="true">
        <rect width="320" height="110" fill="#0f172a" />
        <path d="M0 55h320" stroke="#38bdf8" strokeOpacity="0.18" strokeDasharray="4 4" />
        <rect x="20" y="34" width="64" height="42" rx="8" fill="#1e293b" stroke="#38bdf8" strokeWidth="1.6" />
        <rect x="128" y="26" width="64" height="58" rx="8" fill="#1e1b4b" stroke="#a855f7" strokeWidth="1.6" />
        <rect x="236" y="34" width="64" height="42" rx="8" fill="#064e3b" stroke="#34d399" strokeWidth="1.6" />
        <path d="M84 55h44M192 55h44" stroke="#fb923c" strokeWidth="2" strokeDasharray="4 3" />
        <circle cx="106" cy="55" r="3.5" fill="#fb923c" />
        <circle cx="214" cy="55" r="3.5" fill="#34d399" />
        <text x="52" y="58" textAnchor="middle" fill="#bae6fd" fontSize="9" fontWeight="700">AGENT</text>
        <text x="160" y="58" textAnchor="middle" fill="#e9d5ff" fontSize="9" fontWeight="700">AG-UI SSE</text>
        <text x="268" y="58" textAnchor="middle" fill="#a7f3d0" fontSize="9" fontWeight="700">REACT UI</text>
      </svg>
    );
  }

  if (slug.includes("a2ui")) {
    return (
      <svg viewBox="0 0 320 110" className="h-full w-full" aria-hidden="true">
        <rect width="320" height="110" fill="#13162b" />
        <rect x="24" y="18" width="96" height="74" rx="8" fill="#1e293b" stroke="#f59e0b" strokeWidth="1.5" />
        <text x="72" y="36" textAnchor="middle" fill="#fde68a" fontSize="8.5" fontWeight="700">SURFACE JSONL</text>
        <rect x="34" y="44" width="76" height="10" rx="3" fill="#f59e0b" fillOpacity="0.3" />
        <rect x="34" y="60" width="52" height="10" rx="3" fill="#38bdf8" fillOpacity="0.3" />
        <rect x="34" y="76" width="64" height="8" rx="3" fill="#34d399" fillOpacity="0.3" />
        <path d="M126 55h34" stroke="#f59e0b" strokeWidth="2" />
        <rect x="166" y="18" width="130" height="74" rx="8" fill="#0f172a" stroke="#34d399" strokeWidth="1.5" />
        <text x="231" y="36" textAnchor="middle" fill="#6ee7b7" fontSize="8.5" fontWeight="700">NATIVE CATALOG UI</text>
        <rect x="180" y="45" width="102" height="18" rx="4" fill="#34d399" fillOpacity="0.2" stroke="#34d399" strokeWidth="1" />
        <rect x="180" y="69" width="48" height="14" rx="7" fill="#f97316" />
        <rect x="234" y="69" width="48" height="14" rx="7" fill="#334155" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 320 110" className="h-full w-full" aria-hidden="true">
      <rect width="320" height="110" fill="#1a1224" />
      <polygon points="62,22 96,40 96,72 62,90 28,72 28,40" fill="#a855f7" fillOpacity="0.2" stroke="#c084fc" strokeWidth="1.6" />
      <text x="62" y="59" textAnchor="middle" fill="#f3e8ff" fontSize="8.5" fontWeight="700">SCHEMA</text>
      <path d="M96 56h42" stroke="#34d399" strokeWidth="2" strokeDasharray="4 3" />
      <rect x="138" y="34" width="70" height="44" rx="7" fill="#1e293b" stroke="#38bdf8" strokeWidth="1.6" />
      <text x="173" y="54" textAnchor="middle" fill="#bae6fd" fontSize="8.5" fontWeight="700">STRICT: TRUE</text>
      <text x="173" y="66" textAnchor="middle" fill="#34d399" fontSize="7.5">PR #1274</text>
      <path d="M208 56h36" stroke="#34d399" strokeWidth="2" />
      <circle cx="268" cy="56" r="22" fill="#064e3b" stroke="#34d399" strokeWidth="1.8" />
      <path d="M259 56l6 6 12-13" fill="none" stroke="#6ee7b7" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function CopyCodeButton({ code }: { code: string }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard?.writeText(code).catch(() => {});
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1600);
  };

  return (
    <button
      type="button"
      onClick={handleCopy}
      className="inline-flex items-center gap-1 rounded px-2 py-0.5 font-mono text-[10px] text-slate-300 transition hover:bg-white/10 hover:text-white"
    >
      {copied ? <Check size={11} className="text-emerald-400" /> : <Copy size={11} />}
      <span>{copied ? "Copied" : "Copy"}</span>
    </button>
  );
}

function renderInlineMarkdown(text: string): React.ReactNode[] {
  const tokens = text.split(/(\[[^\]]+\]\([^)]+\)|`[^`]+`|\*\*[^*]+\*\*|\*[^*]+\*)/g);
  return tokens.map((token, idx) => {
    const linkMatch = token.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
    if (linkMatch) {
      return (
        <a
          key={idx}
          href={linkMatch[2]}
          target="_blank"
          rel="noopener noreferrer"
          className="font-medium text-[var(--color-accent)] underline decoration-dotted underline-offset-2 hover:text-[var(--color-accent-hover)]"
        >
          {linkMatch[1]}
        </a>
      );
    }
    if (token.startsWith("`") && token.endsWith("`")) {
      return (
        <code
          key={idx}
          className="rounded bg-[var(--color-paper-muted)] px-1.5 py-0.5 font-mono text-[0.85em] text-[var(--color-accent)]"
        >
          {token.slice(1, -1)}
        </code>
      );
    }
    if (token.startsWith("**") && token.endsWith("**")) {
      return (
        <strong key={idx} className="font-semibold text-[var(--color-ink)]">
          {token.slice(2, -2)}
        </strong>
      );
    }
    if (token.startsWith("*") && token.endsWith("*")) {
      return (
        <em key={idx} className="italic">
          {token.slice(1, -1)}
        </em>
      );
    }
    return <span key={idx}>{token}</span>;
  });
}

function MarkdownBody({ content }: { content: string }) {
  const lines = content.split("\n");
  const elements: React.ReactNode[] = [];
  let i = 0;

  while (i < lines.length) {
    const line = lines[i] ?? "";

    if (line.trim().startsWith("```")) {
      const lang = line.trim().slice(3).trim() || "code";
      const codeLines: string[] = [];
      i += 1;
      while (i < lines.length && !(lines[i] ?? "").trim().startsWith("```")) {
        codeLines.push(lines[i] ?? "");
        i += 1;
      }
      const codeText = codeLines.join("\n");
      elements.push(
        <div
          key={`code-${i}`}
          className="my-4 overflow-hidden rounded-[var(--radius-md)] border border-[var(--color-ink-subtle)]/20 bg-[#0d1220] text-slate-100"
        >
          <div className="flex items-center justify-between border-b border-white/10 bg-[#151d32] px-3 py-1.5 font-mono text-[10px] uppercase tracking-wider text-slate-400">
            <span className="inline-flex items-center gap-1.5">
              <FileCode2 size={11} className="text-emerald-400" aria-hidden="true" />
              {lang}
            </span>
            <CopyCodeButton code={codeText} />
          </div>
          <pre className="overflow-x-auto p-3.5 font-mono text-xs leading-relaxed text-emerald-300">
            <code>{codeText}</code>
          </pre>
        </div>,
      );
      i += 1;
      continue;
    }

    if (line.startsWith("# ")) {
      elements.push(
        <h1 key={`h1-${i}`} className="mt-2 mb-3 text-xl font-bold text-[var(--color-ink)] sm:text-2xl">
          {renderInlineMarkdown(line.slice(2))}
        </h1>,
      );
      i += 1;
      continue;
    }

    if (line.startsWith("## ")) {
      elements.push(
        <h2 key={`h2-${i}`} className="mt-6 mb-2 text-base font-bold text-[var(--color-ink)] sm:text-lg">
          {renderInlineMarkdown(line.slice(3))}
        </h2>,
      );
      i += 1;
      continue;
    }

    if (line.startsWith("### ")) {
      elements.push(
        <h3 key={`h3-${i}`} className="mt-4 mb-1.5 text-sm font-semibold text-[var(--color-ink)]">
          {renderInlineMarkdown(line.slice(4))}
        </h3>,
      );
      i += 1;
      continue;
    }

    if (line.startsWith("> ")) {
      elements.push(
        <blockquote
          key={`bq-${i}`}
          className="my-4 rounded-r-[var(--radius-sm)] border-l-4 border-[var(--color-accent)] bg-[var(--color-paper-muted)] px-4 py-2.5 text-xs italic leading-relaxed text-[var(--color-ink)] sm:text-sm"
        >
          {renderInlineMarkdown(line.slice(2))}
        </blockquote>,
      );
      i += 1;
      continue;
    }

    if (line.trim().startsWith("- ")) {
      const items: string[] = [];
      while (i < lines.length && (lines[i] ?? "").trim().startsWith("- ")) {
        items.push((lines[i] ?? "").trim().slice(2));
        i += 1;
      }
      elements.push(
        <ul key={`ul-${i}`} className="my-3 space-y-1.5 pl-4">
          {items.map((item, idx) => (
            <li key={idx} className="flex gap-2 text-xs leading-relaxed text-[var(--color-ink-muted)] sm:text-sm">
              <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--color-accent)]" />
              <span>{renderInlineMarkdown(item)}</span>
            </li>
          ))}
        </ul>,
      );
      continue;
    }

    if (/^\d+\.\s/.test(line.trim())) {
      const items: string[] = [];
      while (i < lines.length && /^\d+\.\s/.test((lines[i] ?? "").trim())) {
        items.push((lines[i] ?? "").trim().replace(/^\d+\.\s/, ""));
        i += 1;
      }
      elements.push(
        <ol key={`ol-${i}`} className="my-3 list-decimal space-y-1.5 pl-5 text-xs leading-relaxed text-[var(--color-ink-muted)] sm:text-sm">
          {items.map((item, idx) => (
            <li key={idx}>{renderInlineMarkdown(item)}</li>
          ))}
        </ol>,
      );
      continue;
    }

    if (line.trim() === "") {
      i += 1;
      continue;
    }

    elements.push(
      <p key={`p-${i}`} className="my-2.5 text-xs leading-relaxed text-[var(--color-ink-muted)] sm:text-sm">
        {renderInlineMarkdown(line)}
      </p>,
    );
    i += 1;
  }

  return <div>{elements}</div>;
}

const STREAM_FRAMES = [
  { type: "RUN_STARTED", detail: '{ "threadId": "hr-fast-track", "runId": "run_091" }' },
  { type: "TOOL_CALL_START", detail: '{ "toolName": "query_engineer_profile", "strict": true }' },
  { type: "STATE_DELTA", detail: '{ "op": "replace", "path": "/matchScore", "value": "98%" }' },
  { type: "A2UI_SURFACE", detail: '{ "surfaceId": "candidate-card", "catalog": ["Card", "Metric", "Button"] }' },
  { type: "RUN_FINISHED", detail: '{ "status": "ok", "latencyMs": 312 }' },
];

function ProtocolSimulator() {
  const [step, setStep] = useState(0);
  const [running, setRunning] = useState(false);

  useEffect(() => {
    if (!running) return;
    if (step >= STREAM_FRAMES.length) {
      return;
    }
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
          <span className="inline-flex items-center gap-1 font-hand text-xs font-semibold text-[var(--color-accent)]">
            <Sparkles size={12} />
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

export function BlogsSection({ posts }: { posts: BlogPost[] }) {
  const [tab, setTab] = useState<"articles" | "lab">("articles");
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const [readProgress, setReadProgress] = useState(0);
  const scrollBodyRef = useRef<HTMLDivElement>(null);
  const { stop, start } = useSmoothScroll();

  const activePost = activeIndex !== null ? posts[activeIndex] ?? null : null;

  useEffect(() => {
    if (activeIndex === null) return;
    stop();
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActiveIndex(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      start();
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [activeIndex, stop, start]);

  const handleScroll = () => {
    const el = scrollBodyRef.current;
    if (!el) return;
    const max = el.scrollHeight - el.clientHeight;
    setReadProgress(max > 0 ? Math.min(100, Math.round((el.scrollTop / max) * 100)) : 0);
  };

  if (posts.length === 0) return null;

  return (
    <section id="blogs" aria-labelledby="blogs-heading" data-gsap-section>
      <TapedCard rotation={-0.3} className="max-lg:!rotate-0">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <SectionHeading
            id="blogs-heading"
            title="Engineering Notes"
            accent="& protocols"
            className="!mb-0"
            trailing={<BookOpen size={18} className="text-[var(--color-accent)]" aria-hidden="true" />}
          />

          <div className="flex items-center gap-1.5" role="tablist" aria-label="Blog view">
            <button
              type="button"
              role="tab"
              aria-selected={tab === "articles"}
              onClick={() => setTab("articles")}
              className={cn(
                "rounded-full border px-3 py-1 text-xs font-medium transition-colors",
                tab === "articles"
                  ? "border-[var(--color-accent)] bg-[var(--color-accent)] text-white"
                  : "border-[var(--color-ink-subtle)]/30 bg-[var(--color-paper-muted)] text-[var(--color-ink-muted)] hover:text-[var(--color-ink)]",
              )}
            >
              Articles ({posts.length})
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={tab === "lab"}
              onClick={() => setTab("lab")}
              className={cn(
                "inline-flex items-center gap-1 rounded-full border px-3 py-1 text-xs font-medium transition-colors",
                tab === "lab"
                  ? "border-[var(--color-accent)] bg-[var(--color-accent)] text-white"
                  : "border-[var(--color-ink-subtle)]/30 bg-[var(--color-paper-muted)] text-[var(--color-ink-muted)] hover:text-[var(--color-ink)]",
              )}
            >
              <Radio size={11} />
              Live AG-UI / A2UI Lab
            </button>
          </div>
        </div>

        {tab === "lab" ? (
          <ProtocolSimulator />
        ) : (
          <div data-gsap-stagger-group className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-3">
            {posts.map((post, idx) => (
              <article
                key={post.slug}
                data-gsap-stagger-item
                data-tilt-card
                className="group flex flex-col justify-between overflow-hidden rounded-[var(--radius-md)] border-2 border-[var(--color-ink-subtle)]/20 bg-[var(--color-paper-muted)]/75 transition-all duration-200 hover:-translate-y-1 hover:border-[var(--color-accent)]/60 hover:shadow-[4px_6px_0_var(--color-shadow)]"
                style={{ transform: `rotate(${idx === 1 ? 0.5 : -0.5}deg)` }}
              >
                <div>
                  <button
                    type="button"
                    onClick={() => {
                      setReadProgress(0);
                      setActiveIndex(idx);
                    }}
                    className="block aspect-[32/11] w-full overflow-hidden border-b border-[var(--color-ink-subtle)]/15 text-left"
                    aria-label={`Read ${post.title}`}
                  >
                    <BlogCoverSvg slug={post.slug} />
                  </button>

                  <div className="p-4 pb-2">
                    <div className="mb-2 flex items-center justify-between gap-2">
                      <span className="rounded-full bg-[var(--color-accent)]/12 px-2.5 py-0.5 font-hand text-xs font-semibold text-[var(--color-accent)]">
                        {post.tag}
                      </span>
                      <span className="inline-flex items-center gap-1 text-[10px] text-[var(--color-ink-subtle)]">
                        <Clock size={10} aria-hidden="true" />
                        {post.readTime}
                      </span>
                    </div>

                    <h3 className="text-sm font-bold leading-snug text-[var(--color-ink)] transition-colors group-hover:text-[var(--color-accent)] sm:text-base">
                      {post.title}
                    </h3>

                    <p className="mt-2 text-xs leading-relaxed text-[var(--color-ink-muted)]">
                      {post.summary}
                    </p>
                  </div>
                </div>

                <div className="mx-4 mt-2 flex items-center justify-between border-t border-[var(--color-ink-subtle)]/15 py-3">
                  <span className="inline-flex items-center gap-1 text-[11px] text-[var(--color-ink-subtle)]">
                    <Calendar size={11} aria-hidden="true" />
                    {post.date}
                  </span>
                  <button
                    type="button"
                    onClick={() => {
                      setReadProgress(0);
                      setActiveIndex(idx);
                    }}
                    className="inline-flex items-center gap-1 rounded-full bg-[var(--color-paper)] px-3 py-1 text-xs font-semibold text-[var(--color-ink)] shadow-[1px_2px_0_var(--color-shadow)] transition-colors group-hover:bg-[var(--color-accent)] group-hover:text-white"
                  >
                    Read article
                  </button>
                </div>
              </article>
            ))}
          </div>
        )}
      </TapedCard>

      {activePost && activeIndex !== null && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label={activePost.title}
          onClick={() => setActiveIndex(null)}
        >
          <div
            className="relative flex max-h-[88vh] w-full max-w-2xl flex-col overflow-hidden rounded-[var(--radius-lg)] border-4 border-[var(--color-sticker-outline)] bg-[var(--color-paper)] shadow-[0_24px_60px_rgba(0,0,0,0.6)]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="h-1 w-full bg-[var(--color-paper-muted)]">
              <div
                className="h-full bg-[var(--color-accent)] transition-[width] duration-150"
                style={{ width: `${readProgress}%` }}
              />
            </div>

            <div className="flex items-start justify-between gap-3 border-b border-[var(--color-ink-subtle)]/15 px-5 py-4">
              <div>
                <div className="flex flex-wrap items-center gap-2 text-xs text-[var(--color-ink-muted)]">
                  <span className="rounded-full bg-[var(--color-accent)]/12 px-2 py-0.5 font-hand font-semibold text-[var(--color-accent)]">
                    {activePost.tag}
                  </span>
                  <span>{activePost.date}</span>
                  <span>·</span>
                  <span>{activePost.readTime}</span>
                </div>
                <h3 className="mt-1 text-base font-bold text-[var(--color-ink)] sm:text-lg">
                  {activePost.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setActiveIndex(null)}
                aria-label="Close article"
                className="rounded-full p-1 text-[var(--color-ink-muted)] hover:bg-[var(--color-paper-muted)] hover:text-[var(--color-ink)]"
              >
                <X size={18} />
              </button>
            </div>

            <div
              ref={scrollBodyRef}
              data-lenis-prevent
              onScroll={handleScroll}
              className="flex-1 overflow-y-auto px-5 py-4 sm:px-6"
            >
              <MarkdownBody content={activePost.content} />
            </div>

            <div className="flex items-center justify-between border-t border-[var(--color-ink-subtle)]/15 bg-[var(--color-paper-muted)]/60 px-5 py-2.5 text-xs">
              <button
                type="button"
                disabled={activeIndex === 0}
                onClick={() => {
                  setReadProgress(0);
                  if (scrollBodyRef.current) scrollBodyRef.current.scrollTop = 0;
                  setActiveIndex((prev) => (prev !== null ? Math.max(0, prev - 1) : 0));
                }}
                className="inline-flex items-center gap-1 font-medium text-[var(--color-ink)] hover:text-[var(--color-accent)] disabled:opacity-35"
              >
                <ChevronLeft size={14} />
                Previous note
              </button>
              <span className="font-mono text-[11px] text-[var(--color-ink-subtle)]">
                {activeIndex + 1} / {posts.length}
              </span>
              <button
                type="button"
                disabled={activeIndex >= posts.length - 1}
                onClick={() => {
                  setReadProgress(0);
                  if (scrollBodyRef.current) scrollBodyRef.current.scrollTop = 0;
                  setActiveIndex((prev) => (prev !== null ? Math.min(posts.length - 1, prev + 1) : 0));
                }}
                className="inline-flex items-center gap-1 font-medium text-[var(--color-ink)] hover:text-[var(--color-accent)] disabled:opacity-35"
              >
                Next note
                <ChevronRight size={14} />
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
