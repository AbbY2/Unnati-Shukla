import localFont from 'next/font/local';

// ── Living Atlas typography, all self-hosted from Bunny Fonts (no Google) ──

// Be Vietnam Pro — body & UI voice (brand commitment). Drives --font-sans.
export const beVietnamPro = localFont({
  src: [
    { path: '../../public/fonts/bvp-300.woff2', weight: '300', style: 'normal' },
    { path: '../../public/fonts/bvp-400.woff2', weight: '400', style: 'normal' },
    { path: '../../public/fonts/bvp-500.woff2', weight: '500', style: 'normal' },
    { path: '../../public/fonts/bvp-600.woff2', weight: '600', style: 'normal' },
    { path: '../../public/fonts/bvp-700.woff2', weight: '700', style: 'normal' },
    { path: '../../public/fonts/bvp-300-italic.woff2', weight: '300', style: 'italic' },
    { path: '../../public/fonts/bvp-400-italic.woff2', weight: '400', style: 'italic' },
    { path: '../../public/fonts/bvp-500-italic.woff2', weight: '500', style: 'italic' },
  ],
  variable: '--font-sans',
  display: 'swap',
  fallback: ['system-ui', 'sans-serif'],
});

// Spectral — the atlas display serif: scientific-editorial, drives --font-display.
// Italic is the emphasis voice (replaces gradient text).
export const spectral = localFont({
  src: [
    { path: '../../public/fonts/spectral-latin-400-normal.woff2', weight: '400', style: 'normal' },
    { path: '../../public/fonts/spectral-latin-500-normal.woff2', weight: '500', style: 'normal' },
    { path: '../../public/fonts/spectral-latin-400-italic.woff2', weight: '400', style: 'italic' },
  ],
  variable: '--font-display',
  display: 'swap',
  fallback: ['Georgia', 'serif'],
});

// Spline Sans Mono — atlas annotation/label register (measurements, specimen
// labels, tracked small-caps). Drives --font-mono.
export const splineMono = localFont({
  src: [
    { path: '../../public/fonts/spline-sans-mono-latin-400-normal.woff2', weight: '400', style: 'normal' },
    { path: '../../public/fonts/spline-sans-mono-latin-500-normal.woff2', weight: '500', style: 'normal' },
  ],
  variable: '--font-mono',
  display: 'swap',
  fallback: ['ui-monospace', 'monospace'],
});
