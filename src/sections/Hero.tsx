'use client';

import BrandButton from '@/components/ui/BrandButton';
import EyePlate from '@/components/atlas/EyePlate';
import { scrollToId } from '@/lib/scroll';

const ArrowIcon = (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const after = (s: number) => ({ animationDelay: `${s}s` });

export default function Hero() {
  return (
    <section
      id="top"
      className="relative isolate flex min-h-[100svh] flex-col justify-center overflow-hidden bg-page pb-10 pt-28 md:pb-16 lg:pt-24"
    >
      <div className="container-p relative z-10 grid items-center gap-8 lg:grid-cols-[0.92fr_1.08fr] lg:gap-8">
        <div>
          <h1 className="text-balance font-display text-[2.6rem] font-normal leading-[1.04] tracking-tighter text-fg sm:text-[3.4rem] md:text-6xl lg:text-[3.9rem] xl:text-[4.6rem]">
            <span className="focus-in block" style={after(0.05)}>Every vision has a story.</span>
            <span className="focus-in block italic text-accent" style={after(0.3)}>
              We help protect it.
            </span>
          </h1>

          <p style={after(0.5)} className="rise-in mt-6 max-w-lg text-pretty text-lg leading-relaxed text-fg-soft">
            Dr. Unnati Shukla, vitreoretinal surgeon in Ahmedabad. Ten years, 4,000+ retina
            surgeries and 50+ advanced diagnostic systems, devoted to your sight.
          </p>

          <div style={after(0.6)} className="rise-in mt-8 flex flex-wrap items-center gap-3">
            <BrandButton size="lg" onClick={() => scrollToId('#book')} endContent={ArrowIcon}>
              Book Appointment
            </BrandButton>
            <BrandButton variant="secondary" size="lg" onClick={() => scrollToId('#journey')}>
              See how sight works
            </BrandButton>
          </div>

          <p style={after(0.7)} className="rise-in mt-6 hidden text-[0.95rem] text-fg-soft sm:block">
            MS, DNB, Fellowship in Vitreoretinal Surgery
          </p>
        </div>

        {/* the plate, on its own measuring grid */}
        <div className="relative mx-auto w-full max-w-[560px] lg:max-w-none">
          <div
            aria-hidden
            className="pointer-events-none absolute -inset-[8%] grid-atlas [mask-image:radial-gradient(closest-side,black_40%,transparent)]"
          />
          <EyePlate />
        </div>
      </div>
    </section>
  );
}
