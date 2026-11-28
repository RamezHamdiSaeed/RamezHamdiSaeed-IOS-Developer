import { useState } from 'react';
import { navLinks, personalData } from '../data';
import { ContactButton } from './ContactButton';
import { FadeIn } from './FadeIn';
import { Magnet } from './Magnet';

export function HeroSection() {
  const [portraitFailed, setPortraitFailed] = useState(false);

  return (
    <section
      id="home"
      aria-label="Introduction"
      className="relative h-screen min-h-[640px] flex flex-col justify-between bg-[#0C0C0C] [overflow-x:clip]"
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
              className="text-[#D7E2EA] font-medium uppercase tracking-wider text-sm md:text-lg lg:text-[1.4rem] whitespace-nowrap shrink-0 transition-opacity duration-200 hover:opacity-70 rounded-sm"
            >
              {link.label}
            </a>
          ))}
        </nav>
      </FadeIn>

      {/* Main oversized display heading */}
      <div className="relative z-20 w-full overflow-hidden px-3 sm:px-6 flex-1 flex flex-col justify-start">
        <FadeIn delay={0.15} y={40} className="w-full">
          <h1 className="hero-heading font-black uppercase tracking-tight leading-none whitespace-nowrap w-full text-center text-[13vw] sm:text-[14vw] md:text-[15vw] lg:text-[16vw] mt-6 sm:mt-4 md:-mt-5 select-none">
            Hi, i&apos;m {personalData.shortName}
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
            <div className="relative w-full aspect-[3/3.75] max-h-[56vh] sm:max-h-[60vh] rounded-t-[999px] overflow-hidden arch-portrait-glow bg-gradient-to-b from-[#18011F] via-[#120418] to-[#0C0C0C] border-t border-x border-[#D7E2EA]/20">
              {!portraitFailed ? (
                <>
                  {/* Soft luminous studio backdrop inside the arch so multiply blends away the white photo background while keeping skin tones crisp and natural */}
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_46%,#F2ECF8_0%,#D6C4E6_42%,#6E2A9E_78%,#18011F_100%)]"
                  />
                  <img
                    src={personalData.portrait}
                    alt={`${personalData.name} — ${personalData.role}`}
                    referrerPolicy="no-referrer"
                    onError={() => setPortraitFailed(true)}
                    className="relative z-10 w-full h-full object-cover object-[50%_18%] mix-blend-multiply contrast-[1.03]"
                  />
                  {/* Soft inner arch vignette and bottom fade into #0C0C0C */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 z-20 bg-[radial-gradient(ellipse_at_50%_42%,transparent_52%,rgba(24,1,31,0.58)_100%)]"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-[28%] bg-gradient-to-t from-[#0C0C0C] via-[#0C0C0C]/55 to-transparent"
                  />
                </>
              ) : (
                <div
                  role="img"
                  aria-label={`${personalData.name} monogram avatar`}
                  className="relative w-full h-full flex flex-col items-center justify-center bg-gradient-to-b from-[#7621B0]/45 via-[#18011F] to-[#0C0C0C]"
                >
                  <div
                    aria-hidden="true"
                    className="absolute inset-4 rounded-t-[999px] border border-[#D7E2EA]/15 pointer-events-none"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-8 rounded-t-[999px] border border-[#B600A8]/20 pointer-events-none"
                  />
                  <span className="hero-heading font-black tracking-tight leading-none text-[clamp(4.5rem,11vw,8.5rem)] select-none">
                    {personalData.initials}
                  </span>
                  <span className="mt-3 text-[#D7E2EA]/60 font-light uppercase tracking-[0.28em] text-xs sm:text-sm">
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
          <p className="text-[#D7E2EA] font-light uppercase tracking-wide leading-snug text-[clamp(0.75rem,1.4vw,1.5rem)] max-w-[160px] sm:max-w-[220px] md:max-w-[260px]">
            {personalData.heroSubtitle}
          </p>
        </FadeIn>

        <FadeIn delay={0.5} y={20}>
          <ContactButton label="Contact Me" href="#contact" />
        </FadeIn>
      </div>
    </section>
  );
}
