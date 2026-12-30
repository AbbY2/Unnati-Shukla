'use client';

import { useRef, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion';
import { EYE, EyeAnatomy, type EyePart } from '@/components/atlas/EyeSection';

const stages: { part: EyePart; name: string; desc: string; view: [number, number, number] }[] = [
  { part: 'cornea', name: 'Cornea', desc: 'The clear front window that first bends incoming light.', view: [540, 280, 380] },
  { part: 'lens', name: 'Lens', desc: 'Fine-tunes the focus so light lands exactly on the retina.', view: [455, 280, 330] },
  { part: 'vitreous', name: 'Vitreous', desc: 'The clear gel that gives the eye its form and lets light through.', view: [330, 280, 540] },
  { part: 'macula', name: 'Macula', desc: 'The centre of sharp, detailed vision: faces, reading, driving.', view: [190, 280, 270] },
  { part: 'retina', name: 'Retina', desc: 'The living layer that turns light into signals. This is what we treat.', view: [310, 280, 600] },
  { part: 'nerve', name: 'Optic nerve', desc: 'The cable that carries those signals to the brain.', view: [130, 340, 330] },
];
const FULL: [number, number, number] = [365, 280, 740];
const RATIO = 560 / 740;

// The camera rests at the middle of each stage, starting and ending on the whole eye.
const stops = [0, ...stages.map((_, i) => (i + 0.5) / stages.length), 1];
const views = [FULL, ...stages.map((s) => s.view), FULL];

const toViewBox = ([cx, cy, w]: readonly number[]) =>
  `${(cx - w / 2).toFixed(1)} ${(cy - (w * RATIO) / 2).toFixed(1)} ${w.toFixed(1)} ${(w * RATIO).toFixed(1)}`;

export default function JourneyIntoVision() {
  const ref = useRef<HTMLElement>(null);
  const svg = useRef<SVGSVGElement>(null);
  const reduced = useReducedMotion();
  const [index, setIndex] = useState(0);

  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] });
  const smooth = useSpring(scrollYProgress, { stiffness: 110, damping: 28, restDelta: 0.0005 });

  const cx = useTransform(smooth, stops, views.map((v) => v[0]));
  const cy = useTransform(smooth, stops, views.map((v) => v[1]));
  const w = useTransform(smooth, stops, views.map((v) => v[2]));
  // Light reaches each structure as the camera does.
  const ray = useTransform(smooth, [0, 0.08, 0.25, 0.42, 0.58], [0.08, 0.27, 0.46, 0.76, 1]);
  const signal = useTransform(smooth, [0.76, 0.94], [0, 1]);
  const signalOpacity = useTransform(smooth, [0.755, 0.77], [0, 1]);
  const line = useTransform(smooth, [0, 1], [0, 1]);

  useMotionValueEvent(scrollYProgress, 'change', (p) => {
    setIndex(Math.max(0, Math.min(stages.length - 1, Math.floor(p * stages.length))));
  });
  useMotionValueEvent(smooth, 'change', () => {
    if (!reduced) svg.current?.setAttribute('viewBox', toViewBox([cx.get(), cy.get(), w.get()]));
  });

  const goTo = (i: number) => {
    const el = ref.current;
    if (!el) return;
    const top = el.getBoundingClientRect().top + window.scrollY;
    const y = top + (el.offsetHeight - window.innerHeight) * stops[i + 1];
    const lenis = (window as unknown as { __lenis?: { scrollTo: (y: number, o?: object) => void } }).__lenis;
    if (lenis) lenis.scrollTo(y, { duration: 1 });
    else window.scrollTo(0, y);
  };

  const stage = stages[index];

  return (
    <section id="journey" ref={ref} className="force-dark relative h-[320vh] bg-page">
      <div className="sticky top-0 h-[100svh] overflow-hidden">
        <div className="container-p grid h-full grid-rows-[auto_minmax(0,1fr)_auto] pb-24 pt-24 md:pb-12 short:grid-cols-[1fr_1.2fr] short:grid-rows-[auto_1fr] short:gap-x-6 short:pb-4 short:pt-[92px] short:max-md:pb-20 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.4fr)] lg:grid-rows-[auto_1fr] lg:gap-x-10 lg:pb-14 lg:pt-32">
          <h2 className="text-balance font-display text-[2rem] font-normal leading-[1.08] tracking-tight text-fg md:text-5xl lg:col-start-1 lg:row-start-1 lg:text-[3.2rem] short:!text-2xl">
            Follow the light into your eye
          </h2>

          <div className="min-h-0 lg:col-start-2 lg:row-span-2 lg:row-start-1 short:col-start-2 short:row-span-2 short:row-start-1">
            <svg
              ref={svg}
              viewBox={toViewBox(FULL)}
              className="edge-fade h-full w-full"
              role="img"
              aria-label={`Cross-section of the eye, highlighting the ${stage.name.toLowerCase()}`}
            >
              <EyeAnatomy active={stage.part}>
                <g className="text-accent-live" strokeWidth="2.4">
                  {EYE.rays.map((d) => (
                    <motion.path key={d} d={d} style={{ pathLength: ray } as never} />
                  ))}
                </g>
                <motion.path
                  d="M160 280 C156 300 152 322 150 337 C115 349 89 367 61 394"
                  className="text-accent-live"
                  strokeWidth="4.5"
                  style={{ pathLength: signal, opacity: signalOpacity } as never}
                />
                <circle cx={EYE.fovea.x} cy={EYE.fovea.y} r="5" className="fill-accent-live" stroke="none" />
              </EyeAnatomy>
            </svg>
          </div>

          <div className="lg:col-start-1 lg:row-start-2 lg:self-center short:col-start-1 short:row-start-2 short:self-end">
            {/* caption for the structure in view */}
            <div className="relative h-[9.5rem] sm:h-[8rem] lg:h-[13rem] short:!h-[6.6rem]" aria-live="polite">
              <AnimatePresence initial={false}>
                <motion.div
                  key={stage.part}
                  initial={{ opacity: 0, filter: 'blur(10px)' }}
                  animate={{ opacity: 1, filter: 'blur(0px)', transition: { duration: 0.55, delay: 0.12 } }}
                  exit={{ opacity: 0, filter: 'blur(10px)', transition: { duration: 0.18 } }}
                  className="absolute inset-x-0 bottom-0 lg:bottom-auto lg:top-0"
                >
                  <h3 className="font-display text-3xl italic text-accent md:text-4xl lg:text-5xl short:!text-2xl">{stage.name}</h3>
                  <p className="mt-3 max-w-sm text-lg leading-relaxed text-fg/85 short:!mt-1 short:!text-base short:!leading-snug">{stage.desc}</p>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* where the light has got to */}
            <div className="relative mt-5 lg:mt-8 short:!mt-1">
              <div className="absolute inset-x-0 top-[21px] h-px bg-line-strong" />
              <motion.div style={{ scaleX: line }} className="absolute inset-x-0 top-[21px] h-px origin-left bg-accent" />
              <ol className="relative flex justify-between">
                {stages.map((s, i) => (
                  <li key={s.part}>
                    <button
                      type="button"
                      onClick={() => goTo(i)}
                      aria-label={`Go to ${s.name}`}
                      aria-current={i === index ? 'step' : undefined}
                      className="flex h-11 w-11 items-center justify-center"
                    >
                      <span
                        className={`block rounded-full border transition-all duration-300 ${
                          i === index
                            ? 'h-4 w-4 border-accent bg-accent'
                            : i < index
                              ? 'h-2.5 w-2.5 border-accent bg-accent'
                              : 'h-2.5 w-2.5 border-fg-soft bg-page'
                        }`}
                      />
                    </button>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
