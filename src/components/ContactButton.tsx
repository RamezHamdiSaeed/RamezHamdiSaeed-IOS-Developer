interface ContactButtonProps {
  label: string;
  href: string;
  className?: string;
}

export function ContactButton({ label, href, className = '' }: ContactButtonProps) {
  const isExternal = href.startsWith('http://') || href.startsWith('https://');

  return (
    <a
      href={href}
      target={isExternal ? '_blank' : undefined}
      rel={isExternal ? 'noopener noreferrer' : undefined}
      className={`contact-btn inline-flex items-center justify-center whitespace-nowrap shrink-0 rounded-full text-white font-medium uppercase tracking-widest px-8 py-3 sm:px-10 sm:py-3.5 md:px-12 md:py-4 text-xs sm:text-sm md:text-base transition-transform duration-200 hover:scale-[1.03] active:scale-[0.98] ${className}`}
    >
      {label}
    </a>
  );
}
