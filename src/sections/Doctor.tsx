'use client';

import { motion, useInView } from 'framer-motion';
import { useRef, useState } from 'react';
import { doctor } from '@/lib/content';
import { Reveal } from '@/components/ui/Reveal';

export default function Doctor() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-15%' });
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <section id="specialist" className="relative overflow-hidden bg-page py-16 sm:py-20 md:py-28 lg:py-36">
      <div className="container-p relative grid items-center gap-10 md:gap-14 lg:grid-cols-[0.9fr_1.1fr]">
        {/* Portrait */}
        <div ref={ref} className="relative mx-auto w-full max-w-sm">
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={inView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
            className="plate-raised relative aspect-[4/5] overflow-hidden"
          >
            {imgFailed ? (
              <div className="grid-atlas-fine flex h-full w-full items-center justify-center bg-alt">
                <div className="text-center">
                  <div className="mx-auto mb-4 flex h-28 w-28 items-center justify-center rounded-full border border-accent/40 font-display text-4xl text-accent">
                    US
                  </div>
                  <p className="px-8 text-xs text-fg-soft">
                    Add Dr. Unnati&apos;s portrait to
                    <br />
                    <code className="font-mono text-accent">/public/doctor.jpg</code>
                  </p>
                </div>
              </div>
            ) : (
              <>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/doctor.jpg"
                  alt={`${doctor.name}, ${doctor.role}`}
                  onError={() => setImgFailed(true)}
                  className="absolute inset-0 h-full w-full object-cover object-top"
                />
                <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-ink/85 via-ink/20 to-transparent" />
              </>
            )}
            {/* registration corner marks */}
            <span className="pointer-events-none absolute left-3 top-3 h-4 w-4 border-l border-t border-accent/50" />
            <span className="pointer-events-none absolute right-3 top-3 h-4 w-4 border-r border-t border-accent/50" />
            <span className="pointer-events-none absolute bottom-3 left-3 h-4 w-4 border-b border-l border-accent/50" />
            <span className="pointer-events-none absolute bottom-3 right-3 h-4 w-4 border-b border-r border-accent/50" />
            {/* signature */}
            <svg viewBox="0 0 220 60" className={`absolute bottom-5 left-6 h-10 w-40 ${imgFailed ? 'text-accent/70' : 'text-white/80'}`}>
              <motion.path
                d="M4,40 C20,10 30,50 44,30 C52,18 58,42 70,30 C84,16 90,46 104,28 C120,10 128,44 150,26 C168,12 190,40 216,20"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                initial={{ pathLength: 0 } as never}
                animate={(inView ? { pathLength: 1 } : {}) as never}
                transition={{ duration: 2, delay: 0.6 }}
              />
            </svg>
          </motion.div>

          <div className="mt-5 flex flex-wrap gap-2">
            {doctor.quals.map((q) => (
              <span key={q} className="plate px-3 py-1.5 text-xs text-fg-soft">
                {q}
              </span>
            ))}
          </div>
        </div>

        {/* Bio + timeline */}
        <div>
          <span className="atlas-label atlas-label-accent">The specialist</span>
          <h2 className="mt-4 font-display text-4xl font-medium leading-tight tracking-tight text-fg md:text-5xl">
            {doctor.name}
          </h2>
          <p className="mt-3 font-display text-lg italic text-accent">{doctor.role}</p>
          <Reveal delay={0.1}>
            <p className="mt-6 max-w-lg leading-relaxed text-fg-soft">
              A dedicated vitreoretinal surgeon combining surgical precision with genuine warmth.
              From delicate retinal detachment surgery to screening the eyes of premature newborns,
              every patient receives care built on expertise, honesty and hope.
            </p>
          </Reveal>

          {/* Expertise */}
          <div className="mt-8 grid grid-cols-2 gap-x-8 gap-y-3">
            {doctor.expertise.map((e, i) => (
              <Reveal key={e} delay={i * 0.05}>
                <div className="flex items-center gap-3 text-sm text-fg/80">
                  <span className="flex h-5 w-5 items-center justify-center rounded-full border border-accent/30">
                    <span className="h-1.5 w-1.5 rounded-full bg-accent" />
                  </span>
                  {e}
                </div>
              </Reveal>
            ))}
          </div>

          {/* Timeline */}
          <div className="mt-10 border-l border-line-strong pl-6">
            {doctor.timeline.map((t, i) => (
              <Reveal key={i} delay={i * 0.08}>
                <div className="relative pb-6 last:pb-0">
                  <span className="absolute -left-[31px] top-1.5 h-3 w-3 rounded-full border-2 border-accent bg-page" />
                  <div className="text-sm font-medium text-accent">{t.year} · {t.label}</div>
                  <div className="mt-0.5 text-sm text-fg-soft">{t.detail}</div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
