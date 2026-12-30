'use client';

/**
 * Living Atlas centerpiece: a horizontal cross-section of the eye drawn as
 * engraved linework that wakes on load. Structure draws in ink; the retinal
 * vessels trace in the reserved "alive" accent; an OCT scan-line sweeps.
 * Pure vector geometry (an atlas plate), responsive via viewBox.
 */

const draw = (delay: number, dur = 1.6): React.CSSProperties => ({
  animation: `draw-in ${dur}s cubic-bezier(0.23,1,0.32,1) forwards`,
  animationDelay: `${delay}s`,
});

const vessels = [
  'M150 300 C 120 250 118 190 150 138',
  'M150 300 C 128 262 96 236 70 206',
  'M150 300 C 150 352 190 410 250 452',
  'M150 300 C 176 332 220 356 268 372',
  'M150 300 C 132 318 104 332 78 352',
];

export default function AtlasEye({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 640 560"
      className={`h-full w-full overflow-visible ${className}`}
      fill="none"
      role="img"
      aria-label="Anatomical cross-section of the human eye"
    >
      <defs>
        <clipPath id="globeClip">
          <circle cx="300" cy="280" r="212" />
        </clipPath>
      </defs>

      {/* faint measurement ring + ticks (the plate's own canvas) */}
      <g className="text-fg" stroke="currentColor" opacity="0.14">
        <circle cx="300" cy="280" r="246" strokeWidth="1" strokeDasharray="2 10" />
        {Array.from({ length: 48 }).map((_, i) => {
          const a = (i / 48) * Math.PI * 2;
          const inner = i % 4 === 0 ? 228 : 234;
          const f = (n: number) => n.toFixed(2);
          return (
            <line
              key={i}
              x1={f(300 + Math.cos(a) * 240)}
              y1={f(280 + Math.sin(a) * 240)}
              x2={f(300 + Math.cos(a) * inner)}
              y2={f(280 + Math.sin(a) * inner)}
              strokeWidth="1"
            />
          );
        })}
      </g>

      {/* ── ink structure ── */}
      <g className="text-fg" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        {/* sclera / outer wall */}
        <circle cx="300" cy="280" r="212" pathLength={1} className="draw-path" style={draw(0.2, 1.9)} />
        {/* inner retina lining (open at the front) */}
        <path
          d="M300 92 A 188 188 0 1 0 452 196"
          pathLength={1}
          className="draw-path"
          style={draw(0.5, 1.7)}
          opacity="0.6"
        />
        {/* cornea dome */}
        <path d="M452 158 C 516 182 540 232 540 280 C 540 328 516 378 452 402" pathLength={1} className="draw-path" style={draw(0.9)} />
        {/* iris diaphragm (leaves the pupil) */}
        <path d="M452 158 C 452 206 452 236 448 258" pathLength={1} className="draw-path" style={draw(1.05)} />
        <path d="M452 402 C 452 354 452 324 448 302" pathLength={1} className="draw-path" style={draw(1.05)} />
        {/* biconvex lens */}
        <path d="M452 220 C 408 244 408 316 452 340 C 486 316 486 244 452 220 Z" pathLength={1} className="draw-path" style={draw(1.2)} />
        {/* visual axis */}
        <path d="M540 280 L 120 266" pathLength={1} className="draw-path" style={draw(1.4)} strokeWidth="1" strokeDasharray="1 7" opacity="0.5" />
        {/* optic nerve bundle exiting back-left */}
        <g style={draw(1.5)} className="draw-path" pathLength={1}>
          <path d="M150 300 C 96 316 54 332 14 356" pathLength={1} />
          <path d="M138 322 C 92 342 58 360 22 384" pathLength={1} opacity="0.75" />
          <path d="M142 282 C 94 290 56 300 16 312" pathLength={1} opacity="0.75" />
        </g>
      </g>

      {/* ── alive: retinal vessels trace in accent ── */}
      <g className="text-accent" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" fill="none">
        {vessels.map((d, i) => (
          <path key={i} d={d} pathLength={1} className="draw-path" style={draw(1.9 + i * 0.18, 1.3)} />
        ))}
      </g>

      {/* fovea / macula — the live focal point */}
      <circle cx="120" cy="266" r="6.5" className="text-accent" fill="currentColor" style={{ animation: 'blink-dot 3.4s ease-in-out 3.1s infinite' }} />
      <circle cx="120" cy="266" r="15" className="text-accent" stroke="currentColor" strokeWidth="1.3" fill="none" opacity="0.5" />

      {/* OCT scan-line sweeping the globe */}
      <g clipPath="url(#globeClip)">
        <line x1="300" y1="60" x2="300" y2="500" className="text-accent-live" stroke="currentColor" strokeWidth="2" opacity="0.5" style={{ animation: 'scan-x 5s ease-in-out 2.6s infinite' }} />
      </g>

      {/* ── specimen labels ── */}
      <g className="text-fg" stroke="currentColor" opacity="0.4" strokeWidth="1">
        <line x1="528" y1="196" x2="590" y2="150" />
        <line x1="470" y1="300" x2="548" y2="360" />
        <line x1="300" y1="92" x2="360" y2="46" />
        <line x1="120" y1="266" x2="60" y2="196" />
        <line x1="40" y1="352" x2="18" y2="430" />
      </g>
      <g className="fill-fg-soft font-mono" style={{ textTransform: 'uppercase', letterSpacing: '0.18em', fontSize: '12px', fontWeight: 500 }}>
        <text x="592" y="146">Cornea</text>
        <text x="500" y="378">Lens</text>
        <text x="362" y="42">Retina</text>
        <text x="4" y="186" className="fill-accent">Fovea</text>
        <text x="4" y="448">Optic nerve</text>
      </g>
    </svg>
  );
}
