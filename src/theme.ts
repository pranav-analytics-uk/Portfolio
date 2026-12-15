import type { CSSProperties } from 'react';

/** Shared look of the pill buttons (Contact Me, Download CV): a white pill with
 *  dark-green text (CBRE style), so it stands out on the green page. Colours come from index.css. */
export const GRADIENT_BUTTON: CSSProperties = {
  background: 'linear-gradient(123deg, rgb(var(--paper)) 0%, rgb(var(--paper)) 60%, rgb(var(--accent-light) / 0.35) 100%)',
  color: 'rgb(var(--ink-raised))',
  boxShadow: '0px 6px 18px rgb(0 0 0 / 0.18)',
  outline: '1px solid rgb(var(--paper))',
  outlineOffset: '-3px',
};
