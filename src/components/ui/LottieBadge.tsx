"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import type { LottieHandle } from "lottie-react";
import aiPulseData from "@/assets/lottie/ai-pulse.json";
import trophySparkleData from "@/assets/lottie/trophy-sparkle.json";
import rocketOrbitData from "@/assets/lottie/rocket-orbit.json";
import { cn } from "@/lib/utils";

const LottiePlayer = dynamic(
  () => import("lottie-react").then((mod) => mod.Lottie),
  { ssr: false },
);

export type LottieKind = "ai-pulse" | "trophy-sparkle" | "rocket-orbit";

const ANIMATION_DATA: Record<LottieKind, object> = {
  "ai-pulse": aiPulseData,
  "trophy-sparkle": trophySparkleData,
  "rocket-orbit": rocketOrbitData,
};

type LottieBadgeProps = {
  kind: LottieKind;
  size?: number;
  className?: string;
  label?: string;
};

export function LottieBadge({ kind, size = 24, className, label }: LottieBadgeProps) {
  const lottieRef = useRef<LottieHandle>(null);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (mq.matches) return;

    const timer = window.setTimeout(() => {
      if (!paused) {
        lottieRef.current?.play();
      }
    }, 120);

    return () => window.clearTimeout(timer);
  }, [paused]);

  const togglePause = () => {
    setPaused((prev) => {
      const next = !prev;
      if (next) lottieRef.current?.pause();
      else lottieRef.current?.play();
      return next;
    });
  };

  return (
    <button
      type="button"
      onClick={togglePause}
      title={paused ? "Resume animation" : "Pause animation"}
      aria-label={label ?? (paused ? "Resume animation" : "Pause animation")}
      aria-pressed={paused}
      className={cn(
        "inline-flex shrink-0 cursor-pointer items-center justify-center rounded-full focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[var(--color-focus)]",
        className,
      )}
      style={{ width: size, height: size }}
    >
      <LottiePlayer
        lottieRef={lottieRef}
        src={ANIMATION_DATA[kind]}
        loop
        autoplay={false}
        style={{ width: size, height: size }}
      />
    </button>
  );
}
