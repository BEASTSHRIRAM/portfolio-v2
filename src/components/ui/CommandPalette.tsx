"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import {
  BookOpen,
  Briefcase,
  Compass,
  FileText,
  Layers,
  Palette,
  Search,
  Terminal,
  X,
} from "lucide-react";
import { navSections, projects, resumeLink } from "@/data/portfolio";
import type { BlogPost } from "@/lib/blogs";
import { useSmoothScroll } from "@/components/motion/GsapChoreography";
import { applyWorkbenchTheme, type WorkbenchTheme } from "@/components/ui/ThemeSwitcher";

type CommandItem = {
  id: string;
  group: string;
  label: string;
  subtitle: string;
  icon: React.ReactNode;
  run: () => void;
};

type CommandPaletteProps = {
  open: boolean;
  onClose: () => void;
  onOpenTerminal: () => void;
  onStartTour: () => void;
  onOpenRoleFit: () => void;
  blogs: BlogPost[];
};

export function CommandPalette({
  open,
  onClose,
  onOpenTerminal,
  onStartTour,
  onOpenRoleFit,
  blogs,
}: CommandPaletteProps) {
  const [query, setQuery] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);
  const router = useRouter();
  const { scrollTo, stop, start } = useSmoothScroll();

  useEffect(() => {
    if (!open) return;
    stop();
    const timer = window.setTimeout(() => inputRef.current?.focus(), 30);
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      start();
      window.clearTimeout(timer);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open, onClose, stop, start]);

  const items: CommandItem[] = useMemo(() => {
    const actions: CommandItem[] = [
      {
        id: "act-tour",
        group: "Quick Actions",
        label: "Start 45s Guided Portfolio Tour",
        subtitle: "Auto-scroll spotlight across awards, experience, and rope projects",
        icon: <Compass size={14} className="text-[var(--color-accent)]" />,
        run: () => {
          onClose();
          onStartTour();
        },
      },
      {
        id: "act-role",
        group: "Quick Actions",
        label: "Open Hiring Manager Role-Fit Scanner",
        subtitle: "Match Sriram's projects, OSS PRs & certs against role skills",
        icon: <Briefcase size={14} className="text-[var(--color-accent)]" />,
        run: () => {
          onClose();
          onOpenRoleFit();
        },
      },
      {
        id: "act-term",
        group: "Quick Actions",
        label: "Open Interactive Terminal (zsh ~)",
        subtitle: "Inspect portfolio via CLI commands",
        icon: <Terminal size={14} className="text-emerald-500" />,
        run: () => {
          onClose();
          onOpenTerminal();
        },
      },
      {
        id: "act-resume",
        group: "Quick Actions",
        label: "Open Resume3.pdf",
        subtitle: "View or download Sriram Kulkarni's full resume",
        icon: <FileText size={14} className="text-[var(--color-accent)]" />,
        run: () => {
          window.open(resumeLink, "_blank", "noopener,noreferrer");
          onClose();
        },
      },
      ...(["obsidian", "blueprint", "forest"] as WorkbenchTheme[]).map((t) => ({
        id: `theme-${t}`,
        group: "Themes",
        label: `Switch Theme: ${t[0]!.toUpperCase()}${t.slice(1)}`,
        subtitle: "Update workbench surface palette",
        icon: <Palette size={14} className="text-[var(--color-accent-secondary)]" />,
        run: () => {
          applyWorkbenchTheme(t);
          onClose();
        },
      })),
    ];

    const sections: CommandItem[] = navSections.map((sec) => ({
      id: `sec-${sec.id}`,
      group: "Sections",
      label: `Jump to ${sec.label}`,
      subtitle: `#${sec.id}`,
      icon: <Layers size={14} />,
      run: () => {
        onClose();
        scrollTo(`#${sec.id}`);
      },
    }));

    const projectItems: CommandItem[] = projects.map((p) => ({
      id: `proj-${p.id}`,
      group: "Projects",
      label: p.title,
      subtitle: p.tagline,
      icon: <Layers size={14} className="text-[var(--color-accent)]" />,
      run: () => {
        onClose();
        if (p.github) window.open(p.github, "_blank", "noopener,noreferrer");
        else scrollTo("#projects");
      },
    }));

    const blogItems: CommandItem[] = blogs.map((b) => ({
      id: `blog-${b.slug}`,
      group: "Engineering Notes",
      label: b.title,
      subtitle: `${b.tag} · ${b.readTime}`,
      icon: <BookOpen size={14} className="text-[var(--color-accent)]" />,
      run: () => {
        onClose();
        router.push(`/blogs/${b.slug}`);
      },
    }));

    return [...actions, ...sections, ...blogItems, ...projectItems];
  }, [blogs, onClose, onOpenRoleFit, onOpenTerminal, onStartTour, router, scrollTo]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items.slice(0, 12);
    return items.filter(
      (item) =>
        item.label.toLowerCase().includes(q) ||
        item.subtitle.toLowerCase().includes(q) ||
        item.group.toLowerCase().includes(q),
    );
  }, [items, query]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-black/75 px-4 pt-20 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label="Command palette"
      onClick={onClose}
    >
      <div
        data-lenis-prevent
        className="w-full max-w-xl overflow-hidden rounded-[var(--radius-lg)] border-4 border-[var(--color-sticker-outline)] bg-[var(--color-paper)] shadow-[0_24px_60px_rgba(0,0,0,0.65)]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-2 border-b border-[var(--color-ink-subtle)]/20 px-4 py-3">
          <Search size={16} className="shrink-0 text-[var(--color-accent)]" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search projects, blogs, actions, or themes..."
            className="min-w-0 flex-1 bg-transparent text-sm text-[var(--color-ink)] placeholder-[var(--color-ink-subtle)] outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close command palette"
            className="rounded p-1 text-[var(--color-ink-muted)] hover:bg-[var(--color-paper-muted)]"
          >
            <X size={16} />
          </button>
        </div>

        <div className="max-h-80 overflow-y-auto p-2">
          {filtered.length === 0 ? (
            <p className="p-4 text-center text-xs text-[var(--color-ink-muted)]">
              No matching commands or projects.
            </p>
          ) : (
            filtered.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={item.run}
                className="flex w-full items-center gap-3 rounded-[var(--radius-md)] px-3 py-2 text-left transition-colors hover:bg-[var(--color-paper-muted)]"
              >
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md bg-[var(--color-paper-muted)] text-[var(--color-ink)]">
                  {item.icon}
                </span>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-xs font-semibold text-[var(--color-ink)]">
                    {item.label}
                  </p>
                  <p className="truncate text-[11px] text-[var(--color-ink-muted)]">
                    {item.subtitle}
                  </p>
                </div>
                <span className="shrink-0 rounded bg-[var(--color-paper-muted)] px-1.5 py-0.5 text-[10px] font-medium text-[var(--color-ink-subtle)]">
                  {item.group}
                </span>
              </button>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
