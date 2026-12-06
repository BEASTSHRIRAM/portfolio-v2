"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, BookOpen, Calendar, Clock, Radio } from "lucide-react";
import type { BlogPost } from "@/lib/blogs";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { TapedCard } from "@/components/decor/Decor";
import { BlogCoverSvg } from "@/components/blog/BlogCoverArt";
import { ShareArticleButton } from "@/components/blog/ShareArticleButton";
import { ProtocolSimulator } from "@/components/blog/BlogProtocolLab";
import { cn } from "@/lib/utils";

export function BlogsSection({ posts }: { posts: BlogPost[] }) {
  const [tab, setTab] = useState<"articles" | "lab">("articles");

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

          <div className="flex flex-wrap items-center gap-1.5">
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

            <Link
              href="/blogs"
              className="inline-flex items-center gap-1 rounded-full border border-[var(--color-ink-subtle)]/25 bg-[var(--color-paper-muted)] px-3 py-1 text-xs font-semibold text-[var(--color-ink)] transition-colors hover:border-[var(--color-accent)] hover:text-[var(--color-accent)]"
            >
              <span>All notes</span>
              <ArrowRight size={11} aria-hidden="true" />
            </Link>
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
                  <Link
                    href={`/blogs/${post.slug}`}
                    className="block aspect-[32/11] w-full overflow-hidden border-b border-[var(--color-ink-subtle)]/15"
                    aria-label={`Read ${post.title}`}
                  >
                    <BlogCoverSvg slug={post.slug} />
                  </Link>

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

                    <Link href={`/blogs/${post.slug}`} className="block">
                      <h3 className="text-sm font-bold leading-snug text-[var(--color-ink)] transition-colors group-hover:text-[var(--color-accent)] sm:text-base">
                        {post.title}
                      </h3>
                    </Link>

                    <p className="mt-2 text-xs leading-relaxed text-[var(--color-ink-muted)]">
                      {post.summary}
                    </p>
                  </div>
                </div>

                <div className="mx-4 mt-2 flex items-center justify-between gap-2 border-t border-[var(--color-ink-subtle)]/15 py-3">
                  <span className="inline-flex items-center gap-1 text-[11px] text-[var(--color-ink-subtle)]">
                    <Calendar size={11} aria-hidden="true" />
                    {post.date}
                  </span>
                  <div className="flex items-center gap-1.5">
                    <ShareArticleButton slug={post.slug} title={post.title} compact />
                    <Link
                      href={`/blogs/${post.slug}`}
                      className="inline-flex items-center gap-1 rounded-full bg-[var(--color-paper)] px-3 py-1 text-xs font-semibold text-[var(--color-ink)] shadow-[1px_2px_0_var(--color-shadow)] transition-colors group-hover:bg-[var(--color-accent)] group-hover:text-white"
                    >
                      <span>Read</span>
                      <ArrowRight size={11} aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </TapedCard>
    </section>
  );
}
