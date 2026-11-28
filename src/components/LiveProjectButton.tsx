import type { ReactNode } from 'react';

interface LiveProjectButtonProps {
  label: string;
  href: string;
  icon?: ReactNode;
  external?: boolean;
  className?: string;
}

export function LiveProjectButton({
  label,
  href,
  icon,
  external,
  className = '',
}: LiveProjectButtonProps) {
  const isExternal =
    external ?? (href.startsWith('http://') || href.startsWith('https://'));

  return (
    <a
      href={href}
      target={isExternal ? '_blank' : undefined}
      rel={isExternal ? 'noopener noreferrer' : undefined}
      className={`inline-flex items-center justify-center gap-2.5 whitespace-nowrap shrink-0 rounded-full border-2 border-[#D7E2EA] text-[#D7E2EA] font-medium uppercase tracking-widest px-8 py-3 sm:px-10 sm:py-3.5 text-sm sm:text-base transition-colors duration-200 hover:bg-[#D7E2EA]/10 ${className}`}
    >
      {icon && <span className="inline-flex items-center shrink-0">{icon}</span>}
      <span>{label}</span>
    </a>
  );
}
