import { services } from '../data';
import { FadeIn } from './FadeIn';

export function ServicesSection() {
  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className="bg-white text-[#0C0C0C] rounded-t-[40px] sm:rounded-t-[50px] md:rounded-t-[60px] px-5 sm:px-8 md:px-10 pt-20 sm:pt-24 md:pt-32 pb-28 sm:pb-36 md:pb-44"
    >
      <div className="max-w-5xl mx-auto">
        <FadeIn delay={0} y={40}>
          <h2
            id="services-heading"
            className="text-[#0C0C0C] font-black uppercase text-center leading-none tracking-tight text-[clamp(3rem,12vw,160px)] mb-16 sm:mb-20 md:mb-28"
          >
            Services
          </h2>
        </FadeIn>

        <div className="w-full">
          {services.map((service, index) => (
            <FadeIn
              key={service.number}
              delay={index * 0.1}
              y={30}
              className="border-t border-[#0C0C0C]/15 last:border-b py-8 sm:py-10 md:py-12"
            >
              <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 sm:gap-10 md:gap-14">
                <span className="font-black leading-none tabular-nums text-[clamp(3rem,10vw,140px)] text-[#0C0C0C] shrink-0">
                  {service.number}
                </span>

                <div className="flex flex-col gap-2 sm:gap-3">
                  <h3 className="font-medium uppercase tracking-tight text-[clamp(1rem,2.2vw,2.1rem)] text-[#0C0C0C] leading-snug">
                    {service.title}
                  </h3>
                  <p className="font-light leading-relaxed max-w-2xl text-[clamp(0.85rem,1.6vw,1.25rem)] text-[#0C0C0C]/60">
                    {service.description}
                  </p>
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
