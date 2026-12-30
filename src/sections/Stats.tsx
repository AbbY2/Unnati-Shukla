'use client';

import { useEffect, useRef, useState } from 'react';
import { useInView, useReducedMotion } from 'framer-motion';
import { stats } from '@/lib/content';

/**
 * Odometer. The true figure is what renders by default (server, no JS, reduced
 * motion); the wheels are wound back to zero only if they can roll into view.
 */
function Odometer({ value, suffix, delay }: { value: number; suffix: string; delay: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: '0px 0px -10% 0px' });
  const reduced = useReducedMotion();
  const [wound, setWound] = useState(false);
  const text = value.toLocaleString('en-IN');

  useEffect(() => {
    if (reduced || !ref.current) return;
    if (ref.current.getBoundingClientRect().top > window.innerHeight) setWound(true);
  }, [reduced]);

  const rolled = !wound || inView;

  return (
    <span ref={ref} className="inline-flex items-baseline">
      <span className="sr-only">{text + suffix}</span>
      <span aria-hidden className="inline-flex leading-[1.15] [font-variant-numeric:lining-nums_tabular-nums]">
        {text.split('').map((ch, i) =>
          /\d/.test(ch) ? (
            <span key={i} className="inline-block h-[1.15em] overflow-hidden">
              <span
                className="flex flex-col"
                style={{
                  transform: `translateY(${rolled ? -Number(ch) * 10 : 0}%)`,
                  transition: wound && inView ? `transform ${1.3 + i * 0.16}s cubic-bezier(0.16,1,0.3,1) ${delay}s` : 'none',
                }}
              >
                {Array.from({ length: 10 }, (_, d) => (
                  <span key={d} className="block h-[1.15em]">{d}</span>
                ))}
              </span>
            </span>
          ) : (
            <span key={i}>{ch}</span>
          )
        )}
        <span className="text-accent">{suffix}</span>
      </span>
    </span>
  );
}

export default function Stats() {
  return (
    <section aria-label="The clinic in numbers" className="relative bg-alt py-14 md:py-20">
      <dl className="container-p grid grid-cols-2 gap-y-10 lg:grid-cols-4">
        {stats.map((s, i) => (
          <div
            key={s.label}
            className={`flex flex-col-reverse justify-end px-4 sm:px-8 ${i % 2 ? 'border-l border-line-strong' : ''} ${i === 2 ? 'lg:border-l lg:border-line-strong' : ''} ${i === 0 ? 'lg:pl-0' : ''}`}
          >
            <dt className="mt-2 max-w-[11rem] text-base leading-snug text-fg-soft">{s.label}</dt>
            <dd className="m-0 font-display text-[2.6rem] font-normal tracking-tight text-fg sm:text-6xl xl:text-7xl">
              <Odometer value={s.value} suffix={s.suffix} delay={i * 0.1} />
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
