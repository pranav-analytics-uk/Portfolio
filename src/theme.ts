import type { CSSProperties } from 'react';

/** Shared look of the pill buttons (Contact Me, Download CV). Colours come from the
 *  CSS variables in index.css, so a palette change there updates both buttons. */
export const GRADIENT_BUTTON: CSSProperties = {
  background:
    'linear-gradient(123deg, rgb(var(--ink)) 7%, rgb(var(--copper-deep)) 40%, rgb(var(--copper)) 72%, rgb(var(--copper-light)) 100%)',
  boxShadow: '0px 4px 4px rgb(var(--copper) / 0.25), 4px 4px 12px rgb(var(--copper-deep)) inset',
  outline: '2px solid rgb(var(--paper))',
  outlineOffset: '-3px',
};
