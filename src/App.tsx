import { useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { DEFAULT_DOT_CONFIG, DotGridConfig, PROFILE } from './data/portfolio';
import { useGithubStats } from './hooks/useGithubStats';
import { InteractiveDotGrid } from './components/InteractiveDotGrid';
import { CustomCursor } from './components/CustomCursor';
import { TopHoverNav } from './components/TopHoverNav';
import { DetailSheet, SheetState } from './components/DetailSheet';
import { HomeSection } from './components/sections/HomeSection';
import { ProjectsGallerySection } from './components/sections/ProjectsGallerySection';
import { ExperienceTimelineSection } from './components/sections/ExperienceTimelineSection';
import { SkillsScrollSection } from './components/sections/SkillsScrollSection';
import { AwardsScrollSection } from './components/sections/AwardsScrollSection';
import { ContactScrollSection } from './components/sections/ContactScrollSection';

export default function App() {
  const [dotConfig, setDotConfig] = useState<DotGridConfig>(DEFAULT_DOT_CONFIG);
  const [sheet, setSheet] = useState<SheetState>(null);

  const github = useGithubStats(PROFILE.links.githubUsername);

  return (
    <MotionConfig reducedMotion="user">
      {/* overflow-x-clip keeps position: sticky working across all sections */}
      <div className="relative min-h-screen w-full overflow-x-clip bg-white text-[#0A0A0A]">
        {/* Interactive magnifying dot-matrix canvas background */}
        <InteractiveDotGrid config={dotConfig} />

        {/* Desktop custom pointer follower */}
        <CustomCursor />

        {/* Corner anchors + centered auto-revealing pill navbar */}
        <TopHoverNav dotConfig={dotConfig} onDotConfigChange={setDotConfig} />

        {/* Main sections */}
        <main className="relative z-10 w-full">
          <HomeSection />
          <ProjectsGallerySection
            onOpenProject={(project) => setSheet({ type: 'project', project })}
          />
          <ExperienceTimelineSection />
          <SkillsScrollSection />
          <AwardsScrollSection />
          <ContactScrollSection
            githubProfile={github.profile}
            isGithubLoading={github.isLoading}
            isGithubLive={github.isLive}
            onRefreshGithub={github.refresh}
            onOpenGithub={() => setSheet({ type: 'github' })}
          />
        </main>

        {/* Slide-over portal drawer over soft frosted blur */}
        <DetailSheet
          sheet={sheet}
          onClose={() => setSheet(null)}
          githubProfile={github.profile}
          githubRepos={github.repos}
          isGithubLoading={github.isLoading}
          isGithubLive={github.isLive}
          lastSynced={github.lastSynced}
          onRefreshGithub={github.refresh}
        />
      </div>
    </MotionConfig>
  );
}
