import { Github, Linkedin, Mail } from 'lucide-react';
import { personalData } from '../data';

export function SocialRail() {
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
      <div className="w-px h-10 bg-[#D7E2EA]/25" aria-hidden="true" />
      {items.map((item) => (
        <a
          key={item.label}
          href={item.href}
          target={item.external ? '_blank' : undefined}
          rel={item.external ? 'noopener noreferrer' : undefined}
          aria-label={item.label}
          className="text-[#D7E2EA]/70 hover:text-[#D7E2EA] transition-all duration-200 hover:-translate-y-0.5 p-1.5 rounded-full"
        >
          {item.icon}
        </a>
      ))}
      <div className="w-px h-10 bg-[#D7E2EA]/25" aria-hidden="true" />
    </aside>
  );
}
