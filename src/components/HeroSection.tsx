import { FileText } from 'lucide-react';
import { useState } from 'react';
import { navLinks, personalData } from '../data';
import { ContactButton } from './ContactButton';
import { FadeIn } from './FadeIn';
import { Magnet } from './Magnet';

interface HeroSectionProps {
  onOpenCv: () => void;
}

export function HeroSection({ onOpenCv }: HeroSectionProps) {
  const [portraitFailed, setPortraitFailed] = useState(false);

  return (
    <section
      id="home"
      aria-label="Introduction"
      className="relative h-screen min-h-[640px] flex flex-col justify-between bg-[#0B132B] [overflow-x:clip]"
    >
      {/* Top navigation */}
      <FadeIn as="header" delay={0} y={-20} className="relative z-30 w-full">
        <nav
          aria-label="Primary navigation"
          className="w-full flex items-center justify-between px-6 md:px-10 pt-6 md:pt-8"
        >
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-[#E6F1F5] font-medium uppercase tracking-wider text-sm md:text-lg lg:text-[1.4rem] whitespace-nowrap shrink-0 transition-colors duration-200 hover:text-[#5BC0BE] rounded-sm"
            >
              {link.label}
            </a>
          ))}
        </nav>
      </FadeIn>

      {/* Main oversized display heading */}
      <div className="relative z-20 w-full overflow-hidden px-3 sm:px-6 flex-1 flex flex-col justify-start">
        <FadeIn delay={0.15} y={40} className="w-full">
          <h1 className="hero-heading font-black uppercase tracking-tight leading-none whitespace-nowrap w-full text-center text-[12.5vw] sm:text-[13.5vw] md:text-[14.5vw] lg:text-[15.2vw] mt-6 sm:mt-4 md:-mt-5 select-none">
            Hi, I&apos;m {personalData.shortName}
          </h1>
        </FadeIn>
      </div>

      {/* Centered magnetic arch portrait */}
      <div className="absolute left-1/2 -translate-x-1/2 z-10 w-[260px] sm:w-[340px] md:w-[400px] lg:w-[460px] top-1/2 -translate-y-1/2 sm:top-auto sm:translate-y-0 sm:bottom-0 pointer-events-auto">
        <FadeIn delay={0.6} y={30}>
          <Magnet
            padding={150}
            strength={3}
            activeTransition="transform 0.3s ease-out"
            inactiveTransition="transform 0.6s ease-in-out"
          >
            <div className="relative w-full aspect-[3/3.75] max-h-[56vh] sm:max-h-[60vh] rounded-t-[999px] overflow-hidden arch-portrait-glow bg-gradient-to-b from-[#1C2541] via-[#0B132B] to-[#0B132B] border-t border-x border-[#5BC0BE]/35">
              {!portraitFailed ? (
                <>
                  <img
                    src={personalData.portrait}
                    alt={`${personalData.name} — ${personalData.role}`}
                    referrerPolicy="no-referrer"
                    onError={() => setPortraitFailed(true)}
                    className="w-full h-full object-cover object-top"
                  />
                  {/* Soft bottom fade so the portrait merges smoothly into #0B132B */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 bottom-0 h-[26%] bg-gradient-to-t from-[#0B132B] via-[#0B132B]/45 to-transparent"
                  />
                </>
              ) : (
                <div
                  role="img"
                  aria-label={`${personalData.name} monogram avatar`}
                  className="relative w-full h-full flex flex-col items-center justify-center bg-gradient-to-b from-[#3A506B]/60 via-[#1C2541] to-[#0B132B]"
                >
                  <div
                    aria-hidden="true"
                    className="absolute inset-4 rounded-t-[999px] border border-[#5BC0BE]/25 pointer-events-none"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-8 rounded-t-[999px] border border-[#5BC0BE]/15 pointer-events-none"
                  />
                  <span className="hero-heading font-black tracking-tight leading-none text-[clamp(4.5rem,11vw,8.5rem)] select-none">
                    {personalData.initials}
                  </span>
                  <span className="mt-3 text-[#5BC0BE]/80 font-light uppercase tracking-[0.28em] text-xs sm:text-sm">
                    iOS Developer
                  </span>
                </div>
              )}
            </div>
          </Magnet>
        </FadeIn>
      </div>

      {/* Bottom hero bar */}
      <div className="relative z-20 w-full flex justify-between items-end px-6 md:px-10 pb-7 sm:pb-8 md:pb-10 gap-4">
        <FadeIn delay={0.35} y={20}>
          <p className="text-[#E6F1F5] font-light uppercase tracking-wide leading-snug text-[clamp(0.75rem,1.4vw,1.5rem)] max-w-[160px] sm:max-w-[220px] md:max-w-[260px]">
            {personalData.heroSubtitle}
          </p>
        </FadeIn>

        <FadeIn delay={0.5} y={20} className="flex flex-col sm:flex-row items-end sm:items-center gap-2.5 sm:gap-3">
          <button
            type="button"
            onClick={onOpenCv}
            className="inline-flex items-center justify-center gap-2 whitespace-nowrap shrink-0 rounded-full border-2 border-[#5BC0BE] bg-[#0B132B]/70 backdrop-blur-sm text-[#E6F1F5] font-medium uppercase tracking-widest px-6 py-2.5 sm:px-7 sm:py-3.5 text-xs sm:text-sm md:text-base transition-colors duration-200 hover:bg-[#5BC0BE]/15 cursor-pointer"
          >
            <FileText className="w-4 h-4 text-[#5BC0BE]" aria-hidden="true" />
            <span>View CV</span>
          </button>
          <ContactButton label="Contact Me" href="#contact" />
        </FadeIn>
      </div>
    </section>
  );
}
