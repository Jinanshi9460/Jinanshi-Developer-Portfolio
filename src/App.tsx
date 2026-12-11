import { useEffect, useRef, useState } from 'react';
import { PortfolioHeader } from './components/PortfolioHeader';
import { ContactModal } from './components/ContactModal';
import { GsapIntroOverlay } from './components/GsapIntroOverlay';
import { ProjectModal } from './components/ProjectModal';
import {
  BridgeOrbExpToFaq,
  BridgeParallaxBlobsSkillsToCap,
  BridgePlaneProjectsToSkills,
  BridgePortalCapToExperience,
  BridgeWormHeroToAbout,
} from './components/scroll/SectionScrollBridges';
import { AboutSketchSection } from './components/sections/AboutSketchSection';
import { EngineeringShowcaseCardsSection } from './components/sections/EngineeringShowcaseCardsSection';
import { ExperienceAndEvidenceSection } from './components/sections/ExperienceAndEvidenceSection';
import { FaqAndFooterSection } from './components/sections/FaqAndFooterSection';
import { HeroSketchSection } from './components/sections/HeroSketchSection';
import { ProjectsShowcaseSection } from './components/sections/ProjectsShowcaseSection';
import { SkillsBentoGrid } from './components/sections/SkillsBentoGrid';
import type { ProjectItem } from './data/portfolioData';
import { usePortfolioScrollChoreography } from './hooks/usePortfolioScrollChoreography';

export default function App() {
  const rootRef = useRef<HTMLDivElement | null>(null);
  const [theme, setTheme] = useState<'light' | 'dark'>('light');
  const [showIntro, setShowIntro] = useState(true);
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [isContactOpen, setIsContactOpen] = useState(false);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
  }, [theme]);

  usePortfolioScrollChoreography(rootRef, !showIntro);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));
  };

  return (
    <div ref={rootRef} className="bg-dot-grid min-h-screen w-full text-[var(--text-primary)]">
      {showIntro && <GsapIntroOverlay onComplete={() => setShowIntro(false)} />}

      <PortfolioHeader
        theme={theme}
        onToggleTheme={toggleTheme}
        onOpenContact={() => setIsContactOpen(true)}
      />

      <div id="smooth-wrapper" className="w-full">
        <div id="smooth-content" className="w-full">
          <main className="w-full">
            <HeroSketchSection onOpenContact={() => setIsContactOpen(true)} />
            <BridgeWormHeroToAbout />
            <AboutSketchSection />
            <ProjectsShowcaseSection onSelectProject={setSelectedProject} />
            <BridgePlaneProjectsToSkills />
            <SkillsBentoGrid />
            <BridgeParallaxBlobsSkillsToCap />
            <EngineeringShowcaseCardsSection />
            <BridgePortalCapToExperience />
            <ExperienceAndEvidenceSection />
            <BridgeOrbExpToFaq />
            <FaqAndFooterSection
              theme={theme}
              onToggleTheme={toggleTheme}
              onOpenContact={() => setIsContactOpen(true)}
            />
          </main>
        </div>
      </div>

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
      <ContactModal
        isOpen={isContactOpen}
        onClose={() => setIsContactOpen(false)}
      />
    </div>
  );
}
