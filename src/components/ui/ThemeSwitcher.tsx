"use client";

import { useEffect, useSyncExternalStore } from "react";
import { Palette } from "lucide-react";
import { cn } from "@/lib/utils";

export type WorkbenchTheme = "blueprint" | "forest" | "obsidian";

const THEMES: { id: WorkbenchTheme; label: string; swatch: string }[] = [
  { id: "blueprint", label: "Blueprint", swatch: "oklch(28% 0.06 242)" },
  { id: "forest", label: "Forest Mat", swatch: "oklch(38% 0.08 158)" },
  { id: "obsidian", label: "Obsidian", swatch: "oklch(22% 0.03 285)" },
];

const STORAGE_KEY = "portfolio-workbench-theme";
const THEME_EVENT = "workbench-theme-change";

function isWorkbenchTheme(value: string | null): value is WorkbenchTheme {
  return value !== null && THEMES.some((t) => t.id === value);
}

function getStoredTheme(): WorkbenchTheme {
  if (typeof window === "undefined") return "blueprint";
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    return isWorkbenchTheme(saved) ? saved : "blueprint";
  } catch {
    return "blueprint";
  }
}

function subscribeTheme(onStoreChange: () => void) {
  window.addEventListener(THEME_EVENT, onStoreChange);
  window.addEventListener("storage", onStoreChange);
  return () => {
    window.removeEventListener(THEME_EVENT, onStoreChange);
    window.removeEventListener("storage", onStoreChange);
  };
}

export function applyWorkbenchTheme(theme: WorkbenchTheme) {
  document.documentElement.setAttribute("data-theme", theme);
  try {
    localStorage.setItem(STORAGE_KEY, theme);
  } catch {
    // ignore storage restrictions
  }
  window.dispatchEvent(new Event(THEME_EVENT));
}

export function ThemeSwitcher({ className }: { className?: string }) {
  const theme = useSyncExternalStore<WorkbenchTheme>(
    subscribeTheme,
    getStoredTheme,
    () => "blueprint",
  );

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
  }, [theme]);

  const cycleTheme = () => {
    const idx = THEMES.findIndex((t) => t.id === theme);
    const next = THEMES[(idx + 1) % THEMES.length]!;
    applyWorkbenchTheme(next.id);
  };

  const current = THEMES.find((t) => t.id === theme) ?? THEMES[0]!;

  return (
    <button
      type="button"
      onClick={cycleTheme}
      title={`Switch workbench theme (current: ${current.label})`}
      aria-label={`Switch workbench theme, current ${current.label}`}
      className={cn(
        "inline-flex h-7 shrink-0 items-center gap-1.5 rounded-full border border-[var(--color-on-mat)]/25 bg-[var(--color-mat-deep)]/65 px-2 text-[11px] font-medium text-[var(--color-on-mat)] transition-colors hover:border-[var(--color-accent-on-mat)] hover:text-[var(--color-heading-on-mat)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-focus)] sm:h-8 sm:px-2.5 sm:text-xs",
        className,
      )}
    >
      <span
        className="h-2.5 w-2.5 rounded-full border border-white/60"
        style={{ background: current.swatch }}
        aria-hidden="true"
      />
      <Palette size={13} className="hidden sm:inline" aria-hidden="true" />
      <span className="hidden md:inline">{current.label}</span>
    </button>
  );
}
