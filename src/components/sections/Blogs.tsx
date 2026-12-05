"use client";

import { useEffect, useRef, useState } from "react";
import { BookOpen, Calendar, Clock, FileCode2, X } from "lucide-react";
import type { BlogPost } from "@/lib/blogs";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { TapedCard } from "@/components/decor/Decor";

function renderInlineMarkdown(text: string): React.ReactNode[] {
  const tokens = text.split(/(`[^`]+`|\*\*[^*]+\*\*|\*[^*]+\*)/g);
  return tokens.map((token, idx) => {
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

    // Fenced code block
    if (line.trim().startsWith("```")) {
      const lang = line.trim().slice(3).trim() || "code";
      const codeLines: string[] = [];
      i += 1;
      while (i < lines.length && !(lines[i] ?? "").trim().startsWith("```")) {
        codeLines.push(lines[i] ?? "");
        i += 1;
      }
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
          </div>
          <pre className="overflow-x-auto p-3.5 font-mono text-xs leading-relaxed text-emerald-300">
            <code>{codeLines.join("\n")}</code>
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

export function BlogsSection({ posts }: { posts: BlogPost[] }) {
  const [activePost, setActivePost] = useState<BlogPost | null>(null);
  const [readProgress, setReadProgress] = useState(0);
  const scrollBodyRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!activePost) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActivePost(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activePost]);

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
          <span className="font-hand text-xs text-[var(--color-ink-muted)] sm:text-sm">
            Markdown field notes on AG-UI, A2UI & multi-agent systems
          </span>
        </div>

        <div data-gsap-stagger-group className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-3">
          {posts.map((post, idx) => (
            <article
              key={post.slug}
              data-gsap-stagger-item
              className="group flex flex-col justify-between rounded-[var(--radius-md)] border-2 border-[var(--color-ink-subtle)]/20 bg-[var(--color-paper-muted)]/70 p-4 transition-all duration-200 hover:-translate-y-1 hover:border-[var(--color-accent)]/60 hover:shadow-[4px_6px_0_var(--color-shadow)]"
              style={{ transform: `rotate(${idx === 1 ? 0.5 : -0.5}deg)` }}
            >
              <div>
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

              <div className="mt-4 flex items-center justify-between border-t border-[var(--color-ink-subtle)]/15 pt-3">
                <span className="inline-flex items-center gap-1 text-[11px] text-[var(--color-ink-subtle)]">
                  <Calendar size={11} aria-hidden="true" />
                  {post.date}
                </span>
                <button
                  type="button"
                  onClick={() => {
                    setReadProgress(0);
                    setActivePost(post);
                  }}
                  className="inline-flex items-center gap-1 rounded-full bg-[var(--color-paper)] px-3 py-1 text-xs font-semibold text-[var(--color-ink)] shadow-[1px_2px_0_var(--color-shadow)] transition-colors group-hover:bg-[var(--color-accent)] group-hover:text-white"
                >
                  Read article
                </button>
              </div>
            </article>
          ))}
        </div>
      </TapedCard>

      {activePost && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label={activePost.title}
          onClick={() => setActivePost(null)}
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
                onClick={() => setActivePost(null)}
                aria-label="Close article"
                className="rounded-full p-1 text-[var(--color-ink-muted)] hover:bg-[var(--color-paper-muted)] hover:text-[var(--color-ink)]"
              >
                <X size={18} />
              </button>
            </div>

            <div
              ref={scrollBodyRef}
              onScroll={handleScroll}
              className="flex-1 overflow-y-auto px-5 py-4 sm:px-6"
            >
              <MarkdownBody content={activePost.content} />
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
