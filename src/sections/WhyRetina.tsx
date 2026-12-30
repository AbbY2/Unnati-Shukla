'use client';

import { Reveal, FocusIn } from '@/components/ui/Reveal';
import FundusFigure from '@/components/atlas/FundusFigure';

const facts = [
  { k: '120 million', v: 'rod cells for low light and movement' },
  { k: '6 million', v: 'cone cells for colour and detail' },
  { k: 'About 0.2 mm', v: 'thick at the centre of your vision' },
];

export default function WhyRetina() {
  return (
    <section className="relative overflow-hidden bg-alt py-20 md:py-28 lg:py-36">
      <div className="container-p relative grid items-center gap-12 md:gap-16 lg:grid-cols-[1fr_1.05fr]">
        <div>
          <h2 className="text-balance font-display text-[2.4rem] font-normal leading-[1.05] tracking-tight text-fg md:text-6xl">
            <FocusIn>
              The retina turns light into life.
            </FocusIn>
          </h2>
          <Reveal delay={0.15}>
            <p className="mt-6 max-w-md text-pretty text-lg leading-relaxed text-fg-soft">
              A layer of living tissue, a fraction of a millimetre thick, turns every image you see
              into signals your brain can read. Protect it, and you protect everything you love to look at.
            </p>
          </Reveal>
          <Reveal delay={0.25}>
            <dl className="mt-10 max-w-md divide-y divide-line-strong border-y border-line-strong">
              {facts.map((f) => (
                <div key={f.k} className="flex flex-col gap-x-6 py-4 sm:flex-row sm:items-baseline">
                  <dt className="font-display text-2xl text-fg sm:w-44 sm:shrink-0">{f.k}</dt>
                  <dd className="m-0 text-base leading-snug text-fg-soft">{f.v}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>

        <figure className="relative m-0 mx-auto w-full max-w-[620px]">
          <FundusFigure weight={0.62} signal className="h-auto w-full" />
          {/* captions sit under what they name */}
          <span className="absolute left-[44%] top-[61%] -translate-x-1/2 text-[0.95rem] leading-none text-accent">Macula</span>
          <span className="absolute left-[89%] top-[44%] -translate-x-1/2 text-center text-[0.95rem] leading-tight text-fg">Optic<br />disc</span>
          <figcaption className="mt-4 text-center text-[0.95rem] text-fg-soft">
            The back of the eye, as your doctor sees it.
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
