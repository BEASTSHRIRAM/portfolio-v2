"use client";

import { useEffect, useState } from "react";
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
import { BlogsSection } from "@/components/sections/Blogs";
import { PortfolioTerminal } from "@/components/ui/PortfolioTerminal";
import { QuickTour } from "@/components/ui/QuickTour";
import { RoleFitDrawer } from "@/components/ui/RoleFitDrawer";
import { CommandPalette } from "@/components/ui/CommandPalette";
import type {
  ContributionDay,
  OssContribution,
} from "@/lib/githubContributions";
import type { BlogPost } from "@/lib/blogs";

type SiteShellProps = {
  initialContributions?: ContributionDay[];
  initialOssContributions?: OssContribution[];
  blogs: BlogPost[];
};

export function SiteShell({
  initialContributions,
  initialOssContributions,
  blogs,
}: SiteShellProps) {
  const [terminalOpen, setTerminalOpen] = useState(false);
  const [roleFitOpen, setRoleFitOpen] = useState(false);
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [tourActive, setTourActive] = useState(false);
  const [tourRunId, setTourRunId] = useState(0);

  const startTour = () => {
    setTourRunId((prev) => prev + 1);
    setTourActive(true);
  };

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setPaletteOpen((prev) => !prev);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <SoundProvider>
      <XactoProvider>
        <GsapChoreography>
          <CanvasBackground />
          <div className="relative overflow-x-clip">
            <XactoScratchLayer />
            <div className="relative z-10 mx-auto min-h-screen w-full max-w-[var(--content-max-canvas)] px-4 py-6 sm:px-6">
              <ScatterDecor />
              <FloatingNav
                onOpenTerminal={() => setTerminalOpen(true)}
                onStartTour={startTour}
                onOpenPalette={() => setPaletteOpen(true)}
                onOpenRoleFit={() => setRoleFitOpen(true)}
              />
              <main className="flex flex-col gap-[var(--space-2xl)] lg:gap-[var(--space-3xl)] [&>#hackathons]:-mt-2 lg:[&>#hackathons]:-mt-6">
                <ProfileSection
                  initialContributions={initialContributions}
                  initialOssContributions={initialOssContributions}
                  onOpenTerminal={() => setTerminalOpen(true)}
                  onStartTour={startTour}
                  onOpenRoleFit={() => setRoleFitOpen(true)}
                />
                <AchievementsSection />
                <SkillsSection />
                <TimelineSection />
                <CertificationsSection />
                <ProjectsSection />
                <BlogsSection posts={blogs} />
              </main>
              <Footer onOpenTerminal={() => setTerminalOpen(true)} />
            </div>
          </div>
          <PortfolioTerminal open={terminalOpen} onClose={() => setTerminalOpen(false)} />
          <RoleFitDrawer open={roleFitOpen} onClose={() => setRoleFitOpen(false)} />
          <CommandPalette
            open={paletteOpen}
            onClose={() => setPaletteOpen(false)}
            onOpenTerminal={() => setTerminalOpen(true)}
            onStartTour={startTour}
            onOpenRoleFit={() => setRoleFitOpen(true)}
            blogs={blogs}
          />
          <QuickTour
            key={tourRunId}
            active={tourActive}
            onClose={() => setTourActive(false)}
          />
        </GsapChoreography>
      </XactoProvider>
    </SoundProvider>
  );
}
