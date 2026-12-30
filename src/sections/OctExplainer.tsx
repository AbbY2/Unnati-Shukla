'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import { animate, useInView, useReducedMotion } from 'framer-motion';
import { SectionHeading } from '@/components/ui/Section';

/**
 * How an OCT scan works: a line of light crosses the retina, and the machine
 * draws the slice beneath it. The slice is computed from where the line sits,
 * so the dip at the fovea and the cup at the optic disc appear where they should.
 */

const FOVEA = { x: 88, y: 100 };
const DISC = { x: 146, y: 100 };
const RPE = 84;
const FRACTIONS = [0, 0.18, 0.34, 0.52, 0.72, 1];

const arcades = [
  'M143 94 C138 58 100 38 40 60', 'M143 106 C138 142 100 162 42 146',
  'M147 92 C156 72 168 62 186 58', 'M147 108 C156 128 168 138 186 142',
  'M116 56 C106 68 98 74 90 78', 'M118 144 C108 132 100 126 92 122',
];

function slice(y: number) {
  const fovea = Math.exp(-(((y - FOVEA.y) / 13) ** 2));
  const disc = Math.exp(-(((y - DISC.y) / 10) ** 2));
  const top = (x: number) =>
    30 + Math.sin(x / 34 + y / 50) * 1.4 +
    fovea * (26 * Math.exp(-(((x - FOVEA.x) / 11) ** 2)) - 4 * Math.exp(-(((Math.abs(x - FOVEA.x) - 24) / 10) ** 2))) +
    disc * 46 * Math.exp(-(((x - DISC.x) / 7) ** 2));
  const path = (f: number) => {
    let d = '';
    let pen = false;
    for (let x = 0; x <= 200; x += 2) {
      // Deeper layers stop at the disc, where the nerve leaves the eye.
      if (f > 0 && disc > 0.25 && Math.abs(x - DISC.x) < 11 * disc) { pen = false; continue; }
      const t = Math.min(top(x), RPE - 2);
      const yy = f === 0 ? top(x) : t + (RPE - t) * f;
      d += `${pen ? 'L' : 'M'}${x} ${yy.toFixed(1)}`;
      pen = true;
    }
    return d;
  };
  return { layers: FRACTIONS.map(path), fovea, disc };
}

export default function OctExplainer() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.45 });
  const reduced = useReducedMotion();
  const [y, setY] = useState(100);
  const touched = useRef(false);

  // One demonstration sweep, ending on the fovea. The reader takes over any time.
  useEffect(() => {
    if (!inView || reduced || touched.current) return;
    const c = animate(28, 100, {
      duration: 3.2,
      ease: [0.45, 0, 0.2, 1],
      onUpdate: (v) => (touched.current ? c.stop() : setY(v)),
    });
    return () => c.stop();
  }, [inView, reduced]);

  const { layers, fovea, disc } = useMemo(() => slice(y), [y]);
  const note =
    disc > 0.6 && fovea > 0.6
      ? 'Here the line crosses the centre of your vision. The healthy retina dips at the fovea, and opens on the right where the optic nerve leaves.'
      : fovea > 0.25
        ? 'Close to the centre, the dip begins to show. Swelling here is what blurs reading and faces.'
        : 'Away from the centre, healthy layers run smooth and even. Fluid or bleeding would push them apart.';

  return (
    <section className="relative overflow-hidden bg-page py-20 md:py-28 lg:py-36">
      <div className="container-p relative">
        <SectionHeading
          title="See your retina in layers, with only light."
          subtitle="An OCT scan takes seconds and nothing touches your eye. Move the line to see how each slice is made."
        />

        <div ref={ref} className="mt-12 grid items-stretch gap-6 lg:grid-cols-[0.8fr_1.2fr] lg:gap-10">
          <div className="flex items-center gap-4 sm:gap-6">
            <svg viewBox="0 0 200 200" className="h-auto min-w-0 flex-1 text-fg" fill="none" aria-hidden>
              <defs><clipPath id="oct-field"><circle cx="100" cy="100" r="92" /></clipPath></defs>
              <circle cx="100" cy="100" r="94" className="fill-bright" stroke="currentColor" strokeOpacity="0.35" strokeWidth="1.2" />
              <g clipPath="url(#oct-field)">
                <g stroke="currentColor" strokeOpacity="0.55" strokeWidth="1.8" strokeLinecap="round">
                  {arcades.map((d) => <path key={d} d={d} />)}
                </g>
                <circle cx="146" cy="100" r="12" stroke="currentColor" strokeOpacity="0.6" strokeWidth="1.4" />
                <circle cx="88" cy="100" r="16" stroke="currentColor" strokeOpacity="0.3" strokeDasharray="2 4" />
                <rect x="0" y={y - 5} width="200" height="10" className="fill-accent-live" fillOpacity="0.16" />
                <path d={`M0 ${y} H200`} className="text-accent-live" stroke="currentColor" strokeWidth="2" />
              </g>
            </svg>
            <input
              type="range"
              min={20}
              max={180}
              step={1}
              value={Math.round(y)}
              onChange={(e) => {
                touched.current = true;
                setY(Number(e.target.value));
              }}
              aria-label="Move the scan line up or down the retina"
              aria-valuetext={fovea > 0.6 ? 'At the centre of vision' : y < 100 ? 'Above the centre' : 'Below the centre'}
              className="atlas-range atlas-range-y"
            />
          </div>

          <figure className="plate m-0 flex flex-col justify-between p-5 sm:p-7">
            <svg viewBox="0 0 200 118" className="h-auto w-full text-fg" fill="none" role="img" aria-label="Cross-section of the retina under the scan line">
              <path d={`${layers[0]} L200 ${RPE} L0 ${RPE} Z`} className="fill-accent" fillOpacity="0.07" />
              <g stroke="currentColor" strokeLinejoin="round" strokeLinecap="round">
                {layers.map((d, i) => (
                  <path
                    key={i}
                    d={d}
                    className={i === 0 ? 'text-accent-live' : i === 5 ? 'text-accent' : ''}
                    strokeWidth={[1.6, 0.6, 0.6, 0.8, 0.6, 2.2][i]}
                    strokeOpacity={i === 0 || i === 5 ? 1 : 0.5}
                  />
                ))}
                {Array.from({ length: 24 }).map((_, i) => (
                  <path key={i} d={`M${i * 8.6 + 1} ${95 + (i % 3) * 5} q3 -3 6 0`} strokeWidth="0.7" strokeOpacity="0.32" />
                ))}
              </g>
              <g className="font-mono" fontSize="6" fontWeight={500}>
                <text x="2" y="20" className="fill-accent">Surface of the retina</text>
                <text x="2" y="116" className="fill-fg">Blood supply behind it</text>
              </g>
            </svg>
            <figcaption className="mt-5 min-h-[7.5rem] border-t border-line-strong pt-4 text-lg leading-relaxed text-fg sm:min-h-[5.5rem]">
              {note}
              <span className="mt-1 block text-sm text-fg-soft">Illustration of a healthy retina, not a patient scan.</span>
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}
