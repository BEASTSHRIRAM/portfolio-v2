"use client";

import { Compass, FileText, Search, Terminal } from "lucide-react";
import { connectLink, navSections, resumeLink } from "@/data/portfolio";
import { buttonVariants } from "@/components/ui/button";
import { LinkPreview } from "@/components/ui/LinkPreview";
import { ThemeSwitcher } from "@/components/ui/ThemeSwitcher";
import { useSmoothScroll } from "@/components/motion/GsapChoreography";
import { cn } from "@/lib/utils";
import { track } from "@/lib/analytics";

type FloatingNavProps = {
  onOpenTerminal?: () => void;
  onStartTour?: () => void;
  onOpenPalette?: () => void;
};

export function FloatingNav({ onOpenTerminal, onStartTour, onOpenPalette }: FloatingNavProps) {
  const { scrollTo } = useSmoothScroll();

  return (
    <header className="sticky top-4 z-40 mx-auto mb-[var(--space-xl)] flex w-full justify-center">
      <nav
        aria-label="Primary"
        className="flex max-w-full flex-nowrap items-center justify-center gap-0.5 overflow-x-auto rounded-full border-2 border-[var(--color-on-mat)]/25 bg-[var(--color-mat-deep)]/85 px-1.5 py-1 shadow-[3px_4px_0_var(--color-shadow)] backdrop-blur-md [-ms-overflow-style:none] [scrollbar-width:none] sm:gap-1 sm:px-2.5 sm:py-1.5 [&::-webkit-scrollbar]:hidden"
      >
        {navSections.map((section) => (
          <a
            key={section.id}
            href={`#${section.id}`}
            onClick={(e) => {
              e.preventDefault();
              track("nav_click", { section_id: section.id });
              scrollTo(`#${section.id}`);
            }}
            className="shrink-0 rounded-full px-2 py-1 text-xs font-medium text-[var(--color-on-mat)]/85 transition-colors hover:bg-[var(--color-mat)]/70 hover:text-[var(--color-heading-on-mat)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-focus)] sm:px-3 sm:py-1.5 sm:text-sm"
          >
            {section.label}
          </a>
        ))}

        <div className="mx-0.5 h-4 w-px shrink-0 bg-[var(--color-on-mat)]/20" aria-hidden="true" />

        <ThemeSwitcher />

        {onStartTour && (
          <button
            type="button"
            onClick={onStartTour}
            title="Launch 45-second Hiring Manager Guided Tour"
            aria-label="Launch guided portfolio tour"
            className="inline-flex h-7 shrink-0 items-center gap-1 rounded-full border border-[var(--color-accent-on-mat)]/50 bg-[var(--color-accent)]/20 px-2 text-[11px] font-semibold text-[var(--color-accent-on-mat)] transition-colors hover:bg-[var(--color-accent)] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-focus)] sm:h-8 sm:px-2.5 sm:text-xs"
          >
            <Compass size={12} aria-hidden="true" />
            <span className="hidden md:inline">Tour</span>
          </button>
        )}

        {onOpenPalette && (
          <button
            type="button"
            onClick={onOpenPalette}
            title="Open Command Palette (Ctrl+K)"
            aria-label="Open Command Palette"
            className="inline-flex h-7 shrink-0 items-center gap-1 rounded-full border border-[var(--color-on-mat)]/25 bg-[var(--color-mat)]/60 px-2 font-mono text-[11px] text-[var(--color-on-mat)] transition-colors hover:border-[var(--color-accent-on-mat)] hover:text-white sm:h-8"
          >
            <Search size={11} aria-hidden="true" />
            <span className="hidden lg:inline">⌘K</span>
          </button>
        )}

        {onOpenTerminal && (
          <button
            type="button"
            onClick={onOpenTerminal}
            title="Open interactive portfolio terminal"
            aria-label="Open interactive portfolio terminal"
            className="inline-flex h-7 shrink-0 items-center gap-1 rounded-full border border-[var(--color-on-mat)]/25 bg-[var(--color-mat)]/60 px-2 font-mono text-[11px] font-medium text-[var(--color-on-mat)] transition-colors hover:border-[var(--color-accent-secondary)] hover:text-[var(--color-heading-on-mat)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-focus)] sm:h-8 sm:px-2.5 sm:text-xs"
          >
            <Terminal size={12} className="text-[var(--color-accent-secondary)]" aria-hidden="true" />
            <span className="hidden lg:inline">Terminal</span>
          </button>
        )}

        <a
          href={resumeLink}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => track("resume_nav_clicked")}
          className="inline-flex h-7 shrink-0 items-center gap-1 rounded-full border border-[var(--color-on-mat)]/25 bg-[var(--color-mat)]/60 px-2 text-[11px] font-medium text-[var(--color-on-mat)] transition-colors hover:border-[var(--color-accent-on-mat)] hover:text-[var(--color-heading-on-mat)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-focus)] sm:h-8 sm:px-2.5 sm:text-xs"
        >
          <FileText size={12} aria-hidden="true" />
          <span className="hidden sm:inline">Resume</span>
        </a>

        <LinkPreview
          href={connectLink}
          title="Email Sriram"
          description="shrikulk20@gmail.com"
          onClick={() => track("connect_link_clicked")}
          className={cn(
            buttonVariants({ size: "sm" }),
            "ml-0.5 h-7 shrink-0 px-2.5 text-[11px] sm:ml-1 sm:h-8 sm:px-3 sm:text-xs",
          )}
        >
          Connect
        </LinkPreview>
      </nav>
    </header>
  );
}
