import { useState } from 'react';
import { AboutSection } from './components/AboutSection';
import { ContactSection } from './components/ContactSection';
import { CvModal } from './components/CvModal';
import { ExperienceSection } from './components/ExperienceSection';
import { HeroSection } from './components/HeroSection';
import { MarqueeSection } from './components/MarqueeSection';
import { ProjectsSection } from './components/ProjectsSection';
import { ServicesSection } from './components/ServicesSection';
import { SocialRail } from './components/SocialRail';

export default function App() {
  const [cvOpen, setCvOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[#0B132B] text-[#E6F1F5] [overflow-x:clip]">
      <div className="no-print">
        <SocialRail onOpenCv={() => setCvOpen(true)} />
        <main>
          <HeroSection onOpenCv={() => setCvOpen(true)} />
          <MarqueeSection />
          <AboutSection />
          <ServicesSection />
          <ExperienceSection onOpenCv={() => setCvOpen(true)} />
          <ProjectsSection />
        </main>
        <ContactSection onOpenCv={() => setCvOpen(true)} />
      </div>
      <CvModal open={cvOpen} onClose={() => setCvOpen(false)} />
    </div>
  );
}
