import { Download } from 'lucide-react';
import { PROFILE, asset } from '../data';
import { GRADIENT_BUTTON } from '../theme';

/** Gradient "Download CV" pill (same look as Contact Me). Renders nothing until PROFILE.cv points at a PDF in public/. */
// cv_download is tracked globally in analytics.ts (any link ending in .pdf)
export default function CvButton(_props: { placement: string }) {
  if (!PROFILE.cv) return null;
  return (
    <a
      href={asset(PROFILE.cv)}
      download="Pranav_Raj_Singh_CV.pdf"
      className="inline-flex items-center gap-2.5 whitespace-nowrap rounded-full px-8 py-3 text-xs font-medium uppercase tracking-widest text-paper transition-transform duration-200 hover:scale-[1.03] sm:px-10 sm:py-3.5 sm:text-sm md:px-12 md:py-4 md:text-base"
      style={GRADIENT_BUTTON}
    >
      <Download className="h-4 w-4" />
      Download CV
    </a>
  );
}
