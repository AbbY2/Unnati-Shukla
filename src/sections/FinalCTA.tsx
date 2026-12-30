'use client';

import { motion } from 'framer-motion';
import { Theme } from '@astryxdesign/core/theme';
import { themes, defaultThemeSlug } from '@/astryx-themes';
import { clinic } from '@/lib/content';
import BrandButton from '@/components/ui/BrandButton';
import { FocusIn } from '@/components/ui/Reveal';
import { scrollToId } from '@/lib/scroll';

const PhoneIcon = (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M4 4h4l2 5-3 2a12 12 0 006 6l2-3 5 2v4a2 2 0 01-2 2A16 16 0 013 6a2 2 0 011-2z" />
  </svg>
);

const WhatsAppIcon = (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M12 2a10 10 0 00-8.6 15l-1.3 4.7 4.8-1.3A10 10 0 1012 2zm5.3 14.2c-.2.6-1.3 1.2-1.8 1.2-.5.1-1 .1-1.7-.1-.4-.1-1-.3-1.6-.6-2.9-1.2-4.7-4.1-4.9-4.3-.1-.2-1.1-1.5-1.1-2.8 0-1.3.7-2 .9-2.2.2-.3.5-.3.7-.3h.5c.2 0 .4 0 .6.5l.8 2c.1.2.1.4 0 .5l-.4.6-.3.3c-.1.1-.3.3-.1.6.2.3.8 1.3 1.7 2.1 1.2 1 2.1 1.4 2.4 1.5.3.1.5.1.6-.1l.7-.9c.2-.3.4-.2.6-.1l1.9.9c.3.1.5.2.5.4.1.1.1.5-.1 1.2z" />
  </svg>
);

// Drawn inwards from the rim; lengths vary so the pupil edge looks grown, not ruled.
const fibres = Array.from({ length: 144 }, (_, i) => {
  const a = (i / 144) * Math.PI * 2;
  const inner = 132 + ((i * 37) % 11) * 2.2;
  const bend = (((i * 53) % 7) - 3) * 0.006;
  const p = (r: number, t: number) => `${(200 + Math.cos(t) * r).toFixed(2)} ${(200 + Math.sin(t) * r).toFixed(2)}`;
  return { d: `M${p(186, a)} Q${p(160, a + bend)} ${p(inner, a)}`, accent: i % 9 === 0 };
});

export default function FinalCTA() {
  return (
    <section className="force-dark relative flex min-h-[92svh] py-24 items-center justify-center overflow-hidden bg-alt">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgb(24_31_36),rgb(12_17_20))]" />

      {/* an iris, fibre by fibre, opening around the words */}
      <div aria-hidden className="pointer-events-none absolute inset-0 flex items-center justify-center">
        <motion.svg
          viewBox="0 0 400 400"
          initial="shut"
          whileInView="open"
          viewport={{ once: true, amount: 0.3 }}
          className="h-[215vmin] w-[215vmin] shrink-0 text-fg md:h-[128vmin] md:w-[128vmin]"
          fill="none"
        >
          <circle cx="200" cy="200" r="196" stroke="currentColor" strokeOpacity="0.28" />
          <circle cx="200" cy="200" r="188" stroke="currentColor" strokeOpacity="0.14" />
          {fibres.map((f, i) => (
            <motion.path
              key={i}
              d={f.d}
              className={f.accent ? 'text-accent' : ''}
              stroke="currentColor"
              strokeOpacity={f.accent ? 0.5 : 0.22}
              strokeWidth="1"
              strokeLinecap="round"
              variants={{ shut: { pathLength: 0 }, open: { pathLength: 1 } } as never}
              transition={{ duration: 1.6, delay: (i % 12) * 0.05, ease: [0.16, 1, 0.3, 1] }}
            />
          ))}
          <motion.circle
            cx="200"
            cy="200"
            r="128"
            className="text-accent"
            stroke="currentColor"
            strokeOpacity="0.55"
            strokeWidth="1.4"
            variants={{ shut: { scale: 0.35 }, open: { scale: 1 } }}
            transition={{ duration: 2, ease: [0.16, 1, 0.3, 1] }}
          />
        </motion.svg>
      </div>

      <div className="container-p relative z-10 text-center">
        <h2 className="text-balance font-display text-[2.7rem] font-normal leading-[1.08] tracking-tight text-fg md:text-6xl lg:text-7xl">
          <FocusIn>Protect your vision.</FocusIn>
          <FocusIn delay={0.25} className="mt-1 italic text-accent">Trust retina experts.</FocusIn>
        </h2>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.6, duration: 0.8 }}
          className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row"
        >
          <Theme theme={themes[defaultThemeSlug]} mode="dark">
            <BrandButton size="lg" onClick={() => scrollToId('#book')}>
              Book Appointment
            </BrandButton>
            <BrandButton variant="secondary" size="lg" href={clinic.phoneHref} icon={PhoneIcon}>
              Call Now
            </BrandButton>
            <BrandButton
              variant="secondary"
              size="lg"
              href={clinic.whatsapp}
              target="_blank"
              icon={WhatsAppIcon}
            >
              WhatsApp
            </BrandButton>
          </Theme>
        </motion.div>
      </div>
    </section>
  );
}
