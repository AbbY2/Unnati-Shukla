'use client';

import { technology } from '@/lib/content';
import { SectionHeading } from '@/components/ui/Section';
import { Reveal } from '@/components/ui/Reveal';

const icons: Record<string, React.ReactNode> = {
  oct: (
    <g>
      <rect x="6" y="20" width="36" height="8" rx="2" />
      <path d="M6 34h36M6 40h24" />
    </g>
  ),
  fundus: (
    <g>
      <circle cx="24" cy="24" r="12" />
      <circle cx="24" cy="24" r="4" />
    </g>
  ),
  laser: (
    <g>
      <path d="M24 6v20M24 26l-6 16M24 26l6 16" />
      <circle cx="24" cy="26" r="3" />
    </g>
  ),
  vitrectomy: (
    <g>
      <path d="M14 10l20 20M32 8l6 6-4 4-6-6z" />
      <circle cx="16" cy="34" r="4" />
    </g>
  ),
  widefield: (
    <g>
      <ellipse cx="24" cy="24" rx="18" ry="11" />
      <circle cx="24" cy="24" r="4" />
    </g>
  ),
  octa: (
    <g>
      <path d="M8 24h8l4-10 6 20 4-10h10" />
    </g>
  ),
};

export default function Technology() {
  return (
    <section id="technology" className="relative overflow-hidden bg-alt py-16 sm:py-20 md:py-28 lg:py-36">
      <div aria-hidden className="pointer-events-none absolute inset-0 grid-atlas opacity-40 [mask-image:radial-gradient(90%_70%_at_50%_30%,black,transparent_80%)]" />
      <div className="container-p relative">
        <SectionHeading
          title={
            <>
              World-class imaging.
              <br />
              <span className="font-display italic text-accent">Diagnosis you can trust.</span>
            </>
          }
          subtitle="A suite of precision instruments that reads your retina in extraordinary detail — layer by layer, vessel by vessel."
        />

        <div className="mt-16 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {technology.map((t, i) => (
            <Reveal key={t.id} delay={(i % 3) * 0.08}>
              <div
                data-cursor="hover"
                className="plate group relative h-full overflow-hidden p-7 transition-[transform,border-color,box-shadow] duration-300 ease-out-strong hover:-translate-y-1.5 hover:border-accent/30 hover:shadow-lift"
              >
                {/* scan-line sweep on hover (these are imaging instruments) */}
                <div className="pointer-events-none absolute inset-0 overflow-hidden opacity-0 transition-opacity duration-500 group-hover:opacity-100">
                  <div className="absolute -inset-x-2 top-0 h-px -translate-y-full bg-accent/60 transition-transform duration-[1800ms] ease-in-out group-hover:translate-y-[2000%]" />
                </div>

                <div className="relative flex items-start justify-between gap-3">
                  <svg width="46" height="46" viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="text-accent">
                    {icons[t.id]}
                  </svg>
                  <span className="atlas-label border-b border-line pb-1">{t.name}</span>
                </div>

                <h3 className="relative mt-6 font-display text-xl font-medium text-fg">{t.full}</h3>
                <p className="relative mt-2 text-sm leading-relaxed text-fg-soft">{t.blurb}</p>

                {/* registration marks */}
                <span className="pointer-events-none absolute left-3 top-3 h-3.5 w-3.5 border-l border-t border-accent/35 transition-colors duration-300 group-hover:border-accent/70" />
                <span className="pointer-events-none absolute bottom-3 right-3 h-3.5 w-3.5 border-b border-r border-accent/35 transition-colors duration-300 group-hover:border-accent/70" />
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
