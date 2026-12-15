export default function LiveProjectButton({ href, label = 'Live Project' }: { href: string; label?: string }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-block whitespace-nowrap rounded-full border-2 border-paper px-8 py-3 text-sm font-medium uppercase tracking-widest text-paper transition-colors duration-200 hover:bg-paper/10 sm:px-10 sm:py-3.5 sm:text-base"
    >
      {label}
    </a>
  );
}
