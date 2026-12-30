'use client';

import { useEffect, useRef, useState } from 'react';
import { animate, useInView, useReducedMotion } from 'framer-motion';
import { SegmentedControl, SegmentedControlItem } from '@astryxdesign/core/SegmentedControl';
import { visionModes } from '@/lib/content';
import { SectionHeading } from '@/components/ui/Section';
import { AffectedScene, HealthyScene } from '@/components/atlas/ReadingScene';

const short: Record<string, string> = { diabetic: 'Diabetic', amd: 'Macular', detachment: 'Detached' };

export default function VisionSimulator() {
  const [mode, setMode] = useState('diabetic');
  const [pos, setPos] = useState(50);
  const wrap = useRef<HTMLDivElement>(null);
  const touched = useRef(false);
  const dragging = useRef(false);
  const inView = useInView(wrap, { once: true, amount: 0.5 });
  const reduced = useReducedMotion();

  // Show once that the divider moves, then leave it to the visitor.
  useEffect(() => {
    if (!inView || reduced || touched.current) return;
    const c = animate(4, 60, {
      duration: 1.8,
      ease: [0.45, 0, 0.15, 1],
      onUpdate: (v) => (touched.current ? c.stop() : setPos(v)),
    });
    return () => c.stop();
  }, [inView, reduced]);

  const move = (clientX: number) => {
    const r = wrap.current?.getBoundingClientRect();
    if (!r) return;
    touched.current = true;
    setPos(Math.max(2, Math.min(98, ((clientX - r.left) / r.width) * 100)));
  };

  const active = visionModes.find((m) => m.id === mode)!;

  return (
    <section id="simulator" className="relative bg-alt py-20 md:py-28 lg:py-36">
      <div className="container-p">
        <div className="grid items-end gap-8 lg:grid-cols-[1.3fr_1fr]">
          <SectionHeading
            focus
            title={
              <>
                See through <span className="italic text-accent">their eyes.</span>
              </>
            }
            subtitle="A letter, a clock, a reading chart. Drag the divider to see how each condition can change them."
          />
          <SegmentedControl
            value={mode}
            onChange={(v) => {
              setMode(v);
              if (pos < 45) setPos(60);
            }}
            label="Choose a condition to simulate"
            layout="fill"
            size="lg"
          >
            {visionModes.filter((m) => m.id !== 'normal').map((m) => (
              <SegmentedControlItem key={m.id} value={m.id} label={short[m.id]} />
            ))}
          </SegmentedControl>
        </div>

        <div
          ref={wrap}
          onPointerDown={(e) => {
            dragging.current = true;
            e.currentTarget.setPointerCapture(e.pointerId);
            if (e.pointerType === 'mouse') move(e.clientX);
          }}
          onPointerMove={(e) => dragging.current && move(e.clientX)}
          onPointerUp={() => (dragging.current = false)}
          onPointerCancel={() => (dragging.current = false)}
          className="relative mt-10 aspect-[4/3] w-full cursor-ew-resize touch-pan-y select-none overflow-hidden rounded-[14px] border border-line-strong sm:aspect-[16/9] lg:aspect-[2/1]"
        >
          <HealthyScene />
          <div className="absolute inset-0" style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}>
            <AffectedScene mode={mode} />
          </div>

          <span className="absolute bottom-3 left-3 rounded-md bg-ink px-3 py-1.5 text-sm text-paper transition-opacity" style={{ opacity: pos > 34 ? 1 : 0 }}>
            {active.label}
          </span>
          <span className="absolute bottom-3 right-3 rounded-md bg-paper px-3 py-1.5 text-sm text-ink transition-opacity" style={{ opacity: pos < 72 ? 1 : 0 }}>
            Healthy vision
          </span>

          <div aria-hidden className="pointer-events-none absolute inset-y-0 w-[3px] -translate-x-1/2 bg-paper" style={{ left: `${pos}%` }}>
            <span className="absolute left-1/2 top-1/2 flex h-14 w-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-ink/20 bg-paper text-medical-blue shadow-atlas">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                <path d="M8 7l-5 5 5 5M16 7l5 5-5 5" />
              </svg>
            </span>
          </div>
          {/* the same control for keyboard and screen readers */}
          <input
            type="range"
            min={2}
            max={98}
            value={Math.round(pos)}
            onChange={(e) => {
              touched.current = true;
              setPos(Number(e.target.value));
            }}
            aria-label={`Compare ${active.label} with healthy vision`}
            className="peer pointer-events-none absolute inset-x-0 bottom-0 h-px w-full opacity-0"
          />
          <span aria-hidden className="pointer-events-none absolute inset-1 rounded-[11px] peer-focus-visible:ring-4 peer-focus-visible:ring-accent-live" />
        </div>

        <p className="mt-5 text-lg text-fg" aria-live="polite">
          {active.desc} <span className="text-fg-soft">Simulation only. Everyone&apos;s experience is different.</span>
        </p>
      </div>
    </section>
  );
}
