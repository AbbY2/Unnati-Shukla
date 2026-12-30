import type { Config } from 'tailwindcss';
import plugin from 'tailwindcss/plugin';

const config: Config = {
  darkMode: 'class',
  // Astryx ships its own reset.css (@layer reset). Disabling Tailwind's own
  // (unlayered) preflight lets Astryx's layered component styles win; our
  // unlayered utilities still override both.
  corePlugins: { preflight: false },
  content: [
    './src/app/**/*.{ts,tsx}',
    './src/components/**/*.{ts,tsx}',
    './src/sections/**/*.{ts,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        // Living Atlas semantic tokens (flip light/dark). Alpha-enabled.
        fg: 'rgb(var(--fg) / <alpha-value>)',
        'fg-soft': 'rgb(var(--fg-soft) / <alpha-value>)',
        page: 'rgb(var(--page) / <alpha-value>)',
        alt: 'rgb(var(--alt) / <alpha-value>)',
        bright: 'rgb(var(--bright) / <alpha-value>)',
        accent: 'rgb(var(--accent) / <alpha-value>)',
        'accent-live': 'rgb(var(--accent-live) / <alpha-value>)',
        signal: 'rgb(var(--signal) / <alpha-value>)',
        line: 'var(--line)',
        'line-strong': 'var(--line-strong)',
        // Fixed atlas values (non-theme-flipping)
        paper: '#F5F0E6',
        ivory: '#FBF8F1',
        ink: '#18212A',
        // Legacy brand palette kept for reference / gradients in data
        medical: { blue: '#0E4D92', navy: '#071A33', deepnavy: '#04101F' },
        retina: {
          cyan: '#38E1FF',
          glow: '#5CC8FF',
          purple: '#7A5CFF',
          violet: '#A66BFF',
          emerald: '#25E0A4',
        },
      },
      fontFamily: {
        display: ['var(--font-display)', 'Georgia', 'serif'],
        sans: ['var(--font-sans)', 'system-ui', 'sans-serif'],
        mono: ['var(--font-mono)', 'ui-monospace', 'monospace'],
      },
      letterSpacing: {
        tightest: '-0.03em',
        tighter: '-0.02em',
      },
      transitionTimingFunction: {
        'out-strong': 'cubic-bezier(0.23, 1, 0.32, 1)',
        'in-out-strong': 'cubic-bezier(0.77, 0, 0.175, 1)',
      },
      transitionDuration: { 250: '250ms' },
      boxShadow: {
        // Ink shadows: offset + soft blur, tinted from ink (not black halos).
        // Old names mapped here so existing classes inherit atlas depth.
        atlas: '0 26px 64px -34px rgba(24,33,42,0.45)',
        'atlas-sm': '0 14px 36px -22px rgba(24,33,42,0.34)',
        glass: '0 14px 36px -22px rgba(24,33,42,0.34)',
        lift: '0 30px 72px -34px rgba(24,33,42,0.5)',
        glow: '0 20px 54px -24px rgba(14,77,146,0.4)',
      },
      keyframes: {
        'draw-in': {
          to: { strokeDashoffset: '0' },
        },
        float: {
          '0%,100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-12px)' },
        },
        'pulse-ring': {
          '0%': { transform: 'scale(0.8)', opacity: '0.6' },
          '70%,100%': { transform: 'scale(1.7)', opacity: '0' },
        },
        'scan-sweep': {
          '0%,100%': { transform: 'translateY(0%)', opacity: '0' },
          '10%,90%': { opacity: '1' },
          '50%': { transform: 'translateY(100%)' },
        },
      },
      animation: {
        float: 'float 7s ease-in-out infinite',
        'pulse-ring': 'pulse-ring 2.8s cubic-bezier(0.4,0,0.2,1) infinite',
        'scan-sweep': 'scan-sweep 4.5s ease-in-out infinite',
      },
    },
  },
  plugins: [
    // Phones held sideways, very low windows. A variant, not a `screens` entry:
    // a raw screen there switches off every max-* variant.
    plugin(({ addVariant }) => addVariant('short', '@media (max-height: 560px) and (orientation: landscape)')),
  ],
};

export default config;
