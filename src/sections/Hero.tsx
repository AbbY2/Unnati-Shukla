'use client';

import { motion } from 'framer-motion';
import BrandButton from '@/components/ui/BrandButton';
import AtlasEye from '@/components/atlas/AtlasEye';

const ArrowIcon = (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

function scrollTo(href: string) {
  const el = document.querySelector(href);
  if (!el) return;
  const lenis = (window as unknown as { __lenis?: { scrollTo: (t: Element, o?: object) => void } }).__lenis;
  if (lenis) lenis.scrollTo(el, { offset: -20, duration: 1.6 });
  else el.scrollIntoView({ behavior: 'smooth' });
}

const rise = {
  hidden: { opacity: 0, y: 26 },
  show: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.9, delay: 0.15 + i * 0.12, ease: [0.23, 1, 0.32, 1] as const },
  }),
};

export default function Hero() {
  return (
    <section
      id="top"
      className="relative isolate flex min-h-[100svh] flex-col justify-center overflow-hidden bg-page pb-16 pt-28 md:pb-20"
    >
      {/* the plate's own measurement canvas */}
      <div aria-hidden className="pointer-events-none absolute inset-0 grid-atlas opacity-[0.6] [mask-image:radial-gradient(120%_120%_at_50%_30%,black,transparent_78%)]" />

      {/* corner specimen marks */}
      <div aria-hidden className="pointer-events-none absolute left-5 top-24 hidden sm:block md:left-10 lg:left-16">
        <span className="atlas-label">Unnati Retina Clinic · Ahmedabad</span>
      </div>

      <div className="container-p relative z-10 grid items-center gap-10 lg:grid-cols-[1.04fr_0.96fr] lg:gap-6">
        {/* ── headline column ── */}
        <div className="order-2 lg:order-1">
          <motion.p custom={0} variants={rise} initial="hidden" animate="show" className="atlas-label atlas-label-accent mb-6">
            Fig. 1 — The anatomy of sight
          </motion.p>

          <h1 className="font-display text-[2.6rem] font-normal leading-[1.02] tracking-tighter text-fg sm:text-[3.4rem] md:text-6xl lg:text-[4.3rem]">
            <motion.span custom={1} variants={rise} initial="hidden" animate="show" className="block">
              Every vision has a story.
            </motion.span>
            <motion.span custom={2} variants={rise} initial="hidden" animate="show" className="block italic text-accent">
              We help protect it.
            </motion.span>
          </h1>

          <motion.p custom={3} variants={rise} initial="hidden" animate="show" className="mt-7 max-w-lg text-pretty text-base leading-relaxed text-fg-soft md:text-lg">
            Dr. Unnati Shukla, vitreoretinal surgeon in Ahmedabad — ten years, 4,000+ retina
            surgeries and 50+ diagnostic systems devoted to a single purpose: your sight.
          </motion.p>

          <motion.div custom={4} variants={rise} initial="hidden" animate="show" className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
            <BrandButton size="lg" onClick={() => scrollTo('#book')} endContent={ArrowIcon}>
              Book Appointment
            </BrandButton>
            <BrandButton variant="ghost" size="lg" onClick={() => scrollTo('#journey')}>
              Explore the retina journey
            </BrandButton>
          </motion.div>

          <motion.div custom={5} variants={rise} initial="hidden" animate="show" className="mt-8 flex flex-wrap items-center gap-x-3 gap-y-1">
            <span className="atlas-label">MS</span>
            <span className="text-fg/20">·</span>
            <span className="atlas-label">DNB</span>
            <span className="text-fg/20">·</span>
            <span className="atlas-label">Fellowship — Vitreoretinal Surgery</span>
          </motion.div>
        </div>

        {/* ── eye plate column ── */}
        <div className="relative order-1 mx-auto w-full max-w-[460px] lg:order-2 lg:max-w-none">
          <div className="relative aspect-square [animation:atlas-float_8s_ease-in-out_infinite]">
            <AtlasEye />
          </div>
          <span className="atlas-label absolute -bottom-1 right-2 hidden md:block">Plate I — Horizontal section</span>
        </div>
      </div>

      {/* scroll hint */}
      <button
        onClick={() => scrollTo('#journey')}
        className="group absolute bottom-6 left-1/2 flex -translate-x-1/2 flex-col items-center gap-2 text-fg-soft"
        aria-label="Scroll down"
      >
        <span className="atlas-label">Scroll</span>
        <span className="relative flex h-9 w-5 justify-center rounded-full border border-fg/25">
          <motion.span
            animate={{ y: [3, 13, 3], opacity: [1, 0.2, 1] }}
            transition={{ duration: 1.9, repeat: Infinity, ease: 'easeInOut' }}
            className="mt-1.5 h-1.5 w-1 rounded-full bg-accent"
          />
        </span>
      </button>
    </section>
  );
}
