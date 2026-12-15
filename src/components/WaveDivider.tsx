/** Layered glossy waves at the bottom of the hero (monochrome ramp). The last, solid wave is
 *  ramp-600, the colour the photo strip below starts with, so the two sections join seamlessly. */
export default function WaveDivider() {
  return (
    <svg
      aria-hidden
      className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-[16vh] min-h-[90px] w-full"
      viewBox="0 0 1440 200"
      preserveAspectRatio="none"
    >
      <path d="M0,120 C260,170 520,40 820,70 C1080,95 1260,20 1440,40 L1440,200 L0,200 Z" fill="rgb(var(--ramp-200) / 0.22)" />
      <path d="M0,150 C300,110 560,175 860,120 C1120,75 1300,120 1440,95 L1440,200 L0,200 Z" fill="rgb(var(--ramp-400) / 0.35)" />
      <path d="M0,180 C340,150 620,200 920,160 C1160,130 1320,165 1440,150 L1440,200 L0,200 Z" fill="rgb(var(--ramp-600))" />
    </svg>
  );
}
