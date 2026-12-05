"use client";

import { createElement, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ArrowUpRight, ExternalLink, Layers, Sparkles, X } from "lucide-react";
import { AiFillGithub, AiFillYoutube, getStackIcon } from "@/lib/icons";
import {
  projects,
  projectStickers,
  type Project,
  type ProjectCategory,
  type ProjectStackItem,
} from "@/data/portfolio";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/button";
import { PinnedCard } from "@/components/decor/Decor";
import { CutoutStickers } from "@/components/decor/CutoutStickers";
import { resetAllStickerPositions } from "@/components/decor/useDraggable";
import { LinkPreview } from "@/components/ui/LinkPreview";
import { ProjectPreviewVideo } from "@/components/ui/ProjectPreviewVideo";
import { ProjectArtwork } from "@/components/svg/ProjectArtwork";
import { animateFilteredCards } from "@/components/motion/GsapChoreography";
import { cn } from "@/lib/utils";
import { track } from "@/lib/analytics";

function isLocalAsset(src: string) {
  return src.startsWith("/");
}

const projectCoverSizes = "(min-width: 1280px) 30vw, (min-width: 520px) 45vw, 90vw";

const CATEGORY_TABS: { id: "all" | ProjectCategory; label: string }[] = [
  { id: "all", label: "All" },
  { id: "ai", label: "AI & Agents" },
  { id: "fullstack", label: "Full-Stack" },
  { id: "security", label: "Security & IoT" },
];

function ProjectPreview({ project }: { project: Project }) {
  if (project.image && project.video && isLocalAsset(project.image)) {
    return (
      <ProjectPreviewVideo
        video={project.video}
        poster={project.image}
        title={project.title}
        projectId={project.id}
        sizes={projectCoverSizes}
      />
    );
  }

  if (project.image) {
    return (
      <div className="relative mb-2 aspect-[16/10] w-full overflow-hidden rounded-[var(--radius-md)] border-2 border-[var(--color-sticker-outline)] bg-[var(--color-paper-muted)]">
        {isLocalAsset(project.image) ? (
          <Image
            src={project.image}
            alt=""
            fill
            sizes={projectCoverSizes}
            className="object-cover"
          />
        ) : (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={project.image}
            alt=""
            className="h-full w-full object-cover"
          />
        )}
      </div>
    );
  }

  return <ProjectArtwork id={project.id} title={project.title} />;
}

const stackIconColorClass = "text-[var(--color-ink)]/70";

function StackIcon({ tech }: { tech: ProjectStackItem }) {
  const Icon = getStackIcon(tech.name);

  if (tech.icon) {
    return (
      <span
        title={tech.name}
        className="inline-flex shrink-0 items-center justify-center"
      >
        <Image
          src={tech.icon}
          alt=""
          width={14}
          height={14}
          sizes="14px"
          className="h-3.5 w-3.5 object-contain opacity-90"
        />
        <span className="sr-only">{tech.name}</span>
      </span>
    );
  }

  if (!Icon) {
    return (
      <span
        title={tech.name}
        className={`inline-flex shrink-0 items-center justify-center text-[9px] font-semibold ${stackIconColorClass}`}
      >
        {tech.name.slice(0, 1)}
        <span className="sr-only">{tech.name}</span>
      </span>
    );
  }

  return (
    <span
      title={tech.name}
      className={`inline-flex shrink-0 items-center justify-center ${stackIconColorClass}`}
    >
      {createElement(Icon, { size: 11, "aria-hidden": true })}
      <span className="sr-only">{tech.name}</span>
    </span>
  );
}

const projectLinkClassName =
  "inline-flex h-6 w-6 shrink-0 items-center justify-center rounded bg-[var(--color-paper-muted)] text-[var(--color-ink)]/80 transition-colors hover:text-[var(--color-accent)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-focus)]";

const projectLinkIconSize = 13;

function ProjectLinks({
  project,
  onSelect,
}: {
  project: Project;
  onSelect: (project: Project) => void;
}) {
  return (
    <div className="mt-2.5 flex items-center justify-between gap-2">
      <div className="flex flex-wrap gap-1.5">
        {project.github && (
          <LinkPreview
            href={project.github}
            ariaLabel={`GitHub for ${project.title}`}
            onClick={() => track("project_link_clicked", { project_id: project.id, link_type: "github" })}
            className={projectLinkClassName}
          >
            <AiFillGithub size={projectLinkIconSize} aria-hidden="true" />
          </LinkPreview>
        )}
        {project.youtube && (
          <LinkPreview
            href={project.youtube}
            ariaLabel={`Video for ${project.title}`}
            onClick={() => track("project_link_clicked", { project_id: project.id, link_type: "youtube" })}
            className={projectLinkClassName}
          >
            <AiFillYoutube size={projectLinkIconSize} aria-hidden="true" />
          </LinkPreview>
        )}
        {project.link && (
          <LinkPreview
            href={project.link}
            onClick={() => track("project_link_clicked", { project_id: project.id, link_type: "live_site" })}
            title={project.title}
            description={project.tagline}
            className={projectLinkClassName}
          >
            <ExternalLink size={projectLinkIconSize} strokeWidth={2.25} aria-hidden="true" />
            <span className="sr-only">Live link for {project.title}</span>
          </LinkPreview>
        )}
      </div>

      <button
        type="button"
        onClick={() => onSelect(project)}
        className="inline-flex items-center gap-1 rounded-full bg-[var(--color-paper-muted)] px-2.5 py-1 text-[11px] font-medium text-[var(--color-ink)] transition-colors hover:bg-[var(--color-accent)] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-focus)]"
      >
        <span>Deep dive</span>
        <ArrowUpRight size={11} aria-hidden="true" />
      </button>
    </div>
  );
}

function ProjectCardContent({
  project,
  onSelect,
}: {
  project: Project;
  onSelect: (project: Project) => void;
}) {
  return (
    <>
      <div
        role="button"
        tabIndex={0}
        onClick={() => onSelect(project)}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            onSelect(project);
          }
        }}
        className="cursor-pointer transition-transform duration-200 hover:scale-[1.015] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-focus)]"
        aria-label={`Inspect ${project.title} architecture`}
      >
        <ProjectPreview project={project} />
      </div>
      <div className="min-w-0">
        <div className="flex min-w-0 items-start gap-2">
          <h3
            className="min-w-0 flex-1 text-base font-semibold leading-snug text-[var(--color-ink)]"
            style={{ overflowWrap: "anywhere" }}
          >
            {project.title}
          </h3>
          <div className="flex shrink-0 items-center gap-1 pt-0.5">
            {project.stack.slice(0, 5).map((tech) => (
              <StackIcon key={tech.name} tech={tech} />
            ))}
          </div>
        </div>
        {project.highlight && (
          <p className="mt-0.5 inline-flex items-center gap-1 text-[11px] font-semibold text-[var(--color-accent)]">
            <Sparkles size={10} aria-hidden="true" />
            {project.highlight}
          </p>
        )}
        <p className="mt-1 text-xs leading-relaxed text-[var(--color-ink-muted)]">
          {project.content}
        </p>
        <ProjectLinks project={project} onSelect={onSelect} />
      </div>
    </>
  );
}

export function ProjectsSection() {
  const [category, setCategory] = useState<"all" | ProjectCategory>("all");
  const [selected, setSelected] = useState<Project | null>(null);
  const gridRef = useRef<HTMLDivElement>(null);
  const rotations = [-1.5, 1.2, -0.8, 1.4, -1.1, 0.9];

  const filteredProjects =
    category === "all" ? projects : projects.filter((p) => p.category === category);

  const handleFilterChange = (next: "all" | ProjectCategory) => {
    setCategory(next);
    requestAnimationFrame(() => animateFilteredCards(gridRef.current));
  };

  useEffect(() => {
    if (!selected) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelected(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [selected]);

  return (
    <section id="projects" aria-labelledby="projects-heading" data-gsap-section className="relative">
      <CutoutStickers stickers={projectStickers} />

      <div className="mb-[var(--space-lg)] flex flex-wrap items-end justify-between gap-4">
        <SectionHeading
          id="projects-heading"
          title="Projects"
          accent="pinned up"
          onMat
          className="!mb-0"
          trailing={
            <span className="inline-flex items-center gap-1 rounded-full border border-[var(--color-on-mat)]/25 bg-[var(--color-mat-deep)]/70 px-2.5 py-0.5 text-xs font-medium text-[var(--color-on-mat)]">
              <Layers size={11} className="text-[var(--color-accent-on-mat)]" aria-hidden="true" />
              {filteredProjects.length} builds
            </span>
          }
        />

        <div className="flex flex-wrap gap-1.5" role="tablist" aria-label="Filter projects by category">
          {CATEGORY_TABS.map((tab) => {
            const count =
              tab.id === "all"
                ? projects.length
                : projects.filter((p) => p.category === tab.id).length;
            const active = category === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => handleFilterChange(tab.id)}
                className={cn(
                  "rounded-full border px-3 py-1 text-xs font-medium transition-all",
                  active
                    ? "border-[var(--color-sticker-outline)] bg-[var(--color-accent)] text-white shadow-[2px_3px_0_var(--color-shadow)]"
                    : "border-[var(--color-on-mat)]/25 bg-[var(--color-mat-deep)]/65 text-[var(--color-on-mat)]/85 hover:border-[var(--color-accent-on-mat)] hover:text-white",
                )}
              >
                {tab.label} ({count})
              </button>
            );
          })}
        </div>
      </div>

      <div
        ref={gridRef}
        data-gsap-stagger-group
        className="relative z-10 grid grid-cols-1 gap-8 min-[520px]:grid-cols-2 xl:grid-cols-3"
      >
        {filteredProjects.map((project, i) => (
          <div key={project.id} data-project-card data-gsap-stagger-item>
            <PinnedCard
              rotation={rotations[i % rotations.length] ?? 0}
              className="h-full transition-transform duration-200 hover:!rotate-0 hover:-translate-y-1"
            >
              <ProjectCardContent project={project} onSelect={setSelected} />
            </PinnedCard>
          </div>
        ))}
      </div>

      <Button
        type="button"
        variant="outline"
        size="sm"
        onClick={() => {
          track("stickers_reset");
          resetAllStickerPositions();
        }}
        className="relative z-30 mt-5 hidden font-hand xl:inline-flex"
      >
        Reset stickers
      </Button>

      {selected && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label={selected.title}
          onClick={() => setSelected(null)}
        >
          <div
            className="relative max-h-[88vh] w-full max-w-xl overflow-y-auto rounded-[var(--radius-lg)] border-4 border-[var(--color-sticker-outline)] bg-[var(--color-paper)] p-5 shadow-[0_24px_60px_rgba(0,0,0,0.55)]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-3 flex items-start justify-between gap-3">
              <div>
                {selected.highlight && (
                  <p className="font-hand text-sm text-[var(--color-accent)]">{selected.highlight}</p>
                )}
                <h3 className="text-xl font-bold text-[var(--color-ink)]">{selected.title}</h3>
                <p className="text-xs font-medium text-[var(--color-ink-muted)]">{selected.tagline}</p>
              </div>
              <button
                type="button"
                onClick={() => setSelected(null)}
                aria-label="Close project details"
                className="rounded-full p-1 text-[var(--color-ink-muted)] hover:bg-[var(--color-paper-muted)] hover:text-[var(--color-ink)]"
              >
                <X size={18} />
              </button>
            </div>

            <ProjectPreview project={selected} />

            <p className="mt-3 text-sm leading-relaxed text-[var(--color-ink)]">{selected.content}</p>

            {selected.highlights && selected.highlights.length > 0 && (
              <div className="mt-4 rounded-[var(--radius-md)] border border-[var(--color-ink-subtle)]/20 bg-[var(--color-paper-muted)] p-3.5">
                <h4 className="mb-2 text-xs font-semibold uppercase tracking-wide text-[var(--color-ink-muted)]">
                  Architecture & Highlights
                </h4>
                <ul className="space-y-1.5">
                  {selected.highlights.map((item) => (
                    <li key={item} className="flex gap-2 text-xs leading-relaxed text-[var(--color-ink)]">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--color-accent)]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <div className="mt-4">
              <h4 className="mb-2 text-xs font-semibold uppercase tracking-wide text-[var(--color-ink-muted)]">
                Tech Stack
              </h4>
              <div className="flex flex-wrap gap-1.5">
                {selected.stack.map((tech) => {
                  const Icon = getStackIcon(tech.name);
                  return (
                    <span
                      key={tech.name}
                      className="inline-flex items-center gap-1.5 rounded-full border border-[var(--color-ink-subtle)]/25 bg-[var(--color-paper-muted)] px-2.5 py-1 text-xs font-medium text-[var(--color-ink)]"
                    >
                      {Icon && createElement(Icon, { size: 12, "aria-hidden": true })}
                      {tech.name}
                    </span>
                  );
                })}
              </div>
            </div>

            <div className="mt-5 flex flex-wrap justify-end gap-2 border-t border-[var(--color-ink-subtle)]/15 pt-4">
              {selected.github && (
                <a
                  href={selected.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full border border-[var(--color-ink-subtle)]/30 bg-[var(--color-paper-muted)] px-4 py-2 text-xs font-semibold text-[var(--color-ink)] hover:border-[var(--color-accent)] hover:text-[var(--color-accent)]"
                >
                  <AiFillGithub size={14} aria-hidden="true" />
                  Source Code
                </a>
              )}
              {selected.link && (
                <a
                  href={selected.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full bg-[var(--color-accent)] px-4 py-2 text-xs font-semibold text-white hover:bg-[var(--color-accent-hover)]"
                >
                  <ExternalLink size={13} aria-hidden="true" />
                  Live Demo
                </a>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
