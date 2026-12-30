'use client';

import { technology } from '@/lib/content';
import { SectionHeading } from '@/components/ui/Section';
import { Reveal } from '@/components/ui/Reveal';
import InstrumentFigure from '@/components/atlas/InstrumentFigure';

export default function Technology() {
  return (
    <section id="technology" className="relative overflow-hidden bg-alt py-20 md:py-28 lg:py-36">
      <div className="container-p relative">
        <SectionHeading
          title={
            <>
              More than 50 diagnostic systems, one clear answer.
            </>
          }
          subtitle="Precision instruments that read your retina layer by layer, vessel by vessel. Here is what six of them do."
        />

        <ul className="mt-14 grid grid-cols-1 gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
          {technology.map((t, i) => (
            <li key={t.id}>
              <Reveal delay={(i % 3) * 0.08}>
                <div className="overflow-hidden rounded-[14px] border border-line-strong bg-bright">
                  <InstrumentFigure id={t.id} className="block h-auto w-full" />
                </div>
                <h3 className="mt-5 font-display text-2xl leading-snug text-fg">{t.full}</h3>
                <p className="mt-2 max-w-sm text-pretty text-base leading-relaxed text-fg-soft">{t.blurb}</p>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
