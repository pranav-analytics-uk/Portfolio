import { GRADIENT_BUTTON } from '../theme';

export default function ContactButton({ href = '#contact', label = 'Contact Me' }: { href?: string; label?: string }) {
  const external = href.startsWith('http');
  return (
    <a
      href={href}
      {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
      className="inline-block whitespace-nowrap rounded-full px-8 py-3 text-xs font-medium uppercase tracking-widest text-paper transition-transform duration-200 hover:scale-[1.03] sm:px-10 sm:py-3.5 sm:text-sm md:px-12 md:py-4 md:text-base"
      style={GRADIENT_BUTTON}
    >
      {label}
    </a>
  );
}
