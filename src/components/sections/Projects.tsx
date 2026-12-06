"use client";

import { createElement, useEffect, useLayoutEffect, useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Layers,
  X,
} from "lucide-react";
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
import { CutoutStickers } from "@/components/decor/CutoutStickers";
import { Clothespin } from "@/components/decor/Clothesline";
import { WashiTape } from "@/components/decor/PushPin";
import { resetAllStickerPositions } from "@/components/decor/useDraggable";
import { LinkPreview } from "@/components/ui/LinkPreview";
import { ProjectPreviewVideo } from "@/components/ui/ProjectPreviewVideo";
import { ProjectArtwork } from "@/components/svg/ProjectArtwork";
import { useSmoothScroll } from "@/components/motion/GsapChoreography";
import { cn } from "@/lib/utils";
import { track } from "@/lib/analytics";

gsap.registerPlugin(ScrollTrigger);

function isLocalAsset(src: string) {
  return src.startsWith("/");
}

const projectCoverSizes = "(min-width: 1280px) 330px, 280px";
const BASE_ROTATIONS = [-1.6, 1.3, -1.0, 1.5, -1.2, 0.9];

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
      <span title={tech.name} className="inline-flex shrink-0 items-center justify-center">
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

function HorizontalRopeSvg({ cardCount }: { cardCount: number }) {
  const loops = Math.max(12, cardCount * 3);
  const step = 1000 / loops;
  const wireParts = ["M 0 12"];
  for (let i = 0; i < loops; i++) {
    const midX = (i + 0.5) * step;
    const endX = (i + 1) * step;
    wireParts.push(`Q ${midX.toFixed(2)} 26 ${endX.toFixed(2)} 12`);
  }
  const fairyWirePath = wireParts.join(" ");

  return (
    <div
      className="pointer-events-none absolute top-[16px] right-0 left-0 z-10 h-10 overflow-visible"
      aria-hidden="true"
    >
      <svg
        className="h-7 w-full"
        preserveAspectRatio="none"
        viewBox="0 0 1000 28"
      >
        <line
          x1="0"
          y1="13"
          x2="1000"
          y2="13"
          stroke="var(--color-twine-shadow)"
          strokeWidth="4"
        />
        <line
          x1="0"
          y1="12"
          x2="1000"
          y2="12"
          stroke="var(--color-twine)"
          strokeWidth="3.2"
        />
        <line
          x1="0"
          y1="11"
          x2="1000"
          y2="11"
          stroke="var(--color-twine-highlight)"
          strokeWidth="1.2"
          strokeDasharray="6 8"
        />
        <path
          d={fairyWirePath}
          fill="none"
          stroke="oklch(58% 0.1 55 / 0.85)"
          strokeWidth="1.25"
        />
      </svg>

      {/* Warm glowing fairy bulbs locked to each scallop midpoint */}
      <div className="pointer-events-none absolute inset-0 overflow-visible">
        {Array.from({ length: loops }, (_, idx) => (
          <div
            key={idx}
            className="fairy-bulb-glow absolute -translate-x-1/2"
            style={{
              left: `${((idx + 0.5) / loops) * 100}%`,
              top: "17px",
              animationDelay: `${((idx % 7) * 0.31).toFixed(2)}s`,
            }}
          >
            <span
              className="pointer-events-none absolute top-1 left-1/2 h-8 w-8 -translate-x-1/2 -translate-y-1/2 rounded-full"
              style={{
                background:
                  "radial-gradient(circle, rgba(254, 240, 138, 0.56) 0%, rgba(251, 146, 60, 0.2) 45%, transparent 72%)",
              }}
            />
            <span className="relative flex flex-col items-center">
              <span className="h-1 w-1 rounded-t-[1px] bg-amber-900/90" />
              <span className="h-2 w-1.5 rounded-full bg-[#fff8dc] shadow-[0_0_7px_2px_rgba(253,224,71,0.9),0_0_14px_5px_rgba(245,158,11,0.45)]" />
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

function HangingProjectCard({
  project,
  index,
  onSelect,
}: {
  project: Project;
  index: number;
  onSelect: (project: Project) => void;
}) {
  const rotation = BASE_ROTATIONS[index % BASE_ROTATIONS.length] ?? 0;

  return (
    <div
      data-rope-card
      className="relative flex w-[17.5rem] shrink-0 flex-col items-center pt-[22px] sm:w-[20.5rem]"
      style={{
        transform: `rotate(${rotation}deg)`,
        transformOrigin: "top center",
      }}
    >
      {/* Clothespin straddling the overhead rope (28px from track top) and gripping the card top */}
      <div className="pointer-events-none absolute -top-[27px] left-1/2 z-30 -translate-x-1/2">
        <Clothespin />
      </div>

      <article className="relative z-20 flex w-full flex-col rounded-[var(--radius-lg)] border-2 border-[var(--color-sticker-outline)] bg-[var(--color-paper)] p-3 shadow-[5px_8px_0_var(--color-shadow)] transition-shadow duration-200 hover:shadow-[8px_12px_0_var(--color-shadow)]">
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
            <p className="mt-0.5 inline-flex items-center gap-1.5 text-[11px] font-semibold text-[var(--color-accent)]">
              <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--color-accent)]" aria-hidden="true" />
              {project.highlight}
            </p>
          )}

          <p className="mt-1 line-clamp-3 text-xs leading-relaxed text-[var(--color-ink-muted)]">
            {project.content}
          </p>

          <ProjectLinks project={project} onSelect={onSelect} />
        </div>
      </article>
    </div>
  );
}

export function ProjectsSection() {
  const [category, setCategory] = useState<"all" | ProjectCategory>("all");
  const [selected, setSelected] = useState<Project | null>(null);
  const [scrollProgress, setScrollProgress] = useState(0);
  const runwayRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const viewportRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const { scrollTo, stop, start } = useSmoothScroll();

  const filteredProjects =
    category === "all" ? projects : projects.filter((p) => p.category === category);

  useLayoutEffect(() => {
    const runway = runwayRef.current;
    const stage = stageRef.current;
    const viewport = viewportRef.current;
    const track = trackRef.current;
    if (!runway || !stage || !viewport || !track) return;

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) {
      runway.style.height = "";
      return;
    }

    const getTravel = () =>
      Math.max(0, track.scrollWidth - viewport.clientWidth + 32);

    const syncDimensions = () => {
      const travel = getTravel();
      if (travel <= 8) {
        runway.style.height = "";
        return;
      }
      runway.style.height = `${Math.ceil(stage.offsetHeight + travel)}px`;
    };

    syncDimensions();

    const ctx = gsap.context(() => {
      gsap.set(track, { x: 0 });

      if (getTravel() <= 8) return;

      gsap.to(track, {
        x: () => -getTravel(),
        ease: "none",
        scrollTrigger: {
          id: "projects-rope-scroll",
          trigger: runway,
          pin: false,
          scrub: 0.85,
          start: "top 68px",
          end: () => `+=${Math.max(1, getTravel())}`,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            setScrollProgress(self.progress);
            const rawVel = self.getVelocity() / -260;
            const sway = Math.max(-7, Math.min(7, rawVel));
            const cards = track.querySelectorAll<HTMLElement>("[data-rope-card]");
            if (cards.length > 0) {
              gsap.to(cards, {
                rotateZ: (idx: number) => (BASE_ROTATIONS[idx % BASE_ROTATIONS.length] ?? 0) + sway,
                duration: 0.35,
                ease: "power2.out",
                overwrite: "auto",
              });
            }
          },
        },
      });
    }, runwayRef);

    const ro = new ResizeObserver(() => {
      syncDimensions();
      ScrollTrigger.refresh();
    });
    ro.observe(stage);
    ro.observe(track);
    ro.observe(viewport);

    const refreshTimer = window.setTimeout(() => {
      syncDimensions();
      ScrollTrigger.refresh();
    }, 120);

    return () => {
      window.clearTimeout(refreshTimer);
      ro.disconnect();
      ctx.revert();
      runway.style.height = "";
    };
  }, [filteredProjects.length, category]);

  useEffect(() => {
    if (!selected) return;
    stop();
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelected(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      start();
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [selected, stop, start]);

  const handleFilterChange = (next: "all" | ProjectCategory) => {
    setCategory(next);
    setScrollProgress(0);
    const st = ScrollTrigger.getById("projects-rope-scroll");
    if (st) {
      scrollTo(st.start, { offset: 0, duration: 0.45 });
    }
  };

  const stepRope = (delta: -1 | 1) => {
    const st = ScrollTrigger.getById("projects-rope-scroll");
    if (!st) return;
    const span = st.end - st.start;
    const step = span / Math.max(1, filteredProjects.length - 2);
    const targetY = Math.max(st.start, Math.min(st.end, window.scrollY + delta * step));
    scrollTo(targetY, { offset: 0, duration: 0.6 });
  };

  const activeIndex = Math.min(
    filteredProjects.length,
    Math.max(1, Math.round(scrollProgress * (filteredProjects.length - 1)) + 1),
  );

  return (
    <section id="projects" aria-labelledby="projects-heading" className="relative">
      <CutoutStickers stickers={projectStickers} />

      <div
        ref={runwayRef}
        className="relative"
      >
        <div ref={stageRef} className="sticky top-[68px] py-2">
        <div className="mb-4 flex flex-wrap items-end justify-between gap-4">
          <div>
            <SectionHeading
              id="projects-heading"
              title="Projects"
              accent="on the rope"
              onMat
              className="!mb-0"
              trailing={
                <span className="inline-flex items-center gap-1 rounded-full border border-[var(--color-on-mat)]/25 bg-[var(--color-mat-deep)]/70 px-2.5 py-0.5 text-xs font-medium text-[var(--color-on-mat)]">
                  <Layers size={11} className="text-[var(--color-accent-on-mat)]" aria-hidden="true" />
                  {String(activeIndex).padStart(2, "0")} / {String(filteredProjects.length).padStart(2, "0")}
                </span>
              }
            />
            <p className="mt-1 font-hand text-xs text-[var(--color-accent-on-mat)] sm:text-sm">
              Scroll down to pull the clothesline left →
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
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

            <div className="hidden items-center gap-1 sm:flex">
              <button
                type="button"
                onClick={() => stepRope(-1)}
                aria-label="Previous projects on rope"
                className="flex h-7 w-7 items-center justify-center rounded-full border border-[var(--color-on-mat)]/30 bg-[var(--color-mat-deep)]/70 text-[var(--color-on-mat)] hover:border-[var(--color-accent-on-mat)]"
              >
                <ChevronLeft size={14} />
              </button>
              <button
                type="button"
                onClick={() => stepRope(1)}
                aria-label="Next projects on rope"
                className="flex h-7 w-7 items-center justify-center rounded-full border border-[var(--color-on-mat)]/30 bg-[var(--color-mat-deep)]/70 text-[var(--color-on-mat)] hover:border-[var(--color-accent-on-mat)]"
              >
                <ChevronRight size={14} />
              </button>
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={() => {
                  track("stickers_reset");
                  resetAllStickerPositions();
                }}
                className="ml-1 hidden h-7 px-2.5 font-hand text-[11px] xl:inline-flex"
              >
                Reset stickers
              </Button>
            </div>
          </div>
        </div>

        {/* Rope progress track */}
        <div className="mb-3 h-1 w-full overflow-hidden rounded-full bg-[var(--color-on-mat)]/15">
          <div
            className="h-full rounded-full bg-[var(--color-accent-on-mat)] transition-[width] duration-75"
            style={{ width: `${Math.max(6, Math.round(scrollProgress * 100))}%` }}
          />
        </div>

        {/* Full-bleed horizontal rope viewport */}
        <div
          ref={viewportRef}
          className="relative left-1/2 w-screen max-w-[100vw] -translate-x-1/2 overflow-x-clip px-6 sm:px-10"
        >
          <div className="pointer-events-none absolute top-0 left-3 z-30">
            <WashiTape className="!relative !h-4 !w-12 opacity-85" rotation={-18} />
          </div>
          <div className="pointer-events-none absolute top-0 right-3 z-30">
            <WashiTape className="!relative !h-4 !w-12 opacity-85" rotation={16} />
          </div>

          <div
            ref={trackRef}
            className="relative flex w-max items-start gap-6 pb-8 pt-[28px] sm:gap-8"
          >
            <HorizontalRopeSvg cardCount={filteredProjects.length} />
            {filteredProjects.map((project, i) => (
              <HangingProjectCard
                key={project.id}
                project={project}
                index={i}
                onSelect={setSelected}
              />
            ))}
          </div>
        </div>
        </div>
      </div>

      {selected && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label={selected.title}
          onClick={() => setSelected(null)}
        >
          <div
            data-lenis-prevent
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
