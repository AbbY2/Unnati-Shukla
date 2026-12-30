'use client';

import { useRef } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import { doctor } from '@/lib/content';
import { Reveal } from '@/components/ui/Reveal';
import BrandButton from '@/components/ui/BrandButton';
import { scrollToId } from '@/lib/scroll';

const EASE = [0.16, 1, 0.3, 1] as const;

export default function Doctor() {
  const path = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({ target: path, offset: ['start 85%', 'end 60%'] });
  const drawn = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });

  return (
    <section id="specialist" className="relative overflow-hidden bg-page py-20 md:py-28 lg:py-36">
      <div className="container-p relative grid items-start gap-12 md:grid-cols-[0.6fr_1.4fr] lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
        {/* Portrait. The supplied file is 171px wide, so it is kept modest until a
            larger original arrives; then raise this max width. */}
        <div className="w-full max-w-[220px] md:sticky md:top-32 md:max-w-[240px] lg:max-w-[340px]">
          {/* The frame is what gets observed: a fully clipped element never counts as in view */}
          <motion.div initial="shut" whileInView="open" viewport={{ once: true, amount: 0.25 }}>
            <motion.div
              variants={{ shut: { clipPath: 'inset(50% 0% 50% 0%)' }, open: { clipPath: 'inset(0% 0% 0% 0%)' } }}
              transition={{ duration: 1.1, ease: EASE }}
              className="aspect-[3/4] overflow-hidden rounded-[14px] bg-alt"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/doctor.jpg"
                alt={`${doctor.name}, ${doctor.role}`}
                className="h-full w-full object-cover object-top"
              />
            </motion.div>
          </motion.div>
          <ul className="mt-5 space-y-1.5 text-[0.95rem] text-fg-soft">
            {doctor.quals.map((q) => (
              <li key={q}>{q}</li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="text-balance font-display text-[2.4rem] font-normal leading-[1.06] tracking-tight text-fg md:text-6xl">
            {doctor.name}
          </h2>
          <p className="mt-3 font-display text-2xl italic text-accent">{doctor.role}</p>
          <Reveal delay={0.1}>
            <p className="mt-6 max-w-xl text-pretty text-lg leading-relaxed text-fg-soft">
              A dedicated vitreoretinal surgeon combining surgical precision with genuine warmth.
              From delicate retinal detachment surgery to screening the eyes of premature newborns,
              every patient receives care built on expertise, honesty and hope.
            </p>
          </Reveal>

          <Reveal delay={0.1}>
            <ul className="mt-8 grid max-w-xl grid-cols-1 border-t border-line-strong sm:grid-cols-2 sm:gap-x-10">
              {doctor.expertise.map((e) => (
                <li key={e} className="border-b border-line py-3 text-base text-fg">
                  {e}
                </li>
              ))}
            </ul>
          </Reveal>

          <ol ref={path} className="relative mt-12 max-w-xl space-y-8 pl-9">
            <span aria-hidden className="absolute bottom-2 left-[7px] top-2 w-px bg-line-strong" />
            <motion.span aria-hidden style={{ scaleY: drawn }} className="absolute bottom-2 left-[7px] top-2 w-px origin-top bg-accent" />
            {doctor.timeline.map((t) => (
              <motion.li
                key={t.year}
                initial="off"
                whileInView="on"
                viewport={{ once: true, margin: '0px 0px -25% 0px' }}
                className="relative"
              >
                <motion.span
                  aria-hidden
                  variants={{ off: { scale: 0.4 }, on: { scale: 1 } }}
                  transition={{ duration: 0.5, ease: EASE }}
                  className="absolute -left-9 top-1.5 h-[15px] w-[15px] rounded-full border-[3px] border-accent bg-page"
                />
                <p className="font-display text-xl text-fg">
                  {t.year === 'Now' ? t.label : `${t.year}, ${t.label}`}
                </p>
                <p className="mt-0.5 text-base text-fg-soft">{t.detail}</p>
              </motion.li>
            ))}
          </ol>

          <div className="mt-10">
            <BrandButton size="lg" onClick={() => scrollToId('#book')}>
              Book with Dr. Unnati
            </BrandButton>
          </div>
        </div>
      </div>
    </section>
  );
}
