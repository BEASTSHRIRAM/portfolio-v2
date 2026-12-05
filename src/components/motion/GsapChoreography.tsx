"use client";

import { createContext, useCallback, useContext, useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";

gsap.registerPlugin(ScrollTrigger);

type SmoothScrollContextValue = {
  scrollTo: (target: string | number | HTMLElement, opts?: { offset?: number; duration?: number }) => void;
  stop: () => void;
  start: () => void;
  getLenis: () => Lenis | null;
};

const SmoothScrollContext = createContext<SmoothScrollContextValue>({
  scrollTo: () => {},
  stop: () => {},
  start: () => {},
  getLenis: () => null,
});

export function useSmoothScroll() {
  return useContext(SmoothScrollContext);
}

export function GsapChoreography({ children }: { children?: React.ReactNode }) {
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let lenis: Lenis | null = null;
    let rafCallback: ((time: number) => void) | null = null;

    if (!prefersReduced) {
      lenis = new Lenis({
        duration: 1.15,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        smoothWheel: true,
        touchMultiplier: 1.4,
      });
      lenisRef.current = lenis;

      lenis.on("scroll", ScrollTrigger.update);

      rafCallback = (time: number) => {
        lenis?.raf(time * 1000);
      };
      gsap.ticker.add(rafCallback);
      gsap.ticker.lagSmoothing(0);
    }

    if (prefersReduced) {
      return () => {
        lenis?.destroy();
        lenisRef.current = null;
      };
    }

    const ctx = gsap.context(() => {
      // Hero entrance choreography
      const heroTl = gsap.timeline({ defaults: { ease: "power3.out" } });

      heroTl
        .from("[data-gsap-hero='polaroid']", {
          y: -26,
          opacity: 0,
          scale: 0.92,
          rotate: -10,
          duration: 0.7,
          clearProps: "transform",
        })
        .from(
          "[data-gsap-hero='header']",
          {
            y: 18,
            opacity: 0,
            duration: 0.55,
            clearProps: "transform",
          },
          "-=0.45",
        )
        .from(
          "[data-gsap-hero='stats'] > *",
          {
            y: 14,
            opacity: 0,
            scale: 0.96,
            duration: 0.45,
            stagger: 0.07,
            clearProps: "transform",
          },
          "-=0.3",
        )
        .from(
          "[data-gsap-hero='note']",
          {
            y: 20,
            opacity: 0,
            duration: 0.55,
            clearProps: "transform",
          },
          "-=0.25",
        )
        .from(
          "[data-gsap-hero='graph']",
          {
            y: 22,
            opacity: 0,
            duration: 0.55,
            clearProps: "transform",
          },
          "-=0.3",
        );

      // Scroll-triggered section reveals
      gsap.utils.toArray<HTMLElement>("[data-gsap-section]").forEach((section) => {
        gsap.from(section, {
          y: 30,
          opacity: 0,
          duration: 0.7,
          ease: "power2.out",
          clearProps: "transform",
          scrollTrigger: {
            trigger: section,
            start: "top 86%",
            once: true,
          },
        });
      });

      // Staggered card groups inside sections
      gsap.utils.toArray<HTMLElement>("[data-gsap-stagger-group]").forEach((group) => {
        const items = group.querySelectorAll("[data-gsap-stagger-item]");
        if (items.length === 0) return;

        gsap.from(items, {
          y: 22,
          opacity: 0,
          scale: 0.97,
          duration: 0.5,
          stagger: 0.06,
          ease: "power2.out",
          clearProps: "transform",
          scrollTrigger: {
            trigger: group,
            start: "top 87%",
            once: true,
          },
        });
      });

      // Timeline vertical rail draw
      gsap.utils.toArray<HTMLElement>("[data-gsap-timeline-rail]").forEach((rail) => {
        gsap.from(rail, {
          scaleY: 0,
          transformOrigin: "top center",
          duration: 0.85,
          ease: "power2.out",
          scrollTrigger: {
            trigger: rail,
            start: "top 86%",
            once: true,
          },
        });
      });

      // Subtle scroll parallax on ambient scatter stickers
      gsap.utils.toArray<HTMLElement>("[data-gsap-parallax]").forEach((el) => {
        gsap.to(el, {
          y: -36,
          ease: "none",
          scrollTrigger: {
            trigger: document.body,
            start: "top top",
            end: "bottom bottom",
            scrub: 1.2,
          },
        });
      });

      // Top drafting caliper progress bar
      gsap.to("[data-gsap-caliper]", {
        scaleX: 1,
        ease: "none",
        scrollTrigger: {
          trigger: document.documentElement,
          start: "top top",
          end: "bottom bottom",
          scrub: true,
        },
      });
    });

    return () => {
      ctx.revert();
      if (rafCallback) gsap.ticker.remove(rafCallback);
      lenis?.destroy();
      lenisRef.current = null;
    };
  }, []);

  const scrollTo = useCallback(
    (target: string | number | HTMLElement, opts?: { offset?: number; duration?: number }) => {
      if (lenisRef.current) {
        lenisRef.current.scrollTo(target, {
          offset: opts?.offset ?? -80,
          duration: opts?.duration ?? 1.1,
        });
        return;
      }
      if (typeof target === "string") {
        document.querySelector(target)?.scrollIntoView({ behavior: "smooth" });
      } else if (typeof target === "number") {
        window.scrollTo({ top: target, behavior: "smooth" });
      } else {
        target.scrollIntoView({ behavior: "smooth" });
      }
    },
    [],
  );

  const stop = useCallback(() => {
    lenisRef.current?.stop();
  }, []);

  const start = useCallback(() => {
    lenisRef.current?.start();
  }, []);

  const getLenis = useCallback(() => lenisRef.current, []);

  return (
    <SmoothScrollContext.Provider value={{ scrollTo, stop, start, getLenis }}>
      <div
        data-gsap-caliper
        aria-hidden="true"
        className="pointer-events-none fixed top-0 right-0 left-0 z-50 h-[3px] origin-left scale-x-0 bg-gradient-to-r from-[var(--color-accent)] via-[var(--color-accent-on-mat)] to-[var(--color-accent-secondary)]"
      />
      {children}
    </SmoothScrollContext.Provider>
  );
}

export function animateFilteredCards(container: HTMLElement | null) {
  if (!container) return;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  const cards = container.querySelectorAll("[data-project-card]");
  if (cards.length === 0) return;

  gsap.fromTo(
    cards,
    { y: 18, opacity: 0, scale: 0.97 },
    {
      y: 0,
      opacity: 1,
      scale: 1,
      duration: 0.42,
      stagger: 0.045,
      ease: "power2.out",
      clearProps: "transform",
    },
  );
}
