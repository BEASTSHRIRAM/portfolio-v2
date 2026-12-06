import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowRight, BookOpen, Calendar, Clock } from "lucide-react";
import { getAllBlogs } from "@/lib/blogs";
import { CanvasBackground } from "@/components/canvas/CanvasBackground";
import { FloatingNav } from "@/components/layout/FloatingNav";
import { Footer } from "@/components/layout/Footer";
import { GsapChoreography } from "@/components/motion/GsapChoreography";
import { SoundProvider } from "@/components/sound/SoundProvider";
import { XactoProvider } from "@/components/decor/XactoProvider";
import { TapedCard } from "@/components/decor/Decor";
import { BlogCoverSvg } from "@/components/blog/BlogCoverArt";
import { ShareArticleButton } from "@/components/blog/ShareArticleButton";
import { ProtocolSimulator } from "@/components/blog/BlogProtocolLab";

export const metadata: Metadata = {
  title: "Engineering Notes & Protocols",
  description:
    "Technical field notes by Sriram Kulkarni on AG-UI, Google A2UI, multi-agent systems, and deterministic tool contracts.",
};

export default function BlogsIndexPage() {
  const posts = getAllBlogs();

  return (
    <SoundProvider>
      <XactoProvider>
        <GsapChoreography>
          <CanvasBackground />
          <div className="relative z-10 mx-auto min-h-screen w-full max-w-[var(--content-max-canvas)] px-4 py-6 sm:px-6">
            <FloatingNav isSubpage />

            <main className="mx-auto max-w-5xl space-y-8">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <Link
                    href="/"
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-[var(--color-on-mat)]/80 hover:text-[var(--color-accent-on-mat)]"
                  >
                    <ArrowLeft size={13} />
                    Back to Portfolio
                  </Link>
                  <h1 className="mt-2 flex items-center gap-2 text-2xl font-bold tracking-tight text-[var(--color-heading-on-mat)] sm:text-3xl">
                    <BookOpen size={24} className="text-[var(--color-accent-on-mat)]" aria-hidden="true" />
                    <span>Engineering Notes</span>
                  </h1>
                  <p className="mt-1 font-hand text-base text-[var(--color-accent-on-mat)]">
                    Shareable Markdown notes on agent protocols, schemas &amp; production AI
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
                {posts.map((post, idx) => (
                  <TapedCard
                    key={post.slug}
                    rotation={idx === 1 ? 0.5 : -0.5}
                    className="h-full"
                    bodyClassName="flex h-full flex-col justify-between overflow-hidden !p-0"
                  >
                    <div>
                      <Link
                        href={`/blogs/${post.slug}`}
                        className="block aspect-[32/11] w-full overflow-hidden border-b border-[var(--color-ink-subtle)]/15"
                      >
                        <BlogCoverSvg slug={post.slug} />
                      </Link>
                      <div className="p-4">
                        <div className="mb-2 flex items-center justify-between gap-2">
                          <span className="rounded-full bg-[var(--color-accent)]/12 px-2.5 py-0.5 font-hand text-xs font-semibold text-[var(--color-accent)]">
                            {post.tag}
                          </span>
                          <span className="inline-flex items-center gap-1 text-[11px] text-[var(--color-ink-subtle)]">
                            <Clock size={11} />
                            {post.readTime}
                          </span>
                        </div>
                        <Link href={`/blogs/${post.slug}`}>
                          <h2 className="text-base font-bold leading-snug text-[var(--color-ink)] hover:text-[var(--color-accent)]">
                            {post.title}
                          </h2>
                        </Link>
                        <p className="mt-2 text-xs leading-relaxed text-[var(--color-ink-muted)]">
                          {post.summary}
                        </p>
                      </div>
                    </div>

                    <div className="mx-4 flex items-center justify-between border-t border-[var(--color-ink-subtle)]/15 py-3">
                      <span className="inline-flex items-center gap-1 text-[11px] text-[var(--color-ink-subtle)]">
                        <Calendar size={11} />
                        {post.date}
                      </span>
                      <div className="flex items-center gap-1.5">
                        <ShareArticleButton slug={post.slug} title={post.title} compact />
                        <Link
                          href={`/blogs/${post.slug}`}
                          className="inline-flex items-center gap-1 rounded-full bg-[var(--color-accent)] px-3 py-1 text-xs font-semibold text-white hover:bg-[var(--color-accent-hover)]"
                        >
                          Read
                          <ArrowRight size={11} />
                        </Link>
                      </div>
                    </div>
                  </TapedCard>
                ))}
              </div>

              <TapedCard rotation={0}>
                <h2 className="text-lg font-bold text-[var(--color-ink)]">
                  Interactive Protocol Lab: AG-UI + A2UI
                </h2>
                <p className="mt-1 text-xs text-[var(--color-ink-muted)]">
                  Test how typed agent lifecycle events hydrate declarative native UI surfaces.
                </p>
                <ProtocolSimulator />
              </TapedCard>
            </main>

            <Footer />
          </div>
        </GsapChoreography>
      </XactoProvider>
    </SoundProvider>
  );
}
