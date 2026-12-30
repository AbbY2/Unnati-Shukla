'use client';

import { useRef } from 'react';
import { useInView } from 'framer-motion';

/**
 * Each instrument shown doing its actual job. The resting state of every
 * figure is the finished result, so nothing is lost with reduced motion;
 * loops pause whenever the figure is off screen (see .live-figure in globals).
 */

const layers = [
  'M8 34 C70 34 96 36 120 52 C144 36 170 34 232 34',
  'M8 46 C70 46 98 48 120 58 C142 48 170 46 232 46',
  'M8 57 C70 57 100 58 120 64 C140 58 170 57 232 57',
  'M8 70 C80 70 160 70 232 70',
  'M8 80 C80 79 160 79 232 80',
  'M8 92 C80 91 160 91 232 92',
];

function Oct() {
  return (
    <>
      <g className="fig-oct-reveal" stroke="currentColor" fill="none">
        {layers.map((d, i) => (
          <path key={d} d={d} strokeWidth={[2.2, 1, 1, 1.4, 3, 1][i]} strokeOpacity={[0.9, 0.5, 0.5, 0.65, 0.9, 0.4][i]} />
        ))}
      </g>
      <line x1="8" x2="8" y1="16" y2="108" className="fig-oct-beam text-accent-live" stroke="currentColor" strokeWidth="2" />
    </>
  );
}

function Fundus() {
  return (
    <>
      <circle cx="120" cy="62" r="50" fill="none" stroke="currentColor" strokeOpacity="0.5" strokeWidth="1.3" />
      <g className="fig-develop" stroke="currentColor" fill="none" strokeWidth="1.8" strokeLinecap="round">
        <path d="M144 60 C141 40 120 28 84 40M144 66 C141 88 120 98 86 86M147 58 C152 48 158 42 166 40M147 68 C152 78 158 84 166 86" />
        <circle cx="146" cy="63" r="7" />
        <circle cx="112" cy="63" r="2.6" fill="currentColor" stroke="none" />
      </g>
      <circle cx="120" cy="62" r="49" className="fig-flash text-accent" fill="currentColor" opacity="0" />
    </>
  );
}

function Laser() {
  return (
    <>
      <path d="M20 104 C60 52 90 30 130 22 M34 112 C80 84 120 70 176 64" fill="none" stroke="currentColor" strokeOpacity="0.4" strokeWidth="1.6" />
      <g className="text-accent" fill="currentColor">
        {Array.from({ length: 20 }).map((_, i) => (
          <circle
            key={i}
            cx={136 + (i % 5) * 18}
            cy={38 + Math.floor(i / 5) * 18}
            r="4.4"
            className="fig-spot"
            style={{ animationDelay: `${i * 0.09}s` }}
          />
        ))}
      </g>
    </>
  );
}

function Vitrectomy() {
  return (
    <>
      <path d="M62 36 A62 62 0 1 0 178 36" fill="none" stroke="currentColor" strokeWidth="1.8" strokeOpacity="0.7" />
      <path d="M62 36 C90 20 150 20 178 36" fill="none" stroke="currentColor" strokeWidth="1.2" strokeOpacity="0.4" />
      <g className="fig-probe-l" stroke="currentColor" strokeLinecap="round">
        <path d="M52 8 L104 66" strokeWidth="3" />
        <path d="M40 -6 L58 14" strokeWidth="7" strokeOpacity="0.5" />
      </g>
      <g className="fig-probe-r text-accent" stroke="currentColor" strokeLinecap="round">
        <path d="M188 8 L136 66" strokeWidth="2.4" />
        <path d="M200 -6 L182 14" strokeWidth="7" strokeOpacity="0.4" />
      </g>
      <g fill="currentColor" fillOpacity="0.6">
        {[[84, 84], [98, 96], [120, 100], [142, 94], [156, 82]].map(([x, y], i) => (
          <circle
            key={i}
            cx={x}
            cy={y}
            r="2.4"
            className="fig-debris"
            style={{ animationDelay: `${i * 0.35}s`, ['--dx' as string]: `${106 - x}px`, ['--dy' as string]: `${68 - y}px` }}
          />
        ))}
      </g>
    </>
  );
}

function Widefield() {
  return (
    <>
      <ellipse cx="120" cy="62" rx="100" ry="52" fill="none" stroke="currentColor" strokeOpacity="0.3" strokeWidth="1.2" strokeDasharray="2 4" />
      <g stroke="currentColor" fill="none" strokeWidth="1.5" strokeOpacity="0.6" strokeLinecap="round">
        <path d="M140 60 C136 34 96 22 40 38M140 65 C136 92 96 102 42 88M143 58 C156 36 180 32 204 40M143 67 C156 88 180 92 204 86" />
        <circle cx="142" cy="62" r="6" />
      </g>
      <ellipse cx="120" cy="62" rx="100" ry="52" className="fig-widen text-accent" fill="currentColor" fillOpacity="0.12" stroke="currentColor" strokeWidth="1.8" />
    </>
  );
}

function Octa() {
  const flow = [
    'M8 24 C50 30 74 40 96 50', 'M8 62 C40 62 70 62 92 62', 'M8 100 C50 94 74 84 96 74',
    'M232 24 C190 30 166 40 144 50', 'M232 62 C200 62 170 62 148 62', 'M232 100 C190 94 166 84 144 74',
    'M120 6 C120 18 120 28 120 36', 'M120 118 C120 106 120 96 120 88',
    'M60 10 C72 24 88 34 102 42', 'M180 10 C168 24 152 34 138 42', 'M60 114 C72 100 88 90 102 82', 'M180 114 C168 100 152 90 138 82',
  ];
  return (
    <>
      <g stroke="currentColor" fill="none" strokeOpacity="0.28" strokeWidth="2.4" strokeLinecap="round">
        {flow.map((d) => <path key={d} d={d} />)}
      </g>
      <g className="text-accent" stroke="currentColor" fill="none" strokeWidth="2.4" strokeLinecap="round">
        {flow.map((d, i) => <path key={d} d={d} pathLength={100} className="fig-flow" style={{ animationDelay: `${-(i % 4) * 0.5}s` }} />)}
      </g>
      <circle cx="120" cy="62" r="20" fill="none" stroke="currentColor" strokeOpacity="0.4" strokeDasharray="2 4" />
    </>
  );
}

const figures: Record<string, () => React.JSX.Element> = {
  oct: Oct,
  fundus: Fundus,
  laser: Laser,
  vitrectomy: Vitrectomy,
  widefield: Widefield,
  octa: Octa,
};

export default function InstrumentFigure({ id, className = '' }: { id: string; className?: string }) {
  const ref = useRef<SVGSVGElement>(null);
  const live = useInView(ref, { amount: 0.4 });
  const Figure = figures[id];
  return (
    <svg
      ref={ref}
      viewBox="0 0 240 124"
      data-live={live}
      className={`live-figure text-fg ${className}`}
      aria-hidden
      fill="none"
    >
      {Figure ? <Figure /> : null}
    </svg>
  );
}
