'use client';

import type { ReactNode } from 'react';

/**
 * Horizontal section of a human eye, drawn to real anatomy: light enters from
 * the right, is bent by the cornea and lens, and lands on the fovea; the optic
 * nerve leaves just beside it. One geometry, shared by the hero plate and the
 * scroll-driven journey, so both tell the same story about the same eye.
 */

export type EyePart = 'cornea' | 'lens' | 'vitreous' | 'macula' | 'retina' | 'nerve';

export const EYE = {
  // Outer wall, split where the optic nerve passes through it
  scleraTop: 'M503.8 165.3 A200 200 0 0 0 144.4 321.6',
  scleraBottom: 'M503.8 394.7 A200 200 0 0 1 154.6 354.9',
  choroidTop: 'M485.5 157.9 A190 190 0 0 0 154.2 319.5',
  choroidBottom: 'M485.5 402.1 A190 190 0 0 1 163.8 351.2',
  retinaTop: 'M430 124.1 A180 180 0 0 0 163.9 317.4',
  retinaBottom: 'M430 435.9 A180 180 0 0 1 173.1 347.4',
  vitreous:
    'M430 124.1 A180 180 0 0 0 163.9 317.4 L173.1 347.4 A180 180 0 0 0 430 435.9 C452 408 466 372 468 340 C430 318 430 242 468 220 C466 188 452 152 430 124.1 Z',
  corneaOuter: 'M503.8 165.3 A130 130 0 0 1 503.8 394.7',
  corneaInner: 'M500 173 A122 122 0 0 1 500 387',
  corneaFill:
    'M503.8 165.3 A130 130 0 0 1 503.8 394.7 L500 387 A122 122 0 0 0 500 173 Z',
  irisTop: 'M491 177 C497 196 502 216 502 236 C502 243 494 243 493 237 C491 215 486 197 480 185 Z',
  irisBottom: 'M491 383 C497 364 502 344 502 324 C502 317 494 317 493 323 C491 345 486 363 480 375 Z',
  lens: 'M470 222 C498 240 498 320 470 338 C430 318 430 242 470 222 Z',
  lensCore: 'M469 244 C485 256 485 304 469 316 C446 303 446 257 469 244 Z',
  zonules: 'M470 222 L474 184 M467 223 L467 178 M473 224 L480 187 M470 338 L474 376 M467 337 L467 382 M473 336 L480 373',
  nerveUpper: 'M144.4 321.6 C108 334 78 352 50 380',
  nerveLower: 'M154.6 354.9 C120 366 95 384 72 410',
  nerveFibres:
    'M150 330 C113 343 85 361 58 388 M152.5 338 C117 350 90 368 62 395 M154 346 C119 357 92 376 67 402',
  nerveFill:
    'M144.4 321.6 C108 334 78 352 50 380 L72 410 C95 384 120 366 154.6 354.9 Z',
  // Vessels fan out from the nerve head and hug the retinal surface
  vessels: [
    'M170 327 A172 172 0 0 1 281 118',
    'M174 328 A166 166 0 0 1 226 160',
    'M178 343 A172 172 0 0 0 370 449',
    'M182 341 A166 166 0 0 0 270 431',
  ],
  // Three parallel rays, refracted at cornea and lens, meeting at the fovea
  rays: [
    'M716 246 L568 246 L491 251 L444 255 L162 280',
    'M716 280 L162 280',
    'M716 314 L568 314 L491 309 L444 305 L162 280',
  ],
  fovea: { x: 160, y: 280 },
} as const;

type Props = {
  /** Which structure is being explained. Everything else steps back. */
  active?: EyePart | null;
  /** Adds the class that makes a stroke draw itself (hero only). */
  strokeClass?: string;
  strokeStyle?: (order: number) => React.CSSProperties | undefined;
  children?: ReactNode;
};

/** The static anatomy. Wrap it in your own <svg viewBox="0 0 720 560">. */
export function EyeAnatomy({ active = null, strokeClass = '', strokeStyle, children }: Props) {
  const on = (p: EyePart) => active === p;
  const tone = (p: EyePart) => (on(p) ? 'text-accent' : 'text-fg');
  const dim = (p: EyePart) => (active && !on(p) ? 0.42 : 1);
  const s = (order: number) => ({
    pathLength: 1,
    className: strokeClass,
    style: strokeStyle?.(order),
  });
  const ease = 'transition-[opacity,color] duration-500 ease-out';

  return (
    <g fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round">
      {/* vitreous: the clear gel, only visible as a tint when it is the subject */}
      <path
        d={EYE.vitreous}
        stroke="none"
        className={`fill-accent ${ease}`}
        style={{ opacity: on('vitreous') ? 0.16 : 0.03 }}
      />

      {/* outer wall */}
      <g className={`text-fg ${ease}`} style={{ opacity: active ? 0.5 : 1 }}>
        <path d={EYE.scleraTop} strokeWidth="3" {...s(0)} />
        <path d={EYE.scleraBottom} strokeWidth="3" {...s(0)} />
        <path d={EYE.choroidTop} strokeWidth="1" opacity="0.45" {...s(1)} />
        <path d={EYE.choroidBottom} strokeWidth="1" opacity="0.45" {...s(1)} />
      </g>

      {/* optic nerve */}
      <g className={`${tone('nerve')} ${ease}`} style={{ opacity: dim('nerve') }}>
        <path d={EYE.nerveFill} stroke="none" fill="currentColor" fillOpacity={on('nerve') ? 0.2 : 0.05} />
        <path d={EYE.nerveUpper} strokeWidth="2.2" {...s(4)} />
        <path d={EYE.nerveLower} strokeWidth="2.2" {...s(4)} />
        <path d={EYE.nerveFibres} strokeWidth="0.9" opacity="0.55" {...s(5)} />
      </g>

      {/* retina */}
      <g
        className={`${on('retina') ? 'text-accent' : 'text-fg'} ${ease}`}
        style={{ opacity: active && !on('retina') && !on('macula') ? 0.42 : 1 }}
      >
        <path d={EYE.retinaTop} strokeWidth={on('retina') ? 5 : 2.2} {...s(2)} />
        <path d={EYE.retinaBottom} strokeWidth={on('retina') ? 5 : 2.2} {...s(2)} />
      </g>

      {/* cornea */}
      <g className={`${tone('cornea')} ${ease}`} style={{ opacity: dim('cornea') }}>
        <path d={EYE.corneaFill} stroke="none" fill="currentColor" fillOpacity={on('cornea') ? 0.28 : 0.06} />
        <path d={EYE.corneaOuter} strokeWidth="2.4" {...s(3)} />
        <path d={EYE.corneaInner} strokeWidth="1.2" {...s(3)} />
      </g>

      {/* iris: solid leaves, so the pupil reads as an opening */}
      <g className={`text-fg ${ease}`} style={{ opacity: active ? 0.42 : 1 }}>
        <path d={EYE.irisTop} strokeWidth="1.4" fill="currentColor" fillOpacity="0.85" {...s(4)} />
        <path d={EYE.irisBottom} strokeWidth="1.4" fill="currentColor" fillOpacity="0.85" {...s(4)} />
        <path d={EYE.zonules} strokeWidth="0.8" opacity="0.6" {...s(5)} />
      </g>

      {/* lens */}
      <g className={`${tone('lens')} ${ease}`} style={{ opacity: dim('lens') }}>
        <path d={EYE.lens} strokeWidth="2" fill="currentColor" fillOpacity={on('lens') ? 0.24 : 0.05} {...s(4)} />
        <path d={EYE.lensCore} strokeWidth="0.9" opacity="0.5" {...s(5)} />
      </g>

      {/* macula, centred on the fovea */}
      <g className={`text-accent ${ease}`} style={{ opacity: active && !on('macula') ? 0.5 : 1 }}>
        <path
          d="M163 252 A180 180 0 0 0 163 308"
          strokeWidth={on('macula') ? 8 : 4}
          strokeOpacity={on('macula') ? 0.9 : 0.55}
          className="transition-[stroke-width] duration-500"
        />
      </g>
      {children}
    </g>
  );
}
