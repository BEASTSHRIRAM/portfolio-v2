"use client";

import Image from "next/image";
import { Briefcase, Clock, Download, Play, Terminal } from "lucide-react";
import {
  githubGraphConfig,
  heroStats,
  introBullets,
  resumeLink,
  siteConfig,
  socialMedia,
  type IntroSegment,
} from "@/data/portfolio";
import { isHttpUrl } from "@/data/linkPreviews";
import { socialIconMap } from "@/lib/icons";
import { LinkPreview, LinkPreviewImagePreloader } from "@/components/ui/LinkPreview";
import { GitHubGraph } from "@/components/sections/GitHubGraph";
import { Polaroid, Stamp, StickyNote, TapedCard } from "@/components/decor/Decor";
import { SoundToggle } from "@/components/sound/SoundToggle";
import { LottieBadge } from "@/components/ui/LottieBadge";
import type {
  ContributionDay,
  OssContribution,
} from "@/lib/githubContributions";

function renderSegment(segment: IntroSegment, key: number) {
  switch (segment.type) {
    case "text":
      return <span key={key}>{segment.value}</span>;
    case "hand":
      return (
        <span key={key} className="font-hand text-sm text-[var(--color-accent)] sm:text-base">
          {segment.value}
        </span>
      );
    case "link":
      return (
        <LinkPreview
          key={key}
          href={segment.href}
          title={segment.previewTitle ?? segment.label}
          description={segment.previewDescription}
        >
          {segment.label}
        </LinkPreview>
      );
    default: {
      const _exhaustive: never = segment;
      return _exhaustive;
    }
  }
}

function SocialStamps() {
  const stampLinkClassName =
    "flex h-4 w-4 items-center justify-center transition-transform hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-focus)] sm:h-6 sm:w-6";

  return (
    <div className="flex flex-wrap items-center gap-1">
      {socialMedia.map((social, idx) => {
        const Icon = socialIconMap[social.platform];
        return (
          <Stamp
            key={social.id}
            rotation={idx % 2 === 0 ? -3 : 3}
            className="!border !px-1 !py-0.5 sm:!border-2 sm:!px-1.5 sm:!py-1"
          >
            {isHttpUrl(social.link) ? (
              <LinkPreview
                href={social.link}
                ariaLabel={social.label}
                className={stampLinkClassName}
              >
                <Icon className="h-2.5 w-2.5 sm:h-3.5 sm:w-3.5" aria-hidden="true" />
              </LinkPreview>
            ) : (
              <a
                href={social.link}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={social.label}
                className={stampLinkClassName}
              >
                <Icon className="h-2.5 w-2.5 sm:h-3.5 sm:w-3.5" aria-hidden="true" />
              </a>
            )}
          </Stamp>
        );
      })}
    </div>
  );
}

function MobileTagline() {
  const breakToken = " · Bengaluru";
  const breakIndex = siteConfig.tagline.indexOf(breakToken);

  if (breakIndex === -1) {
    return (
      <span className="inline-flex flex-wrap items-center gap-x-1.5">
        <LottieBadge kind="ai-pulse" size={20} />
        {siteConfig.tagline}
        <SoundToggle />
      </span>
    );
  }

  return (
    <>
      <span className="inline-flex items-center gap-1.5">
        <LottieBadge kind="ai-pulse" size={20} />
        {siteConfig.tagline.slice(0, breakIndex)}
      </span>
      <br />
      <span className="inline-flex items-center gap-x-1.5">
        {siteConfig.tagline.slice(breakIndex + 3)}
        <SoundToggle />
      </span>
    </>
  );
}

function ProfileHeader({ onOpenTerminal }: { onOpenTerminal?: () => void }) {
  return (
    <div
      data-gsap-hero="header"
      className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-x-2 lg:items-start lg:gap-x-3"
    >
      <div className="col-start-1 row-start-1 min-w-0">
        <h1
          id="profile-heading"
          className="text-xl font-semibold leading-none tracking-tight text-shadow-on-mat text-[var(--color-heading-on-mat)] sm:text-2xl lg:text-3xl"
        >
          {siteConfig.name}
        </h1>
      </div>

      <div className="col-start-2 row-start-1 self-center lg:self-start">
        <SocialStamps />
      </div>

      <div className="col-span-2 row-start-2 mt-2 hidden flex-wrap items-center justify-between gap-2 lg:flex">
        <div className="flex items-center gap-x-1.5 font-hand leading-snug text-[var(--color-accent-on-mat)] lg:text-lg">
          <LottieBadge kind="ai-pulse" size={22} />
          <span>{siteConfig.tagline}</span>
          <SoundToggle />
        </div>

        <div className="flex items-center gap-2">
          <a
            href={resumeLink}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-full border-2 border-[var(--color-sticker-outline)] bg-[var(--color-accent)] px-3 py-1 text-xs font-semibold text-white shadow-[2px_3px_0_var(--color-shadow)] transition-transform hover:-translate-y-0.5 hover:bg-[var(--color-accent-hover)]"
          >
            <Download size={12} aria-hidden="true" />
            Resume PDF
          </a>
          {onOpenTerminal && (
            <button
              type="button"
              onClick={onOpenTerminal}
              className="inline-flex items-center gap-1.5 rounded-full border-2 border-[var(--color-on-mat)]/35 bg-[var(--color-mat-deep)]/80 px-3 py-1 font-mono text-xs font-medium text-[var(--color-on-mat)] shadow-[2px_3px_0_var(--color-shadow)] transition-transform hover:-translate-y-0.5 hover:border-[var(--color-accent-secondary)]"
            >
              <Terminal size={12} className="text-[var(--color-accent-secondary)]" aria-hidden="true" />
              zsh ~
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

function IntroList() {
  return (
    <ul className="space-y-1.5 text-xs leading-relaxed text-[var(--color-ink-muted)] sm:text-sm">
      {introBullets.map((bullet) => (
        <li key={bullet.id} className="flex gap-2">
          <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--color-accent)]" aria-hidden="true" />
          <span>{bullet.segments.map((segment, i) => renderSegment(segment, i))}</span>
        </li>
      ))}
    </ul>
  );
}

function HeroStatsStrip() {
  return (
    <div
      data-gsap-hero="stats"
      className="grid grid-cols-2 gap-2.5 sm:grid-cols-4"
    >
      {heroStats.map((stat, idx) => (
        <div
          key={stat.id}
          className="rounded-[var(--radius-md)] border-2 border-[var(--color-sticker-outline)] bg-[var(--color-paper)] px-3 py-2 shadow-[3px_4px_0_var(--color-shadow)] transition-transform hover:-translate-y-0.5"
          style={{ transform: `rotate(${idx % 2 === 0 ? -0.6 : 0.6}deg)` }}
        >
          <p className="font-hand text-base font-bold leading-none text-[var(--color-accent)] sm:text-lg">
            {stat.value}
          </p>
          <p className="mt-1 text-xs font-semibold text-[var(--color-ink)]">{stat.label}</p>
          <p className="text-[10px] leading-tight text-[var(--color-ink-muted)]">{stat.detail}</p>
        </div>
      ))}
    </div>
  );
}

function HeroTourBanner({
  onStartTour,
  onOpenRoleFit,
}: {
  onStartTour?: () => void;
  onOpenRoleFit?: () => void;
}) {
  if (!onStartTour && !onOpenRoleFit) return null;

  return (
    <div
      data-gsap-hero="stats"
      className="flex flex-col justify-between gap-3 rounded-[var(--radius-lg)] border-2 border-[var(--color-accent-on-mat)]/65 bg-gradient-to-r from-[var(--color-mat-deep)]/95 via-[var(--color-mat)]/90 to-[var(--color-mat-deep)]/95 p-3.5 text-[var(--color-on-mat)] shadow-[4px_6px_0_var(--color-shadow)] sm:flex-row sm:items-center"
    >
      <div className="flex items-start gap-2.5 sm:items-center">
        <LottieBadge kind="rocket-orbit" size={32} label="Guided journey animation" />
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="inline-flex items-center gap-1 rounded-full bg-[var(--color-accent)] px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-white">
              <Clock size={10} aria-hidden="true" />
              45-sec tour
            </span>
            <p className="text-xs font-semibold text-[var(--color-heading-on-mat)] sm:text-sm">
              Hiring Manager &amp; Recruiter Express Tour
            </p>
          </div>
          <p className="mt-0.5 text-[11px] leading-snug text-[var(--color-on-mat)]/80 sm:text-xs">
            Sit back—auto-scrolls through my awards, Zysk AI internship, AgentScope OSS PR, and all 16 builds on the rope.
          </p>
        </div>
      </div>

      <div className="flex shrink-0 flex-wrap items-center gap-2">
        {onOpenRoleFit && (
          <button
            type="button"
            onClick={onOpenRoleFit}
            className="inline-flex items-center justify-center gap-1.5 rounded-full border border-[var(--color-on-mat)]/35 bg-[var(--color-mat-deep)]/85 px-3 py-2 text-xs font-semibold text-[var(--color-on-mat)] transition-colors hover:border-[var(--color-accent-on-mat)] hover:text-white"
          >
            <Briefcase size={12} className="text-[var(--color-accent-on-mat)]" aria-hidden="true" />
            <span>Role Match</span>
          </button>
        )}
        {onStartTour && (
          <button
            type="button"
            onClick={onStartTour}
            className="inline-flex items-center justify-center gap-1.5 rounded-full border-2 border-[var(--color-sticker-outline)] bg-[var(--color-accent)] px-4 py-2 text-xs font-semibold text-white shadow-[2px_3px_0_var(--color-shadow)] transition-transform hover:-translate-y-0.5 hover:bg-[var(--color-accent-hover)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-focus)]"
          >
            <Play size={12} fill="currentColor" aria-hidden="true" />
            <span>Watch My Journey</span>
          </button>
        )}
      </div>
    </div>
  );
}

type ProfileSectionProps = {
  initialContributions?: ContributionDay[];
  initialOssContributions?: OssContribution[];
  onOpenTerminal?: () => void;
  onStartTour?: () => void;
  onOpenRoleFit?: () => void;
};

export function ProfileSection({
  initialContributions,
  initialOssContributions,
  onOpenTerminal,
  onStartTour,
  onOpenRoleFit,
}: ProfileSectionProps) {
  return (
    <section id="profile" aria-labelledby="profile-heading">
      <LinkPreviewImagePreloader />
      <div className="flex flex-col gap-3 sm:gap-4 lg:grid lg:grid-cols-[minmax(0,11rem)_1fr] lg:items-start lg:gap-6">
        <div className="flex items-start gap-3 lg:contents">
          <div
            data-gsap-hero="polaroid"
            data-tilt-card
            className="flex w-fit shrink-0 flex-col items-start lg:col-start-1 lg:row-start-1 lg:row-span-5 lg:z-[35]"
          >
            <Polaroid
              rotation={-4}
              pinned
              className="w-fit shrink-0 !rotate-[-2deg] !p-1.5 !pb-5 sm:!p-2 sm:!pb-6 lg:!rotate-[-4deg] lg:!pb-8"
              caption={
                <span className="hidden font-hand text-xs text-[var(--color-ink-muted)] lg:block">
                  Bengaluru · India
                </span>
              }
            >
              <Image
                src="/assets/sriram-pp.webp"
                alt="Sriram Kulkarni"
                width={140}
                height={140}
                sizes="(min-width: 1024px) 140px, (min-width: 640px) 80px, 64px"
                className="h-16 w-16 object-cover object-top sm:h-20 sm:w-20 lg:h-[8.75rem] lg:w-[8.75rem]"
                preload
              />
            </Polaroid>
          </div>

          <div className="min-w-0 flex-1 lg:col-start-2 lg:row-start-1">
            <ProfileHeader onOpenTerminal={onOpenTerminal} />
            <div className="mt-2.5 block w-full font-hand text-base leading-snug text-[var(--color-accent-on-mat)] lg:hidden">
              <MobileTagline />
            </div>
            <div className="mt-2.5 flex flex-wrap gap-2 lg:hidden">
              <a
                href={resumeLink}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 rounded-full border border-[var(--color-sticker-outline)] bg-[var(--color-accent)] px-2.5 py-1 text-[11px] font-semibold text-white shadow-[2px_2px_0_var(--color-shadow)]"
              >
                <Download size={11} aria-hidden="true" />
                Resume PDF
              </a>
              {onOpenTerminal && (
                <button
                  type="button"
                  onClick={onOpenTerminal}
                  className="inline-flex items-center gap-1 rounded-full border border-[var(--color-on-mat)]/35 bg-[var(--color-mat-deep)]/85 px-2.5 py-1 font-mono text-[11px] text-[var(--color-on-mat)]"
                >
                  <Terminal size={11} className="text-[var(--color-accent-secondary)]" aria-hidden="true" />
                  Terminal
                </button>
              )}
            </div>
          </div>
        </div>

        <div data-gsap-hero="note" className="lg:col-start-2 lg:row-start-2">
          <StickyNote
            rotation={1.1}
            color="yellow"
            className="mt-[2pt] w-full max-lg:!rotate-0 p-3 sm:p-4 lg:mt-0 lg:p-4"
          >
            <IntroList />
          </StickyNote>
        </div>

        <div className="lg:col-start-2 lg:row-start-3">
          <HeroTourBanner onStartTour={onStartTour} onOpenRoleFit={onOpenRoleFit} />
        </div>

        <div className="lg:col-start-2 lg:row-start-4">
          <HeroStatsStrip />
        </div>

        <div data-gsap-hero="graph" className="lg:col-start-2 lg:row-start-5">
          <TapedCard
            rotation={-0.4}
            className="w-full max-lg:!rotate-0 lg:w-fit lg:max-w-full"
            bodyClassName="!p-3"
          >
            <GitHubGraph
              username={siteConfig.githubUsername}
              {...githubGraphConfig}
              initialDays={initialContributions}
              initialOssContributions={initialOssContributions}
              className="w-full min-w-0"
            />
          </TapedCard>
        </div>
      </div>
    </section>
  );
}
