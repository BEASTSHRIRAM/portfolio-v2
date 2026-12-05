"use client";

import { FileText, Terminal } from "lucide-react";
import { connectLink, resumeLink, socialMedia } from "@/data/portfolio";
import { socialIconMap } from "@/lib/icons";
import { LinkPreview } from "@/components/ui/LinkPreview";
import { LottieBadge } from "@/components/ui/LottieBadge";
import { isHttpUrl } from "@/data/linkPreviews";

const socialButtonClassName =
  "flex h-9 w-9 items-center justify-center rounded-full border-2 border-[var(--color-on-mat)]/40 bg-[var(--color-mat)]/60 text-[var(--color-on-mat)] shadow-[2px_3px_0_var(--color-shadow)] transition-transform hover:-translate-y-0.5 hover:border-[var(--color-accent-on-mat)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-focus)]";

export function Footer({ onOpenTerminal }: { onOpenTerminal?: () => void }) {
  const year = new Date().getFullYear();

  return (
    <footer
      data-gsap-section
      className="mt-[var(--space-3xl)] pb-[var(--space-2xl)] text-center text-shadow-on-mat"
    >
      <div className="mb-3 flex items-center justify-center gap-2">
        <LottieBadge kind="rocket-orbit" size={28} />
        <span className="font-hand text-base text-[var(--color-accent-on-mat)]">
          Always building & shipping
        </span>
      </div>

      <div className="mb-[var(--space-md)] flex flex-wrap justify-center gap-3">
        {socialMedia.map((social) => {
          const Icon = socialIconMap[social.platform];
          if (isHttpUrl(social.link)) {
            return (
              <LinkPreview
                key={social.id}
                href={social.link}
                ariaLabel={social.label}
                className={socialButtonClassName}
              >
                <Icon size={16} aria-hidden="true" />
              </LinkPreview>
            );
          }

          return (
            <a
              key={social.id}
              href={social.link}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={social.label}
              className={socialButtonClassName}
            >
              <Icon size={16} aria-hidden="true" />
            </a>
          );
        })}
      </div>

      <p className="mt-2 flex flex-wrap items-center justify-center gap-x-2 gap-y-1 text-sm text-[var(--color-on-mat)]/85">
        <LinkPreview href={connectLink} title="Email Sriram" description="shrikulk20@gmail.com">
          <span className="marker-link marker-link--on-mat !text-[var(--color-on-mat)]">Connect</span>
        </LinkPreview>
        <span aria-hidden="true">·</span>
        <a
          href={resumeLink}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 marker-link marker-link--on-mat !text-[var(--color-on-mat)]"
        >
          <FileText size={13} aria-hidden="true" />
          Resume PDF
        </a>
        {onOpenTerminal && (
          <>
            <span aria-hidden="true">·</span>
            <button
              type="button"
              onClick={onOpenTerminal}
              className="inline-flex items-center gap-1 marker-link marker-link--on-mat !text-[var(--color-on-mat)]"
            >
              <Terminal size={13} aria-hidden="true" />
              Terminal
            </button>
          </>
        )}
        <span aria-hidden="true">·</span>
        <span>© {year} Sriram Kulkarni</span>
      </p>
    </footer>
  );
}
