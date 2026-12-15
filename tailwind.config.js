/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      fontFamily: { sans: ['Figtree', 'sans-serif'] },
      // Palette lives in src/index.css (:root). Use these names, not hex codes.
      colors: {
        ink: 'rgb(var(--ink) / <alpha-value>)', // page background, dark text on light sections
        'ink-raised': 'rgb(var(--ink-raised) / <alpha-value>)', // cards / banners on the dark page
        paper: 'rgb(var(--paper) / <alpha-value>)', // main text on dark, light section backgrounds
        surface: 'rgb(var(--surface) / <alpha-value>)', // light section background
        charcoal: 'rgb(var(--charcoal) / <alpha-value>)', // text on light sections
        accent: 'rgb(var(--accent) / <alpha-value>)', // forest green accent
      },
    },
  },
  plugins: [],
};
