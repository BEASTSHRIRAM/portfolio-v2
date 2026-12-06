"use client";

import { useState } from "react";
import { Check, Share2 } from "lucide-react";
import { cn } from "@/lib/utils";

export function ShareArticleButton({
  slug,
  title,
  compact = false,
  className,
}: {
  slug: string;
  title?: string;
  compact?: boolean;
  className?: string;
}) {
  const [copied, setCopied] = useState(false);

  const handleShare = async (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    const url = `${window.location.origin}/blogs/${slug}`;

    if (navigator.share && title && !compact) {
      try {
        await navigator.share({ title, url });
        return;
      } catch {
        // fallback to clipboard
      }
    }

    navigator.clipboard?.writeText(url).catch(() => {});
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1800);
  };

  return (
    <button
      type="button"
      onClick={handleShare}
      title="Copy shareable blog link"
      aria-label={copied ? "Link copied" : "Copy shareable blog link"}
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border border-[var(--color-ink-subtle)]/25 bg-[var(--color-paper)] px-2.5 py-1 text-[11px] font-medium text-[var(--color-ink)] shadow-[1px_2px_0_var(--color-shadow)] transition-colors hover:border-[var(--color-accent)] hover:text-[var(--color-accent)]",
        className,
      )}
    >
      {copied ? (
        <Check size={11} className="text-emerald-600" aria-hidden="true" />
      ) : (
        <Share2 size={11} aria-hidden="true" />
      )}
      <span>{copied ? "Copied!" : compact ? "Share" : "Copy share link"}</span>
    </button>
  );
}
