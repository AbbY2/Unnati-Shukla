'use client';

import { useState } from 'react';
import { EYE, EyeAnatomy, type EyePart } from './EyeSection';

/**
 * Hero plate. The eye is engraved, then light arrives: three rays bend through
 * cornea and lens, meet at the fovea, and a signal leaves along the optic nerve.
 * Pointing at a label picks that structure out.
 */

const draw = (delay: number, dur: number): React.CSSProperties => ({
  animation: `draw-in ${dur}s cubic-bezier(0.23,1,0.32,1) ${delay}s forwards`,
});

const labels: { part: EyePart; text: string; x: number; y: number; anchor: 'start' | 'middle' | 'end'; line: string }[] = [
  { part: 'cornea', text: 'Cornea', x: 612, y: 140, anchor: 'start', line: 'M560 219 L608 148' },
  { part: 'lens', text: 'Lens', x: 548, y: 498, anchor: 'start', line: 'M462 326 L544 484' },
  { part: 'retina', text: 'Retina', x: 196, y: 52, anchor: 'end', line: 'M256 121 L202 56' },
  { part: 'macula', text: 'Fovea', x: 64, y: 202, anchor: 'middle', line: 'M154 276 L88 212' },
  { part: 'nerve', text: 'Optic nerve', x: 8, y: 478, anchor: 'start', line: 'M66 398 L66 452' },
];

export default function EyePlate() {
  const [active, setActive] = useState<EyePart | null>(null);

  return (
    <svg
      viewBox="0 16 740 500"
      className="relative block h-auto w-full"
      fill="none"
      role="img"
      aria-label="Cross-section of the eye: light passes through the cornea and lens and focuses on the fovea, and the optic nerve carries the signal to the brain."
    >
      <EyeAnatomy
        active={active}
        strokeClass="draw-path"
        strokeStyle={(order) => draw(0.15 + order * 0.22, 1.3)}
      />

      {/* light arrives */}
      <g className="text-accent-live" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        {EYE.rays.map((d) => (
          <path key={d} d={d} pathLength={1} className="draw-path" style={draw(1.7, 1.5)} />
        ))}
      </g>
      <circle
        cx={EYE.fovea.x}
        cy={EYE.fovea.y}
        r="7"
        className="fill-accent"
        style={{ transformBox: 'fill-box', transformOrigin: 'center', animation: 'fovea-land 0.7s cubic-bezier(0.16,1,0.3,1) 2.7s backwards' }}
      />
      {/* the signal leaves for the brain */}
      <path
        d="M160 280 C156 300 152 322 150 337 C115 349 89 367 61 394"
        pathLength={1}
        stroke="currentColor"
        strokeWidth="5"
        strokeLinecap="butt"
        className="signal-pulse text-accent-live"
        style={{ animationDelay: '3.2s' }}
      />

      <g className="font-mono text-[25px] lg:text-[15px]" fontWeight={500}>
        {labels.map((l) => (
          <g
            key={l.part}
            onPointerEnter={() => setActive(l.part)}
            onPointerLeave={() => setActive(null)}
            className={`transition-colors duration-300 ${active === l.part ? 'text-accent' : 'text-fg'}`}
          >
            <path d={l.line} stroke="currentColor" strokeWidth="1" strokeOpacity="0.55" pathLength={1} className="draw-path" style={draw(1.5, 0.8)} />
            <text x={l.x} y={l.y} textAnchor={l.anchor} fill="currentColor">{l.text}</text>
          </g>
        ))}
        <text x="664" y="232" textAnchor="middle" className="fill-accent">Light</text>
      </g>
    </svg>
  );
}
