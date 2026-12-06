import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, Calendar, Clock } from "lucide-react";
import { getAllBlogs, getBlogBySlug } from "@/lib/blogs";
import { siteConfig } from "@/data/portfolio";
import { CanvasBackground } from "@/components/canvas/CanvasBackground";
import { FloatingNav } from "@/components/layout/FloatingNav";
import { Footer } from "@/components/layout/Footer";
import { GsapChoreography } from "@/components/motion/GsapChoreography";
import { SoundProvider } from "@/components/sound/SoundProvider";
import { XactoProvider } from "@/components/decor/XactoProvider";
import { TapedCard } from "@/components/decor/Decor";
import { BlogCoverSvg } from "@/components/blog/BlogCoverArt";
import { MarkdownBody } from "@/components/blog/MarkdownRenderer";
import { ShareArticleButton } from "@/components/blog/ShareArticleButton";

export function generateStaticParams() {
  return getAllBlogs().map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = getBlogBySlug(slug);
  if (!post) {
    return { title: "Article Not Found" };
  }

  return {
    title: post.title,
    description: post.summary,
    openGraph: {
      title: `${post.title} | ${siteConfig.name}`,
      description: post.summary,
      type: "article",
      publishedTime: post.date,
    },
    twitter: {
      card: "summary_large_image",
      title: post.title,
      description: post.summary,
    },
  };
}

export default async function BlogDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const posts = getAllBlogs();
  const index = posts.findIndex((p) => p.slug === slug);
  const post = index >= 0 ? posts[index] : null;

  if (!post) {
    notFound();
  }

  const prevPost = index > 0 ? posts[index - 1] : null;
  const nextPost = index < posts.length - 1 ? posts[index + 1] : null;

  return (
    <SoundProvider>
      <XactoProvider>
        <GsapChoreography>
          <CanvasBackground />
          <div className="relative z-10 mx-auto min-h-screen w-full max-w-[var(--content-max-canvas)] px-4 py-6 sm:px-6">
            <FloatingNav isSubpage />

            <main className="mx-auto max-w-3xl">
              <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-3 text-xs font-medium text-[var(--color-on-mat)]/85">
                  <Link
                    href="/blogs"
                    className="inline-flex items-center gap-1.5 hover:text-[var(--color-accent-on-mat)]"
                  >
                    <ArrowLeft size={13} />
                    All Engineering Notes
                  </Link>
                  <span className="text-[var(--color-on-mat)]/40">/</span>
                  <Link href="/" className="hover:text-[var(--color-accent-on-mat)]">
                    Portfolio
                  </Link>
                </div>

                <ShareArticleButton slug={post.slug} title={post.title} />
              </div>

              <TapedCard rotation={0} className="[&>div]:p-5 sm:[&>div]:p-8">
                <div className="mb-5 overflow-hidden rounded-[var(--radius-md)] border border-[var(--color-ink-subtle)]/20">
                  <BlogCoverSvg slug={post.slug} />
                </div>

                <div className="mb-4 flex flex-wrap items-center gap-3 text-xs text-[var(--color-ink-muted)]">
                  <span className="rounded-full bg-[var(--color-accent)]/12 px-2.5 py-0.5 font-hand font-semibold text-[var(--color-accent)]">
                    {post.tag}
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <Calendar size={12} />
                    {post.date}
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <Clock size={12} />
                    {post.readTime}
                  </span>
                </div>

                <MarkdownBody content={post.content} />

                <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-[var(--color-ink-subtle)]/20 pt-5">
                  <span className="text-xs text-[var(--color-ink-muted)]">
                    Written by <strong className="text-[var(--color-ink)]">{siteConfig.name}</strong>
                  </span>
                  <ShareArticleButton slug={post.slug} title={post.title} />
                </div>
              </TapedCard>

              <nav
                aria-label="More articles"
                className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2"
              >
                {prevPost ? (
                  <Link
                    href={`/blogs/${prevPost.slug}`}
                    className="rounded-[var(--radius-lg)] border-2 border-[var(--color-on-mat)]/20 bg-[var(--color-mat-deep)]/85 p-4 text-[var(--color-on-mat)] transition-colors hover:border-[var(--color-accent-on-mat)]"
                  >
                    <span className="inline-flex items-center gap-1 text-[11px] text-[var(--color-accent-on-mat)]">
                      <ArrowLeft size={11} /> Previous note
                    </span>
                    <p className="mt-1 text-sm font-semibold text-[var(--color-heading-on-mat)]">
                      {prevPost.title}
                    </p>
                  </Link>
                ) : (
                  <div />
                )}

                {nextPost && (
                  <Link
                    href={`/blogs/${nextPost.slug}`}
                    className="rounded-[var(--radius-lg)] border-2 border-[var(--color-on-mat)]/20 bg-[var(--color-mat-deep)]/85 p-4 text-right text-[var(--color-on-mat)] transition-colors hover:border-[var(--color-accent-on-mat)]"
                  >
                    <span className="inline-flex items-center justify-end gap-1 text-[11px] text-[var(--color-accent-on-mat)]">
                      Next note <ArrowRight size={11} />
                    </span>
                    <p className="mt-1 text-sm font-semibold text-[var(--color-heading-on-mat)]">
                      {nextPost.title}
                    </p>
                  </Link>
                )}
              </nav>
            </main>

            <Footer />
          </div>
        </GsapChoreography>
      </XactoProvider>
    </SoundProvider>
  );
}
