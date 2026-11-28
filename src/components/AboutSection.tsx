import { Code2, CreditCard, Music, Smartphone } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import type { ReactNode } from 'react';
import { personalData } from '../data';
import { AnimatedText } from './AnimatedText';
import { ContactButton } from './ContactButton';
import { FadeIn } from './FadeIn';

interface CornerTileProps {
  icon: ReactNode;
  positionClass: string;
  fadeDelay: number;
  fadeX: number;
  floatDelay: number;
}

function CornerGlassTile({
  icon,
  positionClass,
  fadeDelay,
  fadeX,
  floatDelay,
}: CornerTileProps) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute z-0 ${positionClass} w-[100px] sm:w-[140px] md:w-[180px] aspect-square`}
    >
      <FadeIn delay={fadeDelay} x={fadeX} y={0} duration={0.9} className="w-full h-full">
        <motion.div
          animate={
            prefersReducedMotion
              ? undefined
              : { y: [0, -12, 0] }
          }
          transition={
            prefersReducedMotion
              ? undefined
              : {
                  duration: 5,
                  repeat: Infinity,
                  ease: 'easeInOut',
                  delay: floatDelay,
                }
          }
          className="w-full h-full rounded-3xl p-[1.5px] bg-gradient-to-br from-[#5BC0BE]/55 via-[#3A506B]/60 to-[#1C2541]/40 glass-tile-glow opacity-55 sm:opacity-85 md:opacity-100"
        >
          <div className="w-full h-full rounded-[22.5px] bg-[#1C2541]/85 backdrop-blur-md flex items-center justify-center">
            {icon}
          </div>
        </motion.div>
      </FadeIn>
    </div>
  );
}

export function AboutSection() {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="relative min-h-screen flex items-center justify-center px-5 sm:px-8 md:px-10 py-20 overflow-hidden bg-[#0B132B]"
    >
      {/* Four decorative glass corner tiles */}
      <CornerGlassTile
        icon={<Smartphone className="w-10 h-10 sm:w-14 sm:h-14 md:w-16 md:h-16 text-[#5BC0BE]" strokeWidth={1.5} />}
        positionClass="top-[4%] left-[1%] sm:left-[2%] md:left-[4%]"
        fadeDelay={0.1}
        fadeX={-80}
        floatDelay={0}
      />
      <CornerGlassTile
        icon={<Music className="w-10 h-10 sm:w-14 sm:h-14 md:w-16 md:h-16 text-[#5BC0BE]" strokeWidth={1.5} />}
        positionClass="bottom-[8%] left-[3%] sm:left-[6%] md:left-[10%]"
        fadeDelay={0.25}
        fadeX={-80}
        floatDelay={1.2}
      />
      <CornerGlassTile
        icon={<Code2 className="w-10 h-10 sm:w-14 sm:h-14 md:w-16 md:h-16 text-[#5BC0BE]" strokeWidth={1.5} />}
        positionClass="top-[4%] right-[1%] sm:right-[2%] md:right-[4%]"
        fadeDelay={0.15}
        fadeX={80}
        floatDelay={0.6}
      />
      <CornerGlassTile
        icon={<CreditCard className="w-10 h-10 sm:w-14 sm:h-14 md:w-16 md:h-16 text-[#5BC0BE]" strokeWidth={1.5} />}
        positionClass="bottom-[8%] right-[3%] sm:right-[6%] md:right-[10%]"
        fadeDelay={0.3}
        fadeX={80}
        floatDelay={1.8}
      />

      {/* Centered narrative stack */}
      <div className="relative z-10 w-full max-w-4xl mx-auto flex flex-col items-center text-center">
        <div className="flex flex-col items-center gap-10 sm:gap-14 md:gap-16">
          <FadeIn delay={0} y={40}>
            <h2
              id="about-heading"
              className="hero-heading font-black uppercase leading-none tracking-tight text-center text-[clamp(3rem,12vw,160px)]"
            >
              About me
            </h2>
          </FadeIn>

          <div className="flex flex-col items-center gap-8 sm:gap-10">
            <AnimatedText
              text={personalData.aboutText}
              className="text-[#E6F1F5] font-medium text-center leading-relaxed max-w-[560px] text-[clamp(1rem,2vw,1.35rem)]"
            />

            <FadeIn delay={0.15} y={20}>
              <div className="flex flex-wrap items-center justify-center gap-3">
                {personalData.aboutPills.map((pill) => (
                  <span
                    key={pill}
                    className="text-[#E6F1F5] font-light uppercase tracking-wide text-xs sm:text-sm border border-[#5BC0BE]/40 bg-[#1C2541]/60 rounded-full px-5 py-2 whitespace-nowrap"
                  >
                    {pill}
                  </span>
                ))}
              </div>
            </FadeIn>
          </div>
        </div>

        <FadeIn delay={0.2} y={20} className="mt-16 sm:mt-20 md:mt-24">
          <ContactButton label="Contact Me" href="#contact" />
        </FadeIn>
      </div>
    </section>
  );
}
