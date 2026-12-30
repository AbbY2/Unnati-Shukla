'use client';

import { useEffect, useRef, useState } from 'react';
import { useInView } from 'framer-motion';
import { stats } from '@/lib/content';

function Counter({ value, suffix }: { value: number; suffix: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: '-20%' });
  const [n, setN] = useState(0);

  useEffect(() => {
    if (!inView) return;
    let raf = 0;
    const start = performance.now();
    const dur = 1800;
    const tick = (now: number) => {
      const p = Math.min(1, (now - start) / dur);
      const eased = 1 - Math.pow(1 - p, 3);
      setN(Math.round(value * eased));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, value]);

  const display = n >= 1000 ? n.toLocaleString('en-IN') : n;
  return (
    <span ref={ref} className="tabular-nums">
      {display}
      <span className="text-accent">{suffix}</span>
    </span>
  );
}

export default function Stats() {
  return (
    <section className="relative overflow-hidden bg-alt py-16 md:py-24">
      <div className="container-p relative">
        <div className="plate-raised grid grid-cols-2 overflow-hidden md:grid-cols-4">
          {stats.map((s, i) => (
            <div
              key={s.label}
              className={`px-5 py-8 text-center md:py-10 ${i % 2 === 1 ? 'border-l border-line' : ''} ${i >= 2 ? 'border-t border-line md:border-t-0' : ''} ${i === 2 ? 'md:border-l' : ''} ${i === 3 ? 'md:border-l' : ''}`}
            >
              <div className="font-display text-4xl font-medium leading-none tracking-tight text-fg md:text-6xl">
                <Counter value={s.value} suffix={s.suffix} />
              </div>
              <div className="atlas-label mx-auto mt-4 max-w-[9rem]">{s.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
