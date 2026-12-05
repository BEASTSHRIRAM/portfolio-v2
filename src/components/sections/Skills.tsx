"use client";

import { createElement, useRef, useState } from "react";
import { skillCategories } from "@/data/portfolio";
import { getStackIcon } from "@/lib/icons";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { TapedCard } from "@/components/decor/Decor";
import { LottieBadge } from "@/components/ui/LottieBadge";
import { cn } from "@/lib/utils";
import gsap from "gsap";

export function SkillsSection() {
  const [activeCategory, setActiveCategory] = useState<string>("all");
  const gridRef = useRef<HTMLDivElement>(null);

  const visibleCategories =
    activeCategory === "all"
      ? skillCategories
      : skillCategories.filter((c) => c.id === activeCategory);

  const handleCategoryChange = (id: string) => {
    setActiveCategory(id);
    if (typeof window !== "undefined" && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      requestAnimationFrame(() => {
        const cards = gridRef.current?.querySelectorAll("[data-skill-card]");
        if (cards && cards.length > 0) {
          gsap.fromTo(
            cards,
            { y: 12, opacity: 0, scale: 0.98 },
            { y: 0, opacity: 1, scale: 1, duration: 0.35, stagger: 0.05, ease: "power2.out", clearProps: "transform" },
          );
        }
      });
    }
  };

  return (
    <section id="skills" aria-labelledby="skills-heading" data-gsap-section>
      <TapedCard rotation={0.35} className="max-lg:!rotate-0">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <SectionHeading
            id="skills-heading"
            title="Technical Arsenal"
            accent="& core CS"
            className="!mb-0"
            trailing={<LottieBadge kind="ai-pulse" size={26} />}
          />

          <div className="flex flex-wrap gap-1.5" role="tablist" aria-label="Filter skill categories">
            <button
              type="button"
              role="tab"
              aria-selected={activeCategory === "all"}
              onClick={() => handleCategoryChange("all")}
              className={cn(
                "rounded-full border px-2.5 py-1 text-xs font-medium transition-colors",
                activeCategory === "all"
                  ? "border-[var(--color-accent)] bg-[var(--color-accent)] text-white"
                  : "border-[var(--color-ink-subtle)]/30 bg-[var(--color-paper-muted)] text-[var(--color-ink-muted)] hover:border-[var(--color-accent)] hover:text-[var(--color-ink)]",
              )}
            >
              All
            </button>
            {skillCategories.map((cat) => (
              <button
                key={cat.id}
                type="button"
                role="tab"
                aria-selected={activeCategory === cat.id}
                onClick={() => handleCategoryChange(cat.id)}
                className={cn(
                  "rounded-full border px-2.5 py-1 text-xs font-medium transition-colors",
                  activeCategory === cat.id
                    ? "border-[var(--color-accent)] bg-[var(--color-accent)] text-white"
                    : "border-[var(--color-ink-subtle)]/30 bg-[var(--color-paper-muted)] text-[var(--color-ink-muted)] hover:border-[var(--color-accent)] hover:text-[var(--color-ink)]",
                )}
              >
                {cat.title.split(",")[0]}
              </button>
            ))}
          </div>
        </div>

        <div
          ref={gridRef}
          data-gsap-stagger-group
          className={cn(
            "mt-5 grid gap-4",
            visibleCategories.length === 1 ? "grid-cols-1" : "grid-cols-1 md:grid-cols-2",
          )}
        >
          {visibleCategories.map((category) => (
            <div
              key={category.id}
              data-skill-card
              data-gsap-stagger-item
              className="rounded-[var(--radius-md)] border border-[var(--color-ink-subtle)]/20 bg-[var(--color-paper-muted)]/65 p-3.5 transition-shadow hover:shadow-[3px_4px_0_var(--color-shadow)]"
            >
              <div className="mb-2.5 flex items-baseline justify-between gap-2">
                <h3 className="text-sm font-semibold text-[var(--color-ink)]">{category.title}</h3>
                <span className="font-hand text-xs" style={{ color: category.accent }}>
                  {category.tagline}
                </span>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {category.items.map((item) => {
                  const Icon = getStackIcon(item);
                  return (
                    <span
                      key={item}
                      className="inline-flex items-center gap-1.5 rounded-md border border-[var(--color-ink-subtle)]/25 bg-[var(--color-paper)] px-2.5 py-1 text-xs font-medium text-[var(--color-ink)] shadow-[1px_2px_0_var(--color-shadow)] transition-transform hover:-translate-y-0.5"
                    >
                      {Icon &&
                        createElement(Icon, {
                          size: 12,
                          style: { color: category.accent },
                          "aria-hidden": true,
                        })}
                      <span>{item}</span>
                    </span>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </TapedCard>
    </section>
  );
}
