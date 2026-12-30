'use client';

/**
 * The simulator's subject: the wall of a consulting room. A chart to read, a
 * letter, a clock and a line grid. Everyday detail is what retinal disease
 * takes away, so the scene is made only of things you need detail for.
 */

const INK = '#18212a';
const chart: { t: string; y: number; s: number }[] = [
  { t: 'E', y: 176, s: 104 },
  { t: 'F P', y: 250, s: 62 },
  { t: 'T O Z', y: 308, s: 44 },
  { t: 'L P E D', y: 356, s: 33 },
  { t: 'P E C F D', y: 397, s: 25 },
  { t: 'E D F C Z P', y: 432, s: 19 },
];

function Clock() {
  return (
    <g transform="translate(792 176)">
      <circle r="92" fill="#fffdf8" stroke={INK} strokeWidth="7" />
      {Array.from({ length: 12 }).map((_, i) => (
        <line key={i} x1="0" y1="-78" x2="0" y2={i % 3 === 0 ? -60 : -69} stroke={INK} strokeWidth={i % 3 === 0 ? 6 : 3} transform={`rotate(${i * 30})`} />
      ))}
      <line x1="0" y1="10" x2="0" y2="-42" stroke={INK} strokeWidth="8" strokeLinecap="round" transform="rotate(305)" />
      <line x1="0" y1="12" x2="0" y2="-64" stroke={INK} strokeWidth="5" strokeLinecap="round" transform="rotate(54)" />
      <circle r="6" fill="#b23a10" />
    </g>
  );
}

/** The letter at the centre of gaze. */
function Letter() {
  return (
    <>
      <rect x="372" y="92" width="270" height="350" rx="4" fill="#fffaf0" stroke={INK} strokeOpacity="0.2" strokeWidth="2" />
      <g fill={INK} style={{ fontFamily: 'var(--font-display), Georgia, serif' }}>
        <text x="398" y="146" fontSize="30">Dear Dadi,</text>
        {['I got first place in', 'the school race! We', 'are coming on Sunday', 'so you can see my', 'medal. Please keep', 'some laddoos for me.'].map((t, i) => (
          <text key={t} x="398" y={194 + i * 34} fontSize="24">{t}</text>
        ))}
        <text x="398" y="414" fontSize="26" fontStyle="italic" fill="#0e4d92">Love, Aarav</text>
      </g>
    </>
  );
}

export function SceneArt() {
  return (
    <>
      <rect width="960" height="600" fill="#dfe7ea" />
      <rect y="512" width="960" height="88" fill="#b08a63" />
      <rect y="506" width="960" height="8" fill="#8e6c4b" />

      {/* reading chart */}
      <rect x="70" y="62" width="250" height="400" rx="4" fill="#fffdf8" stroke={INK} strokeOpacity="0.25" strokeWidth="2" />
      <g fill={INK} textAnchor="middle" style={{ fontFamily: 'var(--font-sans), sans-serif', fontWeight: 600 }}>
        {chart.map((r) => (
          <text key={r.t} x="195" y={r.y} fontSize={r.s}>{r.t}</text>
        ))}
      </g>

      <Letter />

      <Clock />

      {/* straight-line grid, as used to test for waviness */}
      <g transform="translate(702 304)">
        <rect width="180" height="158" fill="#fffdf8" stroke={INK} strokeWidth="2" />
        {Array.from({ length: 8 }).map((_, i) => (
          <path key={i} d={`M${20 + i * 20} 0 V158`} stroke={INK} strokeWidth="1.4" strokeOpacity="0.75" />
        ))}
        {Array.from({ length: 7 }).map((_, i) => (
          <path key={i} d={`M0 ${20 + i * 19.7} H180`} stroke={INK} strokeWidth="1.4" strokeOpacity="0.75" />
        ))}
        <circle cx="90" cy="79" r="4.5" fill={INK} />
      </g>

      {/* water glass and tablets on the shelf */}
      <path d="M96 506 L104 474 H148 L156 506 Z" transform="matrix(1 0 0 -1 0 980)" fill="#9fc3d6" fillOpacity="0.8" />
      <rect x="700" y="478" width="96" height="28" rx="3" fill="#0e4d92" />
      <path d="M700 492 H796" stroke="#fffdf8" strokeWidth="6" />
    </>
  );
}

const svgProps = {
  viewBox: '0 0 960 600',
  preserveAspectRatio: 'xMidYMid slice',
  className: 'absolute inset-0 h-full w-full',
  'aria-hidden': true,
} as const;

export function HealthyScene() {
  return (
    <svg {...svgProps}>
      <SceneArt />
    </svg>
  );
}

const blots: [number, number, number, number, number][] = [
  [180, 150, 44, 34, -18], [330, 330, 34, 46, 12], [470, 200, 52, 36, 24], [560, 380, 40, 30, -8],
  [700, 150, 36, 48, 30], [820, 340, 50, 34, -22], [250, 470, 40, 28, 10], [640, 500, 46, 30, 18], [90, 330, 30, 40, 0],
];

/** The same wall, seen through a given condition. */
export function AffectedScene({ mode }: { mode: string }) {
  const layer = (m: string) => ({
    opacity: mode === m ? 1 : 0,
    visibility: (mode === m ? 'visible' : 'hidden') as 'visible' | 'hidden',
    transition: 'opacity 500ms ease-out, visibility 500ms',
  });
  return (
    <>
      {/* Diabetic retinopathy: haze, drifting blots */}
      <svg {...svgProps} style={layer('diabetic')}>
        <defs>
          <filter id="sim-haze"><feGaussianBlur stdDeviation="2.6" /></filter>
          <filter id="sim-blot" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="7" /></filter>
        </defs>
        <g filter="url(#sim-haze)"><SceneArt /></g>
        <rect width="960" height="600" fill="#6b4a2e" fillOpacity="0.16" />
        <g filter="url(#sim-blot)" fill="#2a130c" className="sim-drift">
          {blots.map(([x, y, rx, ry, r], i) => (
            <ellipse key={i} cx={x} cy={y} rx={rx} ry={ry} transform={`rotate(${r} ${x} ${y})`} fillOpacity="0.86" />
          ))}
        </g>
      </svg>

      {/* Macular degeneration: the centre bends, then goes missing */}
      <svg {...svgProps} style={layer('amd')}>
        <defs>
          <filter id="sim-wave" x="-20%" y="-20%" width="140%" height="140%">
            <feTurbulence type="fractalNoise" baseFrequency="0.011" numOctaves="2" seed="4" result="n" />
            <feDisplacementMap in="SourceGraphic" in2="n" scale="62" xChannelSelector="R" yChannelSelector="G" />
            <feGaussianBlur stdDeviation="1.6" />
          </filter>
          <radialGradient id="sim-scotoma">
            <stop offset="0" stopColor="#3b3a38" stopOpacity="0.97" />
            <stop offset="0.5" stopColor="#4a4845" stopOpacity="0.86" />
            <stop offset="1" stopColor="#5b5853" stopOpacity="0" />
          </radialGradient>
        </defs>
        <SceneArt />
        {/* Only the letter bends. Its patch ends on bare wall, so no straight copy shows beside the bent one. */}
        <rect x="326" y="48" width="366" height="430" fill="#dfe7ea" />
        <g filter="url(#sim-wave)"><Letter /></g>
        <ellipse cx="500" cy="280" rx="215" ry="180" fill="url(#sim-scotoma)" className="sim-breathe" />
      </svg>

      {/* Detachment: a curtain comes in from one side */}
      <svg {...svgProps} style={layer('detachment')}>
        <defs>
          <filter id="sim-soft" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="14" /></filter>
        </defs>
        <SceneArt />
        <g key={mode === 'detachment' ? 'on' : 'off'} className="sim-curtain">
          <path d="M-80 -160 H1040 V130 C900 250 760 210 620 262 C470 318 330 236 190 300 C90 344 0 330 -80 372 Z" fill="#0d0f12" fillOpacity="0.95" filter="url(#sim-soft)" />
        </g>
      </svg>
    </>
  );
}
