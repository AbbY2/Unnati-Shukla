'use client';

import { motion } from 'framer-motion';

const EASE = [0.16, 1, 0.3, 1] as const;

// x, y, radius, drift
const specks: [number, number, number, number, number][] = [
  [120, 132, 5, 14, 26], [168, 96, 3.5, -10, 34], [206, 168, 6, 12, 20], [252, 118, 4, -14, 30],
  [292, 186, 5, 10, 24], [150, 214, 4, 16, 18], [232, 232, 3.5, -12, 22], [184, 262, 5, 12, 16],
  [276, 262, 4, -10, 20], [108, 254, 3, 12, 22], [318, 138, 3.5, -12, 28],
];
const threads = ['M138 160 C152 146 162 176 178 160', 'M236 196 C250 210 262 184 280 200', 'M196 128 C204 116 222 120 226 134'];

/**
 * What a detaching retina looks like from the inside: the same quiet street,
 * with one warning sign at a time laid over it. `sign` indexes the emergency signs.
 */
export default function WarningView({ sign }: { sign: number }) {
  const show = (i: number) => ({ initial: false as const, animate: { opacity: sign === i ? 1 : 0 }, transition: { duration: 0.6, ease: EASE } });
  return (
    <svg viewBox="0 0 400 400" className="h-auto w-full text-fg" fill="none" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <defs>
        <clipPath id="warn-field"><circle cx="200" cy="200" r="186" /></clipPath>
        <filter id="warn-soft" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="9" /></filter>
        <filter id="warn-glow" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="3" /></filter>
      </defs>
      <circle cx="200" cy="200" r="186" className="fill-bright" />
      <g clipPath="url(#warn-field)">
        {/* the street */}
        <g stroke="currentColor" strokeWidth="2.2" strokeOpacity="0.75">
          <path d="M0 286 H400" />
          <path d="M92 286 V186 L148 142 L204 186 V286" />
          <path d="M134 286 V236 H162 V286 M112 204 H130 V222 H112 Z M168 204 H186 V222 H168 Z" />
          <path d="M282 286 V214" />
          <path d="M282 222 C246 224 238 184 262 170 C258 138 306 136 304 168 C330 182 320 224 282 222 Z" />
          <path d="M282 246 L298 230 M282 238 L268 226" />
          <path d="M168 400 C176 350 172 316 156 286 M236 400 C222 350 196 316 176 286" strokeOpacity="0.4" />
          <circle cx="232" cy="96" r="17" />
        </g>

        {/* a sudden shower of floaters */}
        <motion.g {...show(0)}>
          {specks.map(([x, y, r, dx, dy], i) => (
            <motion.circle
              key={i}
              cx={x}
              cy={y}
              r={r}
              fill="currentColor"
              fillOpacity="0.78"
              animate={sign === 0 ? { x: [0, dx, 0], y: [-dy, dy, -dy] } : { x: 0, y: 0 }}
              transition={sign === 0 ? { duration: 5 + (i % 4), repeat: Infinity, ease: 'easeInOut' } : { duration: 0 }}
            />
          ))}
          {threads.map((d, i) => (
            <motion.path
              key={d}
              d={d}
              stroke="currentColor"
              strokeWidth="3"
              strokeOpacity="0.6"
              animate={sign === 0 ? { x: [0, 12 - i * 10, 0], y: [-8, 18, -8] } : { x: 0, y: 0 }}
              transition={sign === 0 ? { duration: 6 + i, repeat: Infinity, ease: 'easeInOut' } : { duration: 0 }}
            />
          ))}
        </motion.g>

        {/* flashes at the edge of sight: slow, well under three a second */}
        <motion.g {...show(1)} className="text-accent-live" stroke="currentColor">
          {['M340 92 A176 176 0 0 1 372 236', 'M322 112 A150 150 0 0 1 346 220', 'M44 118 A176 176 0 0 0 28 224'].map((d, i) => (
            <motion.path
              key={d}
              d={d}
              strokeWidth={i === 1 ? 6 : 11}
              filter="url(#warn-glow)"
              animate={sign === 1 ? { opacity: [0.15, 1, 0.15] } : { opacity: 1 }}
              transition={sign === 1 ? { duration: 1.8, delay: i * 0.35, repeat: Infinity, ease: 'easeInOut' } : { duration: 0 }}
            />
          ))}
        </motion.g>

        {/* the curtain */}
        <motion.g {...show(2)}>
          <motion.path
            d="M-60 -60 H252 C228 40 262 120 226 208 C196 290 226 350 196 460 H-60 Z"
            fill="#0d0f12"
            fillOpacity="0.93"
            filter="url(#warn-soft)"
            initial={false}
            animate={{ x: sign === 2 ? 0 : -300 }}
            transition={{ duration: sign === 2 ? 2.6 : 0.4, ease: EASE }}
          />
        </motion.g>
      </g>
      <circle cx="200" cy="200" r="186" stroke="currentColor" strokeWidth="2.4" strokeOpacity="0.6" />
    </svg>
  );
}
