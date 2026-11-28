import { AboutSection } from './components/AboutSection';
import { ContactSection } from './components/ContactSection';
import { ExperienceSection } from './components/ExperienceSection';
import { HeroSection } from './components/HeroSection';
import { MarqueeSection } from './components/MarqueeSection';
import { ProjectsSection } from './components/ProjectsSection';
import { ServicesSection } from './components/ServicesSection';
import { SocialRail } from './components/SocialRail';

export default function App() {
  return (
    <div className="min-h-screen bg-[#0C0C0C] text-[#D7E2EA] [overflow-x:clip]">
      <SocialRail />
      <main>
        <HeroSection />
        <MarqueeSection />
        <AboutSection />
        <ServicesSection />
        <ExperienceSection />
        <ProjectsSection />
      </main>
      <ContactSection />
    </div>
  );
}
