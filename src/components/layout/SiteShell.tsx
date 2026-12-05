"use client";

import { useState } from "react";
import { CanvasBackground } from "@/components/canvas/CanvasBackground";
import { FloatingNav } from "@/components/layout/FloatingNav";
import { Footer } from "@/components/layout/Footer";
import { ScatterDecor } from "@/components/decor/ScatterDecor";
import { XactoProvider, XactoScratchLayer } from "@/components/decor/XactoProvider";
import { SoundProvider } from "@/components/sound/SoundProvider";
import { GsapChoreography } from "@/components/motion/GsapChoreography";
import { ProfileSection } from "@/components/sections/Profile";
import { AchievementsSection } from "@/components/sections/Achievements";
import { SkillsSection } from "@/components/sections/Skills";
import { TimelineSection } from "@/components/sections/Timeline";
import { CertificationsSection } from "@/components/sections/Certifications";
import { ProjectsSection } from "@/components/sections/Projects";
import { PortfolioTerminal } from "@/components/ui/PortfolioTerminal";
import type { ContributionDay } from "@/lib/githubContributions";

type SiteShellProps = {
  initialContributions?: ContributionDay[];
};

export function SiteShell({ initialContributions }: SiteShellProps) {
  const [terminalOpen, setTerminalOpen] = useState(false);

  return (
    <SoundProvider>
      <XactoProvider>
        <GsapChoreography>
          <CanvasBackground />
          <div className="relative overflow-x-clip">
            <XactoScratchLayer />
            <div className="relative z-10 mx-auto min-h-screen w-full max-w-[var(--content-max-canvas)] px-4 py-6 sm:px-6">
              <ScatterDecor />
              <FloatingNav onOpenTerminal={() => setTerminalOpen(true)} />
              <main className="flex flex-col gap-[var(--space-2xl)] lg:gap-[var(--space-3xl)] [&>#hackathons]:-mt-2 lg:[&>#hackathons]:-mt-6">
                <ProfileSection
                  initialContributions={initialContributions}
                  onOpenTerminal={() => setTerminalOpen(true)}
                />
                <AchievementsSection />
                <SkillsSection />
                <TimelineSection />
                <CertificationsSection />
                <ProjectsSection />
              </main>
              <Footer onOpenTerminal={() => setTerminalOpen(true)} />
            </div>
          </div>
          <PortfolioTerminal open={terminalOpen} onClose={() => setTerminalOpen(false)} />
        </GsapChoreography>
      </XactoProvider>
    </SoundProvider>
  );
}
