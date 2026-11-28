import { FileText, Github, Linkedin, Mail } from 'lucide-react';
import { personalData } from '../data';

interface SocialRailProps {
  onOpenCv: () => void;
}

export function SocialRail({ onOpenCv }: SocialRailProps) {
  const items = [
    {
      label: 'GitHub',
      href: personalData.github,
      external: true,
      icon: <Github className="w-5 h-5" aria-hidden="true" />,
    },
    {
      label: 'LinkedIn',
      href: personalData.linkedin,
      external: true,
      icon: <Linkedin className="w-5 h-5" aria-hidden="true" />,
    },
    {
      label: 'Email Ramez Hamdi',
      href: `mailto:${personalData.email}`,
      external: false,
      icon: <Mail className="w-5 h-5" aria-hidden="true" />,
    },
  ];

  return (
    <aside
      aria-label="Social links"
      className="hidden md:flex fixed left-5 lg:left-7 top-1/2 -translate-y-1/2 z-40 flex-col items-center gap-5"
    >
      <div className="w-px h-10 bg-[#3A506B]" aria-hidden="true" />
      {items.map((item) => (
        <a
          key={item.label}
          href={item.href}
          target={item.external ? '_blank' : undefined}
          rel={item.external ? 'noopener noreferrer' : undefined}
          aria-label={item.label}
          className="text-[#E6F1F5]/70 hover:text-[#5BC0BE] transition-all duration-200 hover:-translate-y-0.5 p-1.5 rounded-full"
        >
          {item.icon}
        </a>
      ))}
      <button
        type="button"
        onClick={onOpenCv}
        aria-label="View CV"
        title="View / Download CV"
        className="text-[#E6F1F5]/70 hover:text-[#5BC0BE] transition-all duration-200 hover:-translate-y-0.5 p-1.5 rounded-full cursor-pointer"
      >
        <FileText className="w-5 h-5" aria-hidden="true" />
      </button>
      <div className="w-px h-10 bg-[#3A506B]" aria-hidden="true" />
    </aside>
  );
}
