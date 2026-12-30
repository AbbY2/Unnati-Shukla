'use client';

import { useEffect, useRef, useState } from 'react';
import { useInView, useReducedMotion } from 'framer-motion';
import { clinic, conditions } from '@/lib/content';
import { SectionHeading } from '@/components/ui/Section';
import BrandButton from '@/components/ui/BrandButton';
import WarningView from '@/components/atlas/WarningView';

const emergency = conditions.find((c) => c.id === 'retinal-detachment')!;
const HOLD = 5000;

/** The one place the signal colour is allowed to raise its voice. */
export default function VisionTimeline() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { amount: 0.4 });
  const reduced = useReducedMotion();
  const [sign, setSign] = useState(0);
  const [touched, setTouched] = useState(false);

  // Shows each sign once, then rests on the last until the visitor chooses.
  useEffect(() => {
    if (!inView || reduced || touched || sign === emergency.signs.length - 1) return;
    const id = setTimeout(() => setSign((n) => n + 1), HOLD);
    return () => clearTimeout(id);
  }, [inView, reduced, touched, sign]);

  return (
    <section className="relative overflow-hidden bg-page py-20 md:py-28 lg:py-36">
      <div ref={ref} className="container-p grid gap-8 md:grid-cols-2 md:grid-rows-[auto_1fr] md:gap-x-12 lg:gap-x-24">
        <SectionHeading
          title="Every day counts."
          subtitle="Some changes should never wait. These can be signs of a retinal detachment, which is a surgical emergency."
        />
        {/* on phones the view sits above the list, so a tap changes something you can see */}
        <div className="order-last self-start md:order-none">
          <div className="rounded-[14px] border border-signal/50 bg-bright p-5 sm:p-7">
            <h3 className="font-display text-2xl leading-snug text-signal">Call us straight away if you notice</h3>
            <ul className="mt-3">
              {emergency.signs.map((s, i) => (
                <li key={s} className="border-b border-line">
                  <button
                    type="button"
                    aria-pressed={sign === i}
                    onClick={() => {
                      setTouched(true);
                      setSign(i);
                    }}
                    className={`flex min-h-[56px] w-full items-center gap-3 text-left text-lg transition-colors ${sign === i ? 'text-signal' : 'text-fg hover:text-signal'}`}
                  >
                    <span aria-hidden className={`h-3 w-3 shrink-0 rounded-full border border-signal transition-colors duration-300 ${sign === i ? 'bg-signal' : ''}`} />
                    {s}
                  </button>
                </li>
              ))}
            </ul>
            <div className="mt-6">
              <BrandButton size="lg" href={clinic.phoneHref} className="!bg-signal !text-bright">
                {`Call ${clinic.phone}`}
              </BrandButton>
            </div>
          </div>
        </div>

        <figure className="m-0 mx-auto w-full max-w-[250px] md:col-start-2 md:row-span-2 md:row-start-1 md:max-w-[520px] md:self-center">
          <WarningView sign={sign} />
          <figcaption className="mt-3 text-center text-base text-fg-soft md:mt-4">
            How it can look: {emergency.signs[sign].toLowerCase()}. Illustration only.
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
