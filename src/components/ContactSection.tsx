import { FileText, Github, Linkedin, Mail, Phone } from 'lucide-react';
import { personalData } from '../data';
import { ContactButton } from './ContactButton';
import { FadeIn } from './FadeIn';
import { LiveProjectButton } from './LiveProjectButton';

interface ContactSectionProps {
  onOpenCv: () => void;
}

export function ContactSection({ onOpenCv }: ContactSectionProps) {
  const contactLinks = [
    {
      label: 'Email',
      href: `mailto:${personalData.email}`,
      external: false,
      icon: <Mail className="w-4 h-4 sm:w-5 sm:h-5" aria-hidden="true" />,
    },
    {
      label: 'Phone',
      href: `tel:${personalData.phone}`,
      external: false,
      icon: <Phone className="w-4 h-4 sm:w-5 sm:h-5" aria-hidden="true" />,
    },
    {
      label: 'LinkedIn',
      href: personalData.linkedin,
      external: true,
      icon: <Linkedin className="w-4 h-4 sm:w-5 sm:h-5" aria-hidden="true" />,
    },
    {
      label: 'GitHub',
      href: personalData.github,
      external: true,
      icon: <Github className="w-4 h-4 sm:w-5 sm:h-5" aria-hidden="true" />,
    },
  ];

  return (
    <footer
      id="contact"
      aria-labelledby="contact-heading"
      className="bg-[#0B132B] text-center py-24 px-5 sm:px-8 md:px-10"
    >
      <div className="max-w-5xl mx-auto flex flex-col items-center">
        <FadeIn delay={0} y={40}>
          <h2
            id="contact-heading"
            className="hero-heading font-black uppercase leading-none tracking-tight text-center text-[clamp(3rem,12vw,160px)]"
          >
            Let&apos;s talk
          </h2>
        </FadeIn>

        <FadeIn delay={0.12} y={24} className="mt-6 sm:mt-8">
          <p className="text-[#E6F1F5] font-light text-[clamp(1rem,2vw,1.35rem)] leading-relaxed max-w-xl">
            {personalData.contactSubtitle}
          </p>
        </FadeIn>

        <FadeIn delay={0.22} y={24} className="mt-10 sm:mt-12 w-full">
          <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-4">
            {contactLinks.map((item) => (
              <LiveProjectButton
                key={item.label}
                label={item.label}
                href={item.href}
                external={item.external}
                icon={item.icon}
              />
            ))}
            <button
              type="button"
              onClick={onOpenCv}
              className="inline-flex items-center justify-center gap-2.5 whitespace-nowrap shrink-0 rounded-full border-2 border-[#5BC0BE] text-[#E6F1F5] font-medium uppercase tracking-widest px-8 py-3 sm:px-10 sm:py-3.5 text-sm sm:text-base transition-colors duration-200 hover:bg-[#5BC0BE]/15 cursor-pointer"
            >
              <FileText className="w-4 h-4 sm:w-5 sm:h-5" aria-hidden="true" />
              <span>View CV</span>
            </button>
          </div>
          <p className="mt-5 text-[#A9DCE0]/90 font-light text-xs sm:text-sm tracking-wide">
            <a
              href={`mailto:${personalData.email}`}
              className="hover:text-[#5BC0BE] underline-offset-4 hover:underline"
            >
              {personalData.email}
            </a>
            {' · '}
            <a
              href={`tel:${personalData.phone}`}
              className="hover:text-[#5BC0BE] underline-offset-4 hover:underline"
            >
              {personalData.phoneDisplay}
            </a>
          </p>
        </FadeIn>

        <FadeIn delay={0.32} y={24} className="mt-12 sm:mt-14">
          <ContactButton label="Email Me" href={`mailto:${personalData.email}`} />
        </FadeIn>

        <FadeIn delay={0.4} y={16} className="mt-20 sm:mt-24">
          <p className="text-[#E6F1F5]/50 font-light text-xs sm:text-sm tracking-wide">
            {personalData.copyright}
          </p>
        </FadeIn>
      </div>
    </footer>
  );
}
