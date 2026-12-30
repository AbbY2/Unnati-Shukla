'use client';

import { motion } from 'framer-motion';
import { Theme } from '@astryxdesign/core/theme';
import { neutralTheme } from '@astryxdesign/theme-neutral/built';
import { clinic } from '@/lib/content';
import BrandButton from '@/components/ui/BrandButton';
import { RevealText } from '@/components/ui/Reveal';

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

function scrollToBook() {
  const el = document.querySelector('#book');
  const lenis = (window as unknown as { __lenis?: { scrollTo: (t: Element, o?: object) => void } }).__lenis;
  if (el && lenis) lenis.scrollTo(el, { duration: 1.4 });
  else el?.scrollIntoView({ behavior: 'smooth' });
}

export default function FinalCTA() {
  return (
    <section className="force-dark relative flex min-h-[92svh] items-center justify-center overflow-hidden bg-alt">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgb(24_31_36),rgb(12_17_20))]" />
      <div aria-hidden className="pointer-events-none absolute inset-0 grid-atlas opacity-30 [mask-image:radial-gradient(70%_70%_at_50%_50%,black,transparent_80%)]" />

      {/* engraved iris target — slow rotation */}
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        whileInView={{ scale: 1, opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1.6, ease: [0.16, 1, 0.3, 1] }}
        className="pointer-events-none absolute left-1/2 top-1/2 h-[112vmin] w-[112vmin] -translate-x-1/2 -translate-y-1/2"
      >
        <svg viewBox="0 0 400 400" className="h-full w-full animate-[spin_90s_linear_infinite] text-fg" fill="none">
          {[196, 150, 104, 60].map((r, i) => (
            <circle key={r} cx="200" cy="200" r={r} stroke="currentColor" strokeOpacity={0.12 + i * 0.03} strokeWidth="1" />
          ))}
          <circle cx="200" cy="200" r="150" className="text-accent" stroke="currentColor" strokeOpacity="0.35" strokeWidth="1" strokeDasharray="2 10" />
          {Array.from({ length: 72 }).map((_, i) => {
            const a = (i / 72) * Math.PI * 2;
            const f = (n: number) => n.toFixed(2);
            return <line key={i} x1={f(200 + Math.cos(a) * 196)} y1={f(200 + Math.sin(a) * 196)} x2={f(200 + Math.cos(a) * (i % 6 === 0 ? 184 : 190))} y2={f(200 + Math.sin(a) * (i % 6 === 0 ? 184 : 190))} stroke="currentColor" strokeOpacity="0.16" strokeWidth="1" />;
          })}
        </svg>
      </motion.div>

      <div className="container-p relative z-10 text-center">
        <h2 className="font-display text-4xl font-normal leading-[1.05] tracking-tight text-fg md:text-6xl lg:text-7xl">
          <RevealText text="Protect your vision." className="block" />
          <span className="mt-2 block font-display italic text-accent">
            <RevealText text="Trust retina experts." delay={0.2} />
          </span>
        </h2>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.6, duration: 0.8 }}
          className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row"
        >
          <Theme theme={neutralTheme} mode="dark">
            <BrandButton size="lg" onClick={scrollToBook}>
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
