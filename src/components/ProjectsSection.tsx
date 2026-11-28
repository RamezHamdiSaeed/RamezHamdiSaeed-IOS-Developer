import { ExternalLink } from 'lucide-react';
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
  type MotionValue,
} from 'motion/react';
import { useRef } from 'react';
import { moreWork, projects, type ProjectItem } from '../data';
import { FadeIn } from './FadeIn';
import { DynamicIcon } from './IconMap';
import { LiveProjectButton } from './LiveProjectButton';

interface ProjectCardProps {
  project: ProjectItem;
  index: number;
  totalCards: number;
  progress: MotionValue<number>;
  reducedMotion: boolean;
}

function ProjectCard({
  project,
  index,
  totalCards,
  progress,
  reducedMotion,
}: ProjectCardProps) {
  const targetScale = 1 - (totalCards - 1 - index) * 0.03;
  const rangeStart = index * (1 / totalCards);
  const scale = useTransform(progress, [rangeStart, 1], [1, targetScale]);

  const cardInner = (
    <article
      className="w-full rounded-[40px] sm:rounded-[50px] md:rounded-[60px] border-2 border-[#5BC0BE]/70 bg-[#0B132B] p-4 sm:p-6 md:p-8 shadow-[0_-14px_45px_rgba(4,9,22,0.8)]"
      style={
        reducedMotion
          ? undefined
          : {
              position: 'relative',
              top: `${index * 20}px`,
            }
      }
    >
      {/* Top row: number, metadata, title, description, tech chips, CTA */}
      <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-5 lg:gap-8">
        <div className="flex flex-col sm:flex-row items-start gap-4 sm:gap-6 md:gap-8 flex-1 min-w-0">
          <span className="font-black leading-none tabular-nums text-[clamp(2.75rem,7vw,92px)] text-[#5BC0BE] shrink-0">
            {project.number}
          </span>

          <div className="flex flex-col gap-2 min-w-0">
            <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs sm:text-sm uppercase tracking-widest text-[#5BC0BE]/85 font-medium">
              <span>{project.category}</span>
              <span aria-hidden="true">·</span>
              <span>{project.organization}</span>
              <span aria-hidden="true">·</span>
              <span className="tabular-nums">{project.period}</span>
            </div>

            <h3 className="text-[#E6F1F5] font-black uppercase tracking-tight leading-none text-[clamp(1.6rem,3.4vw,2.75rem)]">
              {project.name}
            </h3>

            <p className="text-[#E6F1F5]/80 font-light leading-relaxed max-w-2xl text-[clamp(0.85rem,1.35vw,1.05rem)]">
              {project.description}
            </p>

            {project.secondaryLink && (
              <a
                href={project.secondaryLink.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs sm:text-sm text-[#5BC0BE] hover:text-[#E6F1F5] underline underline-offset-4 decoration-[#5BC0BE]/50 w-fit transition-colors duration-200"
              >
                <span>{project.secondaryLink.label}</span>
                <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            )}

            <div className="flex flex-wrap items-center gap-2 pt-1">
              {project.tech.map((techItem) => (
                <span
                  key={techItem}
                  className="text-[#E6F1F5]/90 text-[11px] sm:text-xs font-light uppercase tracking-wider border border-[#3A506B] bg-[#1C2541]/70 rounded-full px-3 py-1 whitespace-nowrap"
                >
                  {techItem}
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className="shrink-0 lg:pt-1">
          <LiveProjectButton
            label={project.buttonLabel}
            href={project.buttonHref}
            external={project.buttonExternal}
            icon={
              project.buttonIcon ? (
                <DynamicIcon name={project.buttonIcon} className="w-4 h-4" />
              ) : undefined
            }
          />
        </div>
      </div>

      {/* Bottom row: 40% / 60% showcase visual grid */}
      {/* TODO: replace with real screenshots */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-3 sm:gap-4 mt-5 sm:mt-6">
        {/* Left column (40%): 2 stacked panels */}
        <div className="md:col-span-5 flex flex-col gap-3 sm:gap-4">
          {/* Left top panel */}
          <div
            className="relative overflow-hidden rounded-[40px] sm:rounded-[50px] md:rounded-[60px] h-[clamp(130px,16vw,230px)] border border-[#5BC0BE]/25 flex items-end p-5 sm:p-6"
            style={{ background: project.visuals.topLeftGradient }}
          >
            {project.images?.topLeft ? (
              <img
                src={project.images.topLeft}
                alt={`${project.name} preview 1`}
                referrerPolicy="no-referrer"
                className="absolute inset-0 w-full h-full object-cover"
              />
            ) : (
              <>
                <div
                  aria-hidden="true"
                  className="panel-grid-overlay absolute inset-0 opacity-60"
                />
                <DynamicIcon
                  name={project.visuals.topLeftIcon}
                  className="absolute right-5 top-1/2 -translate-y-1/2 w-24 h-24 sm:w-28 sm:h-28 text-white/15"
                  strokeWidth={1.3}
                />
                <div className="relative z-10 flex flex-col">
                  <span className="text-[11px] uppercase tracking-[0.2em] text-white/70 font-light">
                    Architecture
                  </span>
                  <span className="text-white font-semibold uppercase tracking-tight text-sm sm:text-lg">
                    {project.visuals.topLeftCaption}
                  </span>
                </div>
              </>
            )}
          </div>

          {/* Left bottom panel */}
          <div
            className="relative overflow-hidden rounded-[40px] sm:rounded-[50px] md:rounded-[60px] h-[clamp(160px,22vw,340px)] border border-[#5BC0BE]/25 flex items-end p-5 sm:p-7"
            style={{ background: project.visuals.bottomLeftGradient }}
          >
            {project.images?.bottomLeft ? (
              <img
                src={project.images.bottomLeft}
                alt={`${project.name} preview 2`}
                referrerPolicy="no-referrer"
                className="absolute inset-0 w-full h-full object-cover"
              />
            ) : (
              <>
                <div
                  aria-hidden="true"
                  className="panel-grid-overlay absolute inset-0 opacity-50"
                />
                <DynamicIcon
                  name={project.visuals.bottomLeftIcon}
                  className="absolute -right-2 -bottom-2 w-32 h-32 sm:w-44 sm:h-44 text-white/15"
                  strokeWidth={1.2}
                />
                <div className="relative z-10 flex flex-col gap-1">
                  <span className="text-[11px] uppercase tracking-[0.2em] text-white/70 font-light">
                    Core Highlight
                  </span>
                  <span className="text-white font-bold uppercase tracking-tight text-base sm:text-xl leading-tight">
                    {project.visuals.bottomLeftCaption}
                  </span>
                </div>
              </>
            )}
          </div>
        </div>

        {/* Right column (60%): 1 tall panel with CSS iPhone mockup */}
        <div
          className="md:col-span-7 relative overflow-hidden rounded-[40px] sm:rounded-[50px] md:rounded-[60px] min-h-[290px] sm:min-h-[340px] h-full border border-[#5BC0BE]/25 flex items-center justify-center p-5 sm:p-8"
          style={{ background: project.visuals.rightGradient }}
        >
          {project.images?.right ? (
            <img
              src={project.images.right}
              alt={`${project.name} app showcase`}
              referrerPolicy="no-referrer"
              className="absolute inset-0 w-full h-full object-cover"
            />
          ) : (
            <>
              <div
                aria-hidden="true"
                className="panel-grid-overlay absolute inset-0 opacity-55"
              />

              {/* CSS iPhone mockup frame */}
              <div className="relative z-10 w-[230px] sm:w-[270px] rounded-[40px] border-[8px] border-[#0B132B] bg-[#1C2541]/95 shadow-[0_24px_60px_rgba(4,9,22,0.7)] px-4 pt-3 pb-5 flex flex-col gap-3.5">
                {/* Dynamic Island / notch */}
                <div
                  aria-hidden="true"
                  className="w-20 h-4 bg-[#0B132B] rounded-full mx-auto border border-[#5BC0BE]/20"
                />

                {/* App header inside phone */}
                <div className="pt-1 pb-2 border-b border-[#3A506B]/60">
                  <p className="text-[10px] uppercase tracking-[0.2em] text-[#5BC0BE]/85 font-light truncate">
                    {project.visuals.mockupSubtitle}
                  </p>
                  <p className="text-white font-bold uppercase tracking-tight text-lg leading-tight truncate mt-0.5">
                    {project.name}
                  </p>
                </div>

                {/* 3 UI rows inside phone */}
                <div className="flex flex-col gap-2.5">
                  {project.visuals.mockupRows.map((row) => (
                    <div
                      key={row.label}
                      className="rounded-2xl bg-[#0B132B]/70 border border-[#3A506B]/70 px-3.5 py-2.5 flex items-center justify-between gap-2"
                    >
                      <div className="flex items-center gap-2.5 min-w-0">
                        <span
                          aria-hidden="true"
                          className="w-2.5 h-2.5 rounded-full shrink-0"
                          style={{ backgroundColor: row.accent ?? '#5BC0BE' }}
                        />
                        <span className="text-[#E6F1F5] text-xs font-medium truncate">
                          {row.label}
                        </span>
                      </div>
                      <span className="text-[11px] text-[#5BC0BE] font-light tabular-nums shrink-0">
                        {row.meta}
                      </span>
                    </div>
                  ))}
                </div>

                {/* Home indicator bar */}
                <div
                  aria-hidden="true"
                  className="w-24 h-1 rounded-full bg-[#5BC0BE]/40 mx-auto mt-1"
                />
              </div>
            </>
          )}
        </div>
      </div>
    </article>
  );

  if (reducedMotion) {
    return <div className="mb-8 last:mb-0">{cardInner}</div>;
  }

  return (
    <div className="mb-8 md:mb-0 md:h-[85vh] md:min-h-[820px] md:sticky md:top-24 lg:top-32 flex items-start justify-center">
      <motion.div
        style={{ scale, transformOrigin: 'top center' }}
        className="w-full will-change-transform"
      >
        {cardInner}
      </motion.div>
    </div>
  );
}

export function ProjectsSection() {
  const prefersReducedMotion = useReducedMotion() ?? false;
  const stackRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: stackRef,
    offset: ['start start', 'end end'],
  });

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="relative z-10 -mt-10 sm:-mt-12 md:-mt-14 bg-[#0B132B] rounded-t-[40px] sm:rounded-t-[50px] md:rounded-t-[60px] px-4 sm:px-8 md:px-10 pt-20 sm:pt-24 md:pt-28 pb-16"
    >
      <div className="max-w-6xl mx-auto">
        <FadeIn delay={0} y={40}>
          <h2
            id="projects-heading"
            className="hero-heading font-black uppercase leading-none tracking-tight text-center text-[clamp(3rem,12vw,160px)] mb-12 sm:mb-16 md:mb-20"
          >
            Projects
          </h2>
        </FadeIn>

        {/* Sticky stacking cards container */}
        <div ref={stackRef} className="relative">
          {projects.map((project, index) => (
            <ProjectCard
              key={project.number}
              project={project}
              index={index}
              totalCards={projects.length}
              progress={scrollYProgress}
              reducedMotion={prefersReducedMotion}
            />
          ))}
        </div>

        {/* More work row */}
        <FadeIn delay={0.15} y={30} className="mt-20 sm:mt-28 md:mt-32">
          <h3 className="text-[#5BC0BE] font-medium uppercase tracking-[0.22em] text-xs sm:text-sm mb-5 text-center sm:text-left">
            More work
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {moreWork.map((item) => {
              const cardClass =
                'rounded-3xl border border-[#3A506B]/70 bg-[#1C2541]/60 p-6 transition-colors duration-200 hover:border-[#5BC0BE]/70';
              const cardInner = (
                <>
                  <h4 className="text-[#E6F1F5] font-semibold uppercase tracking-wide text-base sm:text-lg">
                    {item.title}
                  </h4>
                  <p className="text-[#E6F1F5]/70 font-light text-sm sm:text-base leading-relaxed mt-1.5">
                    {item.description}
                  </p>
                  {item.href && (
                    <span className="mt-3 inline-flex items-center gap-1.5 text-[#5BC0BE] text-xs uppercase tracking-widest">
                      <span>View</span>
                      <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                    </span>
                  )}
                </>
              );
              return item.href ? (
                <a
                  key={item.title}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={cardClass}
                >
                  {cardInner}
                </a>
              ) : (
                <div key={item.title} className={cardClass}>
                  {cardInner}
                </div>
              );
            })}
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
