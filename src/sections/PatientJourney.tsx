'use client';

import { useRef, useState } from 'react';
import { motion, useMotionValueEvent, useScroll, useSpring } from 'framer-motion';
import { journeySteps } from '@/lib/content';
import { SectionHeading } from '@/components/ui/Section';

const EASE = [0.16, 1, 0.3, 1] as const;

/** One eye, seen from the front, at each visit. */
function VisitEye({ step, on }: { step: number; on: boolean }) {
  const pupil = [15, 24, 24, 20, 14][step];
  const t = { duration: 0.9, ease: EASE };
  return (
    <svg viewBox="0 0 100 100" className="h-full w-full text-fg" fill="none" aria-hidden>
      <circle cx="50" cy="50" r="46" className="fill-bright" stroke="currentColor" strokeOpacity="0.5" strokeWidth="1.6" />
      <circle cx="50" cy="50" r="34" stroke="currentColor" strokeOpacity="0.55" strokeWidth="1.4" />
      {Array.from({ length: 28 }).map((_, i) => (
        <line key={i} x1="50" y1="17" x2="50" y2="24" stroke="currentColor" strokeOpacity="0.4" strokeWidth="1.2" transform={`rotate(${(i * 360) / 28} 50 50)`} />
      ))}
      <motion.circle cx="50" cy="50" r="14" className="fill-ink" initial={false} animate={{ scale: (on ? pupil : 14) / 14 }} transition={t} />
      <g className="text-accent-live" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round">
        {step === 1 && (
          <motion.path d="M6 50 H94" initial={false} animate={on ? { y: [-32, 32, 0], opacity: 1 } : { y: -32, opacity: 0 }} transition={{ duration: 1.8, ease: 'easeInOut' }} />
        )}
        {step === 2 && (
          <motion.path
            d="M58 40 m-9 0 a9 9 0 1 0 18 0 a9 9 0 1 0 -18 0 M58 26 v5 M58 49 v5 M44 40 h5 M67 40 h5"
            initial={false}
            animate={{ opacity: on ? 1 : 0, scale: on ? 1 : 1.6 }}
            transition={t}
          />
        )}
        {step === 3 &&
          [[50, 38], [59, 43], [62, 52], [57, 61], [47, 62]].map(([x, y], i) => (
            <motion.circle key={i} cx={x} cy={y} r="2.6" fill="currentColor" stroke="none" initial={false} animate={{ opacity: on ? 1 : 0, scale: on ? 1 : 0 }} transition={{ duration: 0.4, delay: on ? 0.3 + i * 0.14 : 0, ease: EASE }} />
          ))}
        {step === 4 && (
          <motion.circle cx="50" cy="50" r="41" strokeWidth="3.4" initial={false} animate={{ pathLength: on ? 1 : 0, opacity: on ? 1 : 0 } as never} transition={{ duration: 1.2, ease: EASE }} />
        )}
      </g>
      <circle cx="44" cy="43" r="3" className="fill-paper" />
    </svg>
  );
}

export default function PatientJourney() {
  const ref = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 80%', 'end 60%'] });
  const drawn = useSpring(scrollYProgress, { stiffness: 110, damping: 30 });
  const [reached, setReached] = useState(-1);
  useMotionValueEvent(scrollYProgress, 'change', (p) => setReached(Math.floor(p * journeySteps.length + 0.35) - (p <= 0.01 ? 1 : 0)));

  return (
    <section className="relative overflow-hidden bg-alt py-20 md:py-28 lg:py-36">
      <div className="container-p relative">
        <SectionHeading
          title={
            <>
              From first visit to lasting care.
            </>
          }
          subtitle="Five unhurried steps, so you always know what happens next."
        />

        <ol ref={ref} className="relative mt-14 grid gap-10 lg:grid-cols-5 lg:gap-6">
          {/* rail: down the side on small screens, across on large */}
          <span aria-hidden className="absolute bottom-10 left-[35px] top-4 w-px bg-line-strong lg:hidden" />
          <motion.span aria-hidden style={{ scaleY: drawn }} className="absolute bottom-10 left-[35px] top-4 w-px origin-top bg-accent lg:hidden" />
          <span aria-hidden className="absolute left-[48px] right-[12%] top-12 hidden h-px bg-line-strong lg:block" />
          <motion.span aria-hidden style={{ scaleX: drawn }} className="absolute left-[48px] right-[12%] top-12 hidden h-px origin-left bg-accent lg:block" />

          {journeySteps.map((s, i) => (
            <li key={s.n} className="relative grid grid-cols-[72px_1fr] gap-5 lg:block">
              <div className="h-[72px] w-[72px] lg:h-24 lg:w-24">
                <VisitEye step={i} on={i <= reached} />
              </div>
              <div className="lg:mt-6">
                <h3 className="font-display text-2xl leading-snug text-fg">
                  {i + 1}. {s.title}
                </h3>
                <p className="mt-2 max-w-md text-base leading-relaxed text-fg-soft">{s.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
