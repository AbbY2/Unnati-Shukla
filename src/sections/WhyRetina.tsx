'use client';

import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Reveal, RevealText } from '@/components/ui/Reveal';

// Fundus-like branching vessel paths, drawn as engraved linework.
const vessels = [
  'M300,300 C260,240 220,200 150,170 C110,150 80,130 40,120',
  'M300,300 C280,230 250,180 210,120 C190,90 180,60 170,30',
  'M300,300 C340,250 380,220 450,200 C500,185 540,170 570,150',
  'M300,300 C330,360 360,400 420,440 C460,465 500,485 540,500',
  'M300,300 C270,360 240,410 190,450 C150,480 110,500 70,520',
  'M300,300 C300,370 300,430 300,520',
  'M300,300 C250,300 200,300 120,310 C80,315 50,320 20,330',
];

export default function WhyRetina() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-20%' });

  return (
    <section className="relative overflow-hidden bg-alt py-16 sm:py-20 md:py-32 lg:py-40">
      <div className="container-p relative grid items-center gap-10 md:gap-16 lg:grid-cols-2">
        {/* Left — copy */}
        <div>
          <span className="atlas-label atlas-label-accent">The seeing tissue</span>
          <h2 className="mt-4 font-display text-4xl font-normal leading-[1.04] tracking-tight text-fg md:text-6xl">
            <RevealText text="The retina converts" />
            <br />
            <RevealText text="light into" delay={0.2} />{' '}
            <span className="font-display italic text-accent">life.</span>
          </h2>
          <Reveal delay={0.3}>
            <p className="mt-7 max-w-md text-lg leading-relaxed text-fg-soft">
              A tissue thinner than a sheet of paper captures every photon and turns it into the
              images you live by. When the retina is protected, so is everything you love to see.
            </p>
          </Reveal>
          <div className="mt-10 grid grid-cols-3 gap-3 sm:gap-4">
            {[
              { k: '120M', v: 'Rod cells sensing light' },
              { k: '6M', v: 'Cones for colour' },
              { k: '0.2mm', v: 'Thin as a whisper' },
            ].map((s, i) => (
              <Reveal key={s.k} delay={0.4 + i * 0.1}>
                <div className="plate p-4">
                  <div className="font-display text-2xl text-accent">{s.k}</div>
                  <div className="mt-1 text-xs leading-snug text-fg-soft">{s.v}</div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>

        {/* Right — engraved retina plate */}
        <div ref={ref} className="relative mx-auto aspect-square w-full max-w-xl">
          <svg viewBox="0 0 600 600" className="relative h-full w-full text-fg">
            <defs>
              <clipPath id="fundusClip"><circle cx="300" cy="300" r="286" /></clipPath>
            </defs>

            {/* the fundus field: paper plate under a fine grid */}
            <circle cx="300" cy="300" r="286" className="fill-bright" stroke="currentColor" strokeOpacity="0.22" strokeWidth="1.5" />
            <g clipPath="url(#fundusClip)" stroke="currentColor" strokeOpacity="0.08" strokeWidth="1">
              {Array.from({ length: 12 }).map((_, i) => (
                <line key={`h${i}`} x1="0" y1={i * 52} x2="600" y2={i * 52} />
              ))}
              {Array.from({ length: 12 }).map((_, i) => (
                <line key={`v${i}`} x1={i * 52} y1="0" x2={i * 52} y2="600" />
              ))}
            </g>

            {/* optic disc */}
            <circle cx="300" cy="300" r="32" fill="none" stroke="currentColor" strokeOpacity="0.4" strokeWidth="1.5" />
            <circle cx="300" cy="300" r="16" className="fill-accent" fillOpacity="0.12" stroke="currentColor" strokeOpacity="0.3" strokeWidth="1" />

            {/* macula + fovea */}
            <circle cx="380" cy="320" r="44" fill="none" stroke="currentColor" strokeOpacity="0.3" strokeWidth="1.2" strokeDasharray="2 6" />
            <circle cx="380" cy="320" r="6" className="fill-accent" />

            {/* vessels trace in ink */}
            {vessels.map((d, i) => (
              <motion.path
                key={i}
                d={d}
                fill="none"
                stroke="currentColor"
                strokeOpacity={0.7}
                strokeWidth={i % 2 ? 2.4 : 3.4}
                strokeLinecap="round"
                initial={{ pathLength: 0, opacity: 0 } as never}
                animate={(inView ? { pathLength: 1, opacity: 1 } : {}) as never}
                transition={{ duration: 1.6, delay: 0.2 + i * 0.13, ease: 'easeInOut' }}
              />
            ))}

            {/* live signal pulses in accent */}
            {inView &&
              vessels.slice(0, 4).map((d, i) => (
                <circle key={`p${i}`} r="3.6" className="fill-accent">
                  <animateMotion dur={`${3 + i}s`} repeatCount="indefinite" path={d} />
                </circle>
              ))}
          </svg>

          {/* labels */}
          <motion.div initial={{ opacity: 0 }} animate={inView ? { opacity: 1 } : {}} transition={{ delay: 1.6 }} className="absolute left-[34%] top-[47%] -translate-x-full">
            <span className="plate atlas-label px-3 py-1">Optic Disc</span>
          </motion.div>
          <motion.div initial={{ opacity: 0 }} animate={inView ? { opacity: 1 } : {}} transition={{ delay: 1.8 }} className="absolute left-[64%] top-[57%]">
            <span className="plate atlas-label atlas-label-accent px-3 py-1">Macula</span>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
