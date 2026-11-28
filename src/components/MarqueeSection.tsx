import { useReducedMotion } from 'motion/react';
import { useEffect, useRef, useState } from 'react';
import { marqueeRowOne, marqueeRowTwo, type MarqueeChip } from '../data';
import { DynamicIcon } from './IconMap';

const tripledRowOne: MarqueeChip[] = [
  ...marqueeRowOne,
  ...marqueeRowOne,
  ...marqueeRowOne,
];

const tripledRowTwo: MarqueeChip[] = [
  ...marqueeRowTwo,
  ...marqueeRowTwo,
  ...marqueeRowTwo,
];

export function MarqueeSection() {
  const prefersReducedMotion = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);
  const [offset, setOffset] = useState(0);

  useEffect(() => {
    if (prefersReducedMotion) {
      setOffset(0);
      return;
    }

    let frameId = 0;

    const updateOffset = () => {
      const section = sectionRef.current;
      if (!section) return;
      const sectionTop = section.offsetTop;
      const nextOffset = (window.scrollY - sectionTop + window.innerHeight) * 0.3;
      setOffset(nextOffset);
    };

    const handleScroll = () => {
      if (frameId) return;
      frameId = window.requestAnimationFrame(() => {
        frameId = 0;
        updateOffset();
      });
    };

    updateOffset();
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll, { passive: true });

    return () => {
      if (frameId) window.cancelAnimationFrame(frameId);
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
    };
  }, [prefersReducedMotion]);

  return (
    <section
      ref={sectionRef}
      aria-label="Technology stack"
      className="bg-[#0C0C0C] pt-24 sm:pt-32 md:pt-40 pb-10 overflow-hidden"
    >
      <div className="flex flex-col gap-3">
        {/* Row 1: moves RIGHT on scroll */}
        <div className="-ml-[1100px] sm:-ml-[1400px]">
          <div
            className="flex items-center gap-3 w-max"
            style={{
              transform: prefersReducedMotion
                ? 'translateX(0px)'
                : `translateX(${offset - 200}px)`,
              willChange: 'transform',
            }}
          >
            {tripledRowOne.map((item, idx) => (
              <div
                key={`row1-${item.label}-${idx}`}
                className="rounded-2xl border border-[#D7E2EA]/20 bg-gradient-to-br from-[#15101c] to-[#0C0C0C] px-8 h-[120px] sm:h-[150px] min-w-[280px] flex items-center justify-center gap-4 text-[#D7E2EA] font-black uppercase tracking-tight text-2xl sm:text-4xl shrink-0 select-none"
              >
                <DynamicIcon
                  name={item.icon}
                  className="w-6 h-6 sm:w-8 sm:h-8 text-[#D7E2EA]/80 shrink-0"
                  strokeWidth={2}
                />
                <span className="whitespace-nowrap">{item.label}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Row 2: moves LEFT on scroll */}
        <div className="-ml-[200px] sm:-ml-[300px]">
          <div
            className="flex items-center gap-3 w-max"
            style={{
              transform: prefersReducedMotion
                ? 'translateX(0px)'
                : `translateX(${-(offset - 200)}px)`,
              willChange: 'transform',
            }}
          >
            {tripledRowTwo.map((item, idx) => (
              <div
                key={`row2-${item.label}-${idx}`}
                className="rounded-2xl border border-[#D7E2EA]/20 bg-gradient-to-br from-[#15101c] to-[#0C0C0C] px-8 h-[120px] sm:h-[150px] min-w-[280px] flex items-center justify-center gap-4 text-[#D7E2EA] font-black uppercase tracking-tight text-2xl sm:text-4xl shrink-0 select-none"
              >
                <DynamicIcon
                  name={item.icon}
                  className="w-6 h-6 sm:w-8 sm:h-8 text-[#D7E2EA]/80 shrink-0"
                  strokeWidth={2}
                />
                <span className="whitespace-nowrap">{item.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
