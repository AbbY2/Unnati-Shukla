'use client';

import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useInView, useReducedMotion } from 'framer-motion';
import { testimonials } from '@/lib/content';
import { SectionHeading } from '@/components/ui/Section';

const HOLD = 9000;

/** One voice at a time, at a size people with poor sight can read. */
export default function Testimonials() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { amount: 0.5 });
  const reduced = useReducedMotion();
  const [i, setI] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [held, setHeld] = useState(false);
  const running = playing && inView && !held && !reduced;

  useEffect(() => {
    if (!running) return;
    const id = setTimeout(() => setI((n) => (n + 1) % testimonials.length), HOLD);
    return () => clearTimeout(id);
  }, [running, i]);

  const go = (d: number) => {
    setPlaying(false);
    setI((n) => (n + d + testimonials.length) % testimonials.length);
  };
  const t = testimonials[i];
  const btn = 'flex h-12 w-12 items-center justify-center rounded-full border border-line-strong text-fg transition-[transform,color,border-color] duration-200 hover:border-accent hover:text-accent active:scale-95';
  const icon = { width: 20, height: 20, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 1.8, strokeLinecap: 'round', strokeLinejoin: 'round', 'aria-hidden': true } as const;

  return (
    <section className="relative overflow-hidden bg-page py-20 md:py-28 lg:py-36">
      <div className="container-p grid gap-10 lg:grid-cols-[0.6fr_1.4fr] lg:gap-16">
        <SectionHeading title="In our patients’ words" />

        <div ref={ref} onPointerEnter={() => setHeld(true)} onPointerLeave={() => setHeld(false)} onFocus={() => setHeld(true)} onBlur={() => setHeld(false)}>
          {/* all quotes share one grid cell, so the height never jumps */}
          <div className="grid" aria-live={running ? 'off' : 'polite'}>
            {testimonials.map((x) => (
              <p key={x.name} aria-hidden className="invisible col-start-1 row-start-1 font-display text-[1.6rem] !leading-[1.35] sm:text-3xl lg:text-[2.5rem]">
                {x.text}
              </p>
            ))}
            <AnimatePresence initial={false}>
              <motion.blockquote
                key={i}
                initial={{ opacity: 0, filter: 'blur(12px)' }}
                animate={{ opacity: 1, filter: 'blur(0px)', transition: { duration: 0.9, delay: 0.2, ease: [0.16, 1, 0.3, 1] } }}
                exit={{ opacity: 0, filter: 'blur(12px)', transition: { duration: 0.3 } }}
                className="col-start-1 row-start-1 m-0 text-pretty font-display text-[1.6rem] !leading-[1.35] text-fg sm:text-3xl lg:text-[2.5rem]"
              >
                {t.text}
              </motion.blockquote>
            </AnimatePresence>
          </div>

          <div className="mt-8 h-px w-full bg-line-strong">
            <motion.div
              key={`${i}-${running}`}
              initial={{ scaleX: 0 }}
              animate={{ scaleX: running ? 1 : 0 }}
              transition={{ duration: running ? HOLD / 1000 : 0, ease: 'linear' }}
              className="h-full origin-left bg-accent"
            />
          </div>
          <div className="mt-5 flex items-center justify-between gap-4">
            <p className="text-lg text-fg">
              {t.name}
              <span className="block text-base text-fg-soft">{t.location}</span>
            </p>
            <div className="flex gap-2">
              {/* hidden in CSS: branching on the preference would break hydration */}
              <button type="button" onClick={() => setPlaying((p) => !p)} aria-label={playing ? 'Pause' : 'Play'} className={`${btn} motion-reduce:hidden`}>
                <svg {...icon}><path d={playing ? 'M9 6v12M15 6v12' : 'M8 5l11 7-11 7z'} /></svg>
              </button>
              <button type="button" onClick={() => go(-1)} aria-label="Previous" className={btn}>
                <svg {...icon}><path d="M15 6l-6 6 6 6" /></svg>
              </button>
              <button type="button" onClick={() => go(1)} aria-label="Next" className={btn}>
                <svg {...icon}><path d="M9 6l6 6-6 6" /></svg>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
