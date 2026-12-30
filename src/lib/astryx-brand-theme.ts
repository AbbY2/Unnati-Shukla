import { defineTheme } from '@astryxdesign/core/theme';
import { neutralTheme } from '@astryxdesign/theme-neutral/built';

/**
 * Astryx theme tuned to Unnati Retina Clinic's identity:
 * - medical-blue accent (white label always passes contrast in both modes)
 * - Be Vietnam Pro typography, self-hosted via next/font (`--font-sans`)
 *
 * Extends the neutral base so every other token (surfaces, borders, radii,
 * motion) stays sensible; we only override what carries the brand.
 */
export const brandTheme = defineTheme({
  name: 'unnati',
  extends: neutralTheme,
  tokens: {
    // [light, dark] → light-dark(). Blue in both so button labels stay legible.
    '--color-accent': ['#0E4D92', '#2E86D8'],
    '--color-accent-muted': ['#E6F0FB', '#0C2A44'],
    '--color-icon-accent': ['#0E4D92', '#5CC8FF'],
  },
  typography: {
    body: { family: 'var(--font-sans)', fallbacks: 'system-ui, sans-serif' },
    heading: { family: 'var(--font-sans)', fallbacks: 'system-ui, sans-serif' },
  },
});
