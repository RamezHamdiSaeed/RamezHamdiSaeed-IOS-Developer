import { FileText, MapPin } from 'lucide-react';
import { education, experiences } from '../data';
import { FadeIn } from './FadeIn';

interface ExperienceSectionProps {
  onOpenCv: () => void;
}

export function ExperienceSection({ onOpenCv }: ExperienceSectionProps) {
  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="relative z-10 -mt-10 sm:-mt-12 md:-mt-14 bg-[#0B132B] rounded-t-[40px] sm:rounded-t-[50px] md:rounded-t-[60px] px-5 sm:px-8 md:px-10 pt-20 sm:pt-24 md:pt-32 pb-28 sm:pb-36"
    >
      <div className="max-w-5xl mx-auto">
        <FadeIn delay={0} y={40} className="flex flex-col items-center mb-16 sm:mb-20 md:mb-24">
          <h2
            id="experience-heading"
            className="hero-heading font-black uppercase leading-none tracking-tight text-center text-[clamp(3rem,12vw,160px)]"
          >
            Experience
          </h2>
          <button
            type="button"
            onClick={onOpenCv}
            className="mt-8 inline-flex items-center justify-center gap-2.5 whitespace-nowrap rounded-full border-2 border-[#5BC0BE] text-[#E6F1F5] font-medium uppercase tracking-widest px-8 py-3 text-xs sm:text-sm transition-colors duration-200 hover:bg-[#5BC0BE]/15 cursor-pointer"
          >
            <FileText className="w-4 h-4 text-[#5BC0BE]" aria-hidden="true" />
            <span>View / Download CV</span>
          </button>
        </FadeIn>

        {/* Vertical timeline */}
        <div className="relative pl-8 sm:pl-12">
          <div
            aria-hidden="true"
            className="absolute left-2.5 sm:left-3.5 top-3 bottom-3 w-px bg-[#3A506B]/60"
          />

          <div className="flex flex-col gap-6 sm:gap-8">
            {experiences.map((exp, index) => (
              <FadeIn
                key={`${exp.company}-${exp.period}`}
                as="article"
                delay={index * 0.1}
                y={30}
                className="relative"
              >
                {/* Timeline glowing node */}
                <span
                  aria-hidden="true"
                  className="timeline-dot-glow absolute -left-[27px] sm:-left-[39px] top-8 w-3.5 h-3.5 rounded-full bg-[#E6F1F5] border-2 border-[#5BC0BE]"
                />

                <div className="rounded-3xl border border-[#3A506B]/65 bg-gradient-to-br from-[#1C2541] to-[#0B132B] p-6 sm:p-8 md:p-10 transition-colors duration-200 hover:border-[#5BC0BE]/60">
                  <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-2 mb-3">
                    <div>
                      <h3 className="text-[#E6F1F5] font-bold uppercase tracking-tight text-[clamp(1.2rem,2.4vw,1.9rem)] leading-tight">
                        {exp.role}
                      </h3>
                      <p className="text-[#5BC0BE] font-medium text-base sm:text-lg mt-1">
                        {exp.company}
                      </p>
                    </div>

                    <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs sm:text-sm text-[#E6F1F5]/70 font-light uppercase tracking-wider shrink-0">
                      <span className="tabular-nums">{exp.period}</span>
                      <span aria-hidden="true">·</span>
                      <span className="inline-flex items-center gap-1">
                        <MapPin className="w-3.5 h-3.5 text-[#5BC0BE]" aria-hidden="true" />
                        {exp.location}
                      </span>
                    </div>
                  </div>

                  <p className="text-[#E6F1F5]/80 font-light leading-relaxed text-[clamp(0.9rem,1.5vw,1.1rem)]">
                    {exp.summary}
                  </p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>

        {/* Compact Education row */}
        <FadeIn delay={0.2} y={24} className="mt-14 sm:mt-20">
          <h3 className="text-[#5BC0BE] font-medium uppercase tracking-[0.22em] text-xs sm:text-sm mb-4 sm:mb-5 text-center sm:text-left">
            Education
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {education.map((edu) => (
              <div
                key={edu.institution}
                className="rounded-2xl border border-[#3A506B]/65 bg-[#1C2541]/75 px-6 py-5 flex flex-col gap-1.5"
              >
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <span className="text-[#E6F1F5] font-semibold uppercase tracking-wide text-sm sm:text-base">
                    {edu.institution}
                  </span>
                  <span className="text-[#5BC0BE]/85 font-light text-xs sm:text-sm tabular-nums">
                    {edu.details}
                  </span>
                </div>
                <p className="text-[#E6F1F5]/80 font-light text-sm sm:text-base leading-snug">
                  {edu.credential}
                </p>
              </div>
            ))}
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
