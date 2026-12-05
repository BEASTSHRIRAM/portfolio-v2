"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { Award, ExternalLink, ShieldCheck, X } from "lucide-react";
import { certifications, type Certification } from "@/data/portfolio";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Polaroid } from "@/components/decor/Decor";
import { useSmoothScroll } from "@/components/motion/GsapChoreography";

export function CertificationsSection() {
  const [selected, setSelected] = useState<Certification | null>(null);
  const { stop, start } = useSmoothScroll();
  const rotations = [-1.4, 1.1, -0.9, 1.3];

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

  return (
    <section id="certifications" aria-labelledby="certifications-heading" data-gsap-section>
      <SectionHeading
        id="certifications-heading"
        title="Certifications"
        accent="verified credentials"
        onMat
        trailing={<ShieldCheck size={20} className="text-[var(--color-accent-on-mat)]" aria-hidden="true" />}
      />

      <div
        data-gsap-stagger-group
        className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4"
      >
        {certifications.map((cert, index) => (
          <div key={cert.id} data-gsap-stagger-item data-tilt-card>
            <Polaroid
              rotation={rotations[index % rotations.length]}
              pinned
              imageClassName="aspect-[4/3]"
              className="group cursor-pointer transition-transform duration-200 hover:!rotate-0 hover:-translate-y-1"
              image={
                <button
                  type="button"
                  onClick={() => setSelected(cert)}
                  className="relative block h-full w-full text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-focus)]"
                  aria-label={`Inspect ${cert.title} certificate`}
                >
                  <Image
                    src={cert.image}
                    alt={cert.title}
                    fill
                    sizes="(min-width: 1024px) 22vw, (min-width: 640px) 45vw, 90vw"
                    className="object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                  <span className="absolute right-1.5 bottom-1.5 rounded bg-black/75 px-1.5 py-0.5 text-[10px] font-medium text-white">
                    Click to zoom
                  </span>
                </button>
              }
              caption={
                <>
                  <div className="flex items-center justify-between gap-1">
                    <span className="inline-flex items-center gap-1 font-hand text-sm text-[var(--color-accent)]">
                      <Award size={12} aria-hidden="true" />
                      {cert.badgeText}
                    </span>
                    <span className="text-[10px] text-[var(--color-ink-subtle)]">{cert.year}</span>
                  </div>
                  <h3 className="mt-0.5 text-xs font-semibold leading-snug text-[var(--color-ink)]">
                    {cert.title}
                  </h3>
                  <p className="mt-0.5 text-[11px] text-[var(--color-ink-muted)]">{cert.issuer}</p>
                </>
              }
              footer={
                <div className="mt-2 flex items-center justify-between gap-2">
                  <button
                    type="button"
                    onClick={() => setSelected(cert)}
                    className="text-[11px] font-medium text-[var(--color-ink-muted)] underline decoration-dotted underline-offset-2 hover:text-[var(--color-accent)]"
                  >
                    Preview
                  </button>
                  <a
                    href={cert.verificationUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 rounded bg-[var(--color-paper-muted)] px-2 py-0.5 text-[11px] font-medium text-[var(--color-ink)] transition-colors hover:bg-[var(--color-accent)] hover:text-white"
                  >
                    Verify
                    <ExternalLink size={10} aria-hidden="true" />
                  </a>
                </div>
              }
            />
          </div>
        ))}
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
            className="relative w-full max-w-2xl rounded-[var(--radius-lg)] border-4 border-[var(--color-sticker-outline)] bg-[var(--color-paper)] p-4 shadow-[0_24px_60px_rgba(0,0,0,0.5)] sm:p-5"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-3 flex items-start justify-between gap-3">
              <div>
                <p className="font-hand text-sm text-[var(--color-accent)]">{selected.issuer}</p>
                <h3 className="text-base font-semibold text-[var(--color-ink)] sm:text-lg">
                  {selected.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSelected(null)}
                aria-label="Close certificate preview"
                className="rounded-full p-1 text-[var(--color-ink-muted)] hover:bg-[var(--color-paper-muted)] hover:text-[var(--color-ink)]"
              >
                <X size={18} />
              </button>
            </div>

            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[var(--radius-md)] border border-[var(--color-ink-subtle)]/20 bg-[var(--color-paper-muted)]">
              <Image
                src={selected.image}
                alt={selected.title}
                fill
                sizes="(min-width: 768px) 640px, 95vw"
                className="object-contain"
              />
            </div>

            <div className="mt-4 flex items-center justify-end gap-3">
              <a
                href={selected.verificationUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full bg-[var(--color-accent)] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[var(--color-accent-hover)]"
              >
                Verify Credential
                <ExternalLink size={13} aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
