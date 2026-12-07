import React from 'react';
import { HeroSection } from '@/components/sections/HeroSection';
import { AboutSection } from '@/components/sections/AboutSection';
import { AiVisualizationSection } from '@/components/sections/AiVisualizationSection';
import { CybersecurityLabSection } from '@/components/sections/CybersecurityLabSection';
import { AiSecurityBridgeSection } from '@/components/sections/AiSecurityBridgeSection';
import { ProjectsSection } from '@/components/sections/ProjectsSection';
import { JourneySection } from '@/components/sections/JourneySection';
import { ToolkitAndResearchSection } from '@/components/sections/ToolkitAndResearchSection';
import { ContactSection } from '@/components/sections/ContactSection';

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <AboutSection />
      <AiVisualizationSection />
      <CybersecurityLabSection />
      <AiSecurityBridgeSection />
      <ProjectsSection />
      <JourneySection />
      <ToolkitAndResearchSection />
      <ContactSection />
    </>
  );
}
