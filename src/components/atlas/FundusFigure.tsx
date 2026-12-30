'use client';

import { motion } from 'framer-motion';

/**
 * The back of the eye as a clinician sees it: disc to the right, macula in the
 * centre, vessel arcades arching around it. Each condition adds the finding
 * that actually defines it, in the signal colour; treatment clears it.
 */

const ARCADES = [
  'M143 94 C138 58 100 38 40 60',
  'M143 106 C138 142 100 162 42 146',
  'M147 92 C156 72 168 62 186 58',
  'M147 108 C156 128 168 138 186 142',
];
const BRANCHES = [
  'M116 56 C106 68 98 74 90 78',
  'M84 49 C74 40 64 34 54 30',
  'M118 144 C108 132 100 126 92 122',
  'M86 154 C76 164 66 170 56 174',
  'M130 72 C124 52 120 38 118 20',
  'M130 128 C126 148 122 164 120 182',
];
// Premature vessels stop short of the edge
const ROP_ARCADES = [
  'M143 94 C138 64 112 50 78 60',
  'M143 106 C138 136 112 150 78 140',
  'M147 92 C154 78 162 72 172 70',
  'M147 108 C154 122 162 128 172 130',
];

export type FundusKind =
  | 'healthy'
  | 'diabetic-retinopathy'
  | 'retinal-detachment'
  | 'amd'
  | 'rvo'
  | 'macular-hole'
  | 'erm'
  | 'vitreous-hemorrhage'
  | 'rop';

const pop = {
  hidden: { opacity: 0, scale: 0.3 },
  shown: (i: number) => ({
    opacity: 1,
    scale: 1,
    transition: { delay: 0.5 + i * 0.05, duration: 0.45, ease: [0.16, 1, 0.3, 1] as const },
  }),
};
const trace = {
  hidden: { pathLength: 0, opacity: 0 },
  shown: (i: number) => ({
    pathLength: 1,
    opacity: 1,
    transition: { delay: 0.45 + i * 0.08, duration: 0.8, ease: [0.16, 1, 0.3, 1] as const },
  }),
};

function Dots({ points }: { points: [number, number, number][] }) {
  return (
    <>
      {points.map(([cx, cy, r], i) => (
        <motion.circle
          key={i}
          cx={cx}
          cy={cy}
          r={r}
          fill="currentColor"
          custom={i}
          variants={pop}
          style={{ transformBox: 'fill-box', transformOrigin: 'center' }}
        />
      ))}
    </>
  );
}
function Lines({ d, width = 2 }: { d: string[]; width?: number }) {
  return (
    <>
      {d.map((p, i) => (
        <motion.path key={i} d={p} stroke="currentColor" strokeWidth={width} custom={i} variants={trace as never} />
      ))}
    </>
  );
}

function Finding({ kind }: { kind: FundusKind }) {
  switch (kind) {
    case 'diabetic-retinopathy': // scattered microaneurysms and haemorrhages
      return (
        <Dots
          points={[
            [66, 74, 3], [104, 70, 2.2], [78, 124, 3.6], [112, 122, 2.4], [58, 100, 2.6], [96, 134, 2],
            [124, 82, 2.6], [50, 122, 2], [72, 58, 1.8], [108, 92, 1.8], [64, 138, 2.6], [90, 62, 2.2],
          ]}
        />
      );
    case 'retinal-detachment': // the lifted sheet, in folds
      return (
        <>
          <motion.path
            custom={0}
            variants={pop}
            d="M8 84 C36 74 58 92 84 96 C100 116 92 150 104 194 L10 194 Z"
            fill="currentColor"
            fillOpacity="0.2"
          />
          <Lines
            d={[
              'M8 84 C36 74 58 92 84 96 C100 116 92 150 104 194',
              'M10 106 C34 98 52 112 72 116 C84 136 78 160 84 192',
              'M14 130 C32 124 46 134 58 140 C66 156 62 170 64 186',
            ]}
          />
        </>
      );
    case 'amd': // drusen clustered on the macula
      return (
        <Dots
          points={[
            [88, 100, 4.6], [78, 94, 3.2], [98, 92, 3], [80, 108, 3.8], [97, 109, 3.4],
            [88, 86, 2.4], [70, 102, 2.4], [106, 101, 2.4], [89, 116, 2.8],
          ]}
        />
      );
    case 'rvo': // flame haemorrhages along one blocked vein
      return (
        <Lines
          width={3}
          d={[
            'M122 58 L108 68', 'M112 52 L98 62', 'M100 48 L88 60', 'M88 47 L78 60', 'M76 48 L68 60',
            'M64 52 L58 64', 'M116 68 L102 78', 'M102 68 L90 78', 'M88 68 L78 78', 'M118 44 L112 34', 'M98 40 L92 30', 'M78 40 L70 32',
          ]}
        />
      );
    case 'macular-hole': // a punched-out gap at the fovea
      return (
        <>
          <Lines d={['M88 84 A16 16 0 1 1 87.9 84']} width={1.6} />
          <Dots points={[[88, 100, 8]]} />
        </>
      );
    case 'erm': // wrinkles drawn in towards the centre
      return (
        <Lines
          width={1.7}
          d={[
            'M62 74 C74 84 80 90 86 98', 'M54 94 C66 96 76 98 84 100', 'M58 118 C70 112 78 106 85 102',
            'M80 132 C84 120 86 112 88 104', 'M108 126 C102 116 96 110 90 103', 'M118 100 C108 101 100 101 92 100',
            'M110 74 C104 84 98 90 91 97', 'M86 68 C86 78 87 88 88 96',
          ]}
        />
      );
    case 'vitreous-hemorrhage': // blood clouding and settling in the gel
      return (
        <>
          {[
            'M30 128 C52 112 74 126 96 118 C124 108 146 126 172 116 C176 146 150 184 100 190 C54 188 26 160 30 128 Z',
            'M46 144 C66 132 84 144 104 138 C126 130 140 144 158 138 C152 164 132 180 100 182 C70 180 48 166 46 144 Z',
          ].map((d, i) => (
            <motion.path key={i} d={d} custom={i * 3} variants={pop} fill="currentColor" fillOpacity={0.24 + i * 0.12} />
          ))}
          <Dots points={[[62, 88, 3], [110, 78, 2.4], [84, 66, 1.8], [128, 96, 2]]} />
        </>
      );
    case 'rop': // ridge between grown and ungrown retina
      return (
        <>
          <Lines width={3} d={['M64 34 C44 62 44 138 64 166']} />
          <Lines d={['M78 60 L58 54', 'M78 140 L58 146', 'M80 80 L54 78', 'M80 120 L54 122']} width={1.4} />
        </>
      );
    default:
      return null;
  }
}

export default function FundusFigure({
  kind = 'healthy',
  treated = false,
  className = '',
  animateOn = 'view',
  weight = 1,
  signal = false,
}: {
  kind?: FundusKind;
  treated?: boolean;
  className?: string;
  /** 'view' plays when scrolled to; 'mount' plays immediately (dialogs). */
  animateOn?: 'view' | 'mount';
  /** Stroke multiplier: lighter at large sizes. */
  weight?: number;
  /** Send pulses of signal along the vessels once they are drawn. */
  signal?: boolean;
}) {
  const id = `fundus-${kind}-${animateOn}`;
  const play =
    animateOn === 'mount'
      ? { animate: 'shown' as const }
      : { whileInView: 'shown' as const, viewport: { once: true, amount: 0.5 } };
  const arcades = kind === 'rop' ? ROP_ARCADES : ARCADES;

  return (
    <motion.svg
      viewBox="0 0 200 200"
      className={`text-fg ${className}`}
      aria-hidden
      fill="none"
      strokeLinecap="round"
      strokeLinejoin="round"
      initial="hidden"
      {...play}
    >
      <defs>
        <clipPath id={id}>
          <circle cx="100" cy="100" r="92" />
        </clipPath>
      </defs>
      <circle cx="100" cy="100" r="94" className="fill-page" stroke="currentColor" strokeOpacity="0.35" strokeWidth="1.4" />
      <g clipPath={`url(#${id})`}>
        <g stroke="currentColor" strokeOpacity="0.62">
          {arcades.map((d, i) => (
            <motion.path key={d} d={d} strokeWidth={2.3 * weight} custom={i * 0.6 - 4} variants={trace as never} />
          ))}
          {kind !== 'rop' &&
            BRANCHES.map((d, i) => (
              <motion.path key={d} d={d} strokeWidth={1.2 * weight} strokeOpacity="0.45" custom={i * 0.5} variants={trace as never} />
            ))}
        </g>
        {signal && (
          <g className="live-signal text-accent-live" stroke="currentColor" strokeWidth={2.6 * weight}>
            {arcades.map((d, i) => (
              <path key={d} d={d} pathLength={100} className="fig-flow fig-flow-slow" style={{ animationDelay: `${2.2 + i * 0.5}s` }} />
            ))}
          </g>
        )}
        {/* optic disc, macula */}
        <circle cx="146" cy="100" r="12" className="fill-bright" stroke="currentColor" strokeOpacity="0.6" strokeWidth="1.5" />
        <circle cx="146" cy="100" r="5" stroke="currentColor" strokeOpacity="0.4" strokeWidth="1" />
        <circle cx="88" cy="100" r="17" stroke="currentColor" strokeOpacity="0.28" strokeWidth="1" strokeDasharray="2 4" />
        <circle cx="88" cy="100" r="2.4" className="fill-accent" />

        {kind !== 'healthy' && (
          <g
            className="text-signal transition-opacity duration-700 ease-out"
            style={{ opacity: treated ? 0 : 0.92 }}
          >
            <Finding kind={kind} />
          </g>
        )}
        {/* treated: the macula, measured and clear again */}
        <g className="text-accent transition-opacity delay-300 duration-700 ease-out" style={{ opacity: treated ? 1 : 0 }}>
          <circle cx="88" cy="100" r="17" stroke="currentColor" strokeWidth="1.8" />
          <circle cx="88" cy="100" r="4.5" fill="currentColor" />
        </g>
      </g>
    </motion.svg>
  );
}
