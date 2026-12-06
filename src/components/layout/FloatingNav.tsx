"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  Briefcase,
  Compass,
  FileText,
  Menu,
  Search,
  Terminal,
  X,
} from "lucide-react";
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
  onOpenRoleFit?: () => void;
  isSubpage?: boolean;
};

export function FloatingNav({
  onOpenTerminal,
  onStartTour,
  onOpenPalette,
  onOpenRoleFit,
  isSubpage = false,
}: FloatingNavProps) {
  const { scrollTo } = useSmoothScroll();
  const [activeId, setActiveId] = useState<string>(isSubpage ? "blogs" : "profile");
  const [menuOpen, setMenuOpen] = useState(false);

  // Dynamic Scroll-Spy across sections on the home page
  useEffect(() => {
    if (isSubpage) return;

    const elements = navSections
      .map((s) => document.getElementById(s.id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveId(visible[0].target.id);
        }
      },
      {
        rootMargin: "-25% 0px -55% 0px",
        threshold: [0.05, 0.25, 0.5],
      },
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [isSubpage]);

  // Close mobile menu on Escape
  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [menuOpen]);

  const activeLabel =
    navSections.find((s) => s.id === activeId)?.label ?? "About";

  const handleSectionClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    sectionId: string,
  ) => {
    setMenuOpen(false);
    track("nav_click", { section_id: sectionId });
    if (isSubpage) return;
    e.preventDefault();
    setActiveId(sectionId);
    scrollTo(`#${sectionId}`);
  };

  return (
    <header className="sticky top-3 z-40 mx-auto mb-[var(--space-xl)] w-full max-w-5xl">
      {/* Desktop & Large Tablet Floating Pill (lg+) */}
      <nav
        aria-label="Primary"
        className="hidden items-center justify-between gap-2 rounded-full border-2 border-[var(--color-on-mat)]/25 bg-[var(--color-mat-deep)]/88 px-2.5 py-1.5 shadow-[4px_5px_0_var(--color-shadow)] backdrop-blur-md lg:flex"
      >
        <div className="flex items-center gap-0.5">
          {navSections.map((section) => {
            const isActive = activeId === section.id;
            const href = isSubpage
              ? section.id === "blogs"
                ? "/blogs"
                : `/#${section.id}`
              : `#${section.id}`;

            return (
              <Link
                key={section.id}
                href={href}
                onClick={(e) => handleSectionClick(e, section.id)}
                className={cn(
                  "shrink-0 rounded-full px-3 py-1.5 text-xs font-medium transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-focus)] xl:text-sm",
                  isActive
                    ? "bg-[var(--color-accent)] text-white shadow-[1px_2px_0_var(--color-shadow)]"
                    : "text-[var(--color-on-mat)]/85 hover:bg-[var(--color-mat)]/75 hover:text-[var(--color-heading-on-mat)]",
                )}
              >
                {section.label}
              </Link>
            );
          })}
        </div>

        <div className="flex items-center gap-1.5">
          <ThemeSwitcher />

          {onOpenPalette && (
            <button
              type="button"
              onClick={onOpenPalette}
              title="Open Command Palette (Ctrl+K)"
              aria-label="Open Command Palette"
              className="inline-flex h-8 shrink-0 items-center gap-1 rounded-full border border-[var(--color-on-mat)]/25 bg-[var(--color-mat)]/60 px-2.5 font-mono text-xs text-[var(--color-on-mat)] transition-colors hover:border-[var(--color-accent-on-mat)] hover:text-white"
            >
              <Search size={12} aria-hidden="true" />
              <span>⌘K</span>
            </button>
          )}

          {onStartTour && (
            <button
              type="button"
              onClick={onStartTour}
              title="Launch 45-second Hiring Manager Guided Tour"
              aria-label="Launch guided portfolio tour"
              className="inline-flex h-8 shrink-0 items-center gap-1 rounded-full border border-[var(--color-accent-on-mat)]/50 bg-[var(--color-accent)]/20 px-2.5 text-xs font-semibold text-[var(--color-accent-on-mat)] transition-colors hover:bg-[var(--color-accent)] hover:text-white"
            >
              <Compass size={12} aria-hidden="true" />
              <span>Tour</span>
            </button>
          )}

          {onOpenTerminal && (
            <button
              type="button"
              onClick={onOpenTerminal}
              title="Open interactive portfolio terminal"
              aria-label="Open interactive portfolio terminal"
              className="inline-flex h-8 shrink-0 items-center gap-1 rounded-full border border-[var(--color-on-mat)]/25 bg-[var(--color-mat)]/60 px-2.5 font-mono text-xs font-medium text-[var(--color-on-mat)] transition-colors hover:border-[var(--color-accent-secondary)] hover:text-white"
            >
              <Terminal size={12} className="text-[var(--color-accent-secondary)]" aria-hidden="true" />
              <span>zsh</span>
            </button>
          )}

          <a
            href={resumeLink}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => track("resume_nav_clicked")}
            className="inline-flex h-8 shrink-0 items-center gap-1 rounded-full border border-[var(--color-on-mat)]/25 bg-[var(--color-mat)]/60 px-2.5 text-xs font-medium text-[var(--color-on-mat)] transition-colors hover:border-[var(--color-accent-on-mat)] hover:text-white"
          >
            <FileText size={12} aria-hidden="true" />
            <span>Resume</span>
          </a>

          <LinkPreview
            href={connectLink}
            title="Email Sriram"
            description="shrikulk20@gmail.com"
            onClick={() => track("connect_link_clicked")}
            className={cn(buttonVariants({ size: "sm" }), "h-8 shrink-0 px-3.5 text-xs")}
          >
            Connect
          </LinkPreview>
        </div>
      </nav>

      {/* Mobile & Tablet Dynamic Header Bar (< lg) */}
      <nav
        aria-label="Mobile and tablet navigation"
        className="flex items-center justify-between gap-2 rounded-2xl border-2 border-[var(--color-on-mat)]/25 bg-[var(--color-mat-deep)]/90 px-3 py-2 shadow-[3px_4px_0_var(--color-shadow)] backdrop-blur-md lg:hidden"
      >
        <Link
          href={isSubpage ? "/" : "#profile"}
          onClick={(e) => {
            if (!isSubpage) {
              e.preventDefault();
              scrollTo("#profile");
            }
          }}
          className="flex min-w-0 items-center gap-2"
        >
          <Image
            src="/assets/sriram-pp.webp"
            alt="Sriram Kulkarni"
            width={28}
            height={28}
            sizes="28px"
            className="h-7 w-7 shrink-0 rounded-full border border-[var(--color-sticker-outline)] object-cover object-top"
          />
          <div className="flex min-w-0 items-center gap-1.5">
            <span className="text-xs font-bold tracking-tight text-[var(--color-heading-on-mat)]">
              SK
            </span>
            <span className="text-[var(--color-on-mat)]/40" aria-hidden="true">
              /
            </span>
            <span className="truncate rounded-full bg-[var(--color-accent)]/20 px-2 py-0.5 font-hand text-xs font-semibold text-[var(--color-accent-on-mat)]">
              {activeLabel}
            </span>
          </div>
        </Link>

        {/* Tablet quick links (hidden on phones, visible on md..lg) */}
        <div className="hidden items-center gap-1 md:flex">
          {navSections.map((section) => {
            const isActive = activeId === section.id;
            const href = isSubpage
              ? section.id === "blogs"
                ? "/blogs"
                : `/#${section.id}`
              : `#${section.id}`;
            return (
              <Link
                key={section.id}
                href={href}
                onClick={(e) => handleSectionClick(e, section.id)}
                className={cn(
                  "rounded-full px-2.5 py-1 text-xs font-medium transition-colors",
                  isActive
                    ? "bg-[var(--color-accent)] text-white"
                    : "text-[var(--color-on-mat)]/80 hover:text-white",
                )}
              >
                {section.label}
              </Link>
            );
          })}
        </div>

        <div className="flex shrink-0 items-center gap-1.5">
          {onStartTour && (
            <button
              type="button"
              onClick={onStartTour}
              aria-label="Start guided portfolio tour"
              className="inline-flex h-8 items-center gap-1 rounded-full bg-[var(--color-accent)] px-2.5 text-xs font-semibold text-white shadow-[1px_2px_0_var(--color-shadow)]"
            >
              <Compass size={12} aria-hidden="true" />
              <span>Tour</span>
            </button>
          )}

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[var(--color-on-mat)]/30 bg-[var(--color-mat)]/70 text-[var(--color-on-mat)] hover:border-[var(--color-accent-on-mat)] hover:text-white"
          >
            {menuOpen ? <X size={16} /> : <Menu size={16} />}
          </button>
        </div>
      </nav>

      {/* Expandable Mobile / Tablet Drawer */}
      {menuOpen && (
        <div className="mt-2 rounded-2xl border-2 border-[var(--color-on-mat)]/25 bg-[var(--color-mat-deep)]/95 p-3.5 text-[var(--color-on-mat)] shadow-[4px_8px_24px_var(--color-shadow)] backdrop-blur-md lg:hidden">
          <div className="grid grid-cols-2 gap-1.5 sm:grid-cols-3 md:hidden">
            {navSections.map((section) => {
              const isActive = activeId === section.id;
              const href = isSubpage
                ? section.id === "blogs"
                  ? "/blogs"
                  : `/#${section.id}`
                : `#${section.id}`;
              return (
                <Link
                  key={section.id}
                  href={href}
                  onClick={(e) => handleSectionClick(e, section.id)}
                  className={cn(
                    "rounded-xl px-3 py-2 text-xs font-medium transition-colors",
                    isActive
                      ? "bg-[var(--color-accent)] text-white"
                      : "bg-[var(--color-mat)]/60 text-[var(--color-on-mat)] hover:bg-[var(--color-mat)]",
                  )}
                >
                  {section.label}
                </Link>
              );
            })}
          </div>

          <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-[var(--color-on-mat)]/15 pt-3 md:mt-0 md:border-t-0 md:pt-0">
            <div className="flex flex-wrap items-center gap-1.5">
              <ThemeSwitcher />

              {onOpenPalette && (
                <button
                  type="button"
                  onClick={() => {
                    setMenuOpen(false);
                    onOpenPalette();
                  }}
                  className="inline-flex h-8 items-center gap-1 rounded-full border border-[var(--color-on-mat)]/25 bg-[var(--color-mat)]/60 px-2.5 font-mono text-xs text-[var(--color-on-mat)]"
                >
                  <Search size={12} />
                  <span>Search</span>
                </button>
              )}

              {onOpenRoleFit && (
                <button
                  type="button"
                  onClick={() => {
                    setMenuOpen(false);
                    onOpenRoleFit();
                  }}
                  className="inline-flex h-8 items-center gap-1 rounded-full border border-[var(--color-on-mat)]/25 bg-[var(--color-mat)]/60 px-2.5 text-xs text-[var(--color-on-mat)]"
                >
                  <Briefcase size={12} className="text-[var(--color-accent-on-mat)]" />
                  <span>Role Match</span>
                </button>
              )}

              {onOpenTerminal && (
                <button
                  type="button"
                  onClick={() => {
                    setMenuOpen(false);
                    onOpenTerminal();
                  }}
                  className="inline-flex h-8 items-center gap-1 rounded-full border border-[var(--color-on-mat)]/25 bg-[var(--color-mat)]/60 px-2.5 font-mono text-xs text-[var(--color-on-mat)]"
                >
                  <Terminal size={12} className="text-[var(--color-accent-secondary)]" />
                  <span>zsh</span>
                </button>
              )}
            </div>

            <div className="flex items-center gap-2">
              <a
                href={resumeLink}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMenuOpen(false)}
                className="inline-flex h-8 items-center gap-1 rounded-full border border-[var(--color-on-mat)]/25 bg-[var(--color-mat)]/60 px-3 text-xs font-medium text-[var(--color-on-mat)]"
              >
                <FileText size={12} />
                <span>Resume</span>
              </a>
              <a
                href={connectLink}
                onClick={() => setMenuOpen(false)}
                className={cn(buttonVariants({ size: "sm" }), "h-8 px-3.5 text-xs")}
              >
                Connect
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
