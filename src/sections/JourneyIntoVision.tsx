'use client';

import { useRef } from 'react';
import { motion, useScroll, useTransform, MotionValue } from 'framer-motion';

const layers = [
  { name: 'Cornea', desc: 'The clear front window that first bends incoming light.', at: 0.06 },
  { name: 'Lens', desc: 'Focuses light with exquisite precision onto the retina.', at: 0.26 },
  { name: 'Vitreous', desc: 'The clear gel that gives the eye its form.', at: 0.46 },
  { name: 'Macula', desc: 'The centre of sharp, detailed central vision.', at: 0.64 },
  { name: 'Retina', desc: 'A living screen that turns light into sight.', at: 0.8 },
  { name: 'Optic Nerve', desc: 'The cable carrying vision to the brain.', at: 0.94 },
];

function Ring({ progress, index, total }: { progress: MotionValue<number>; index: number; total: number }) {
  const base = index / total;
  const scale = useTransform(progress, [Math.max(0, base - 0.25), base + 0.2], [0.2, 3.2]);
  const opacity = useTransform(
    progress,
    [Math.max(0, base - 0.25), base - 0.05, base + 0.1, base + 0.22],
    [0, 0.85, 0.85, 0]
  );
  const accent = index % 2 === 1;
  return (
    <motion.div style={{ scale, opacity }} className="absolute inset-0 flex items-center justify-center">
      <div
        className={`h-[46vmin] w-[46vmin] rounded-full border ${accent ? 'border-accent/70' : 'border-fg/25'}`}
      />
    </motion.div>
  );
}

export default function JourneyIntoVision() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] });

  const coreScale = useTransform(scrollYProgress, [0, 1], [0.6, 2.4]);
  const coreOpacity = useTransform(scrollYProgress, [0, 0.8, 1], [0.35, 0.9, 0.6]);
  const tunnelRotate = useTransform(scrollYProgress, [0, 1], [0, 40]);

  return (
    <section id="journey" ref={ref} className="force-dark relative h-[420vh] bg-alt">
      <div className="sticky top-0 flex h-[100svh] items-center justify-center overflow-hidden">
        {/* specimen-plate backdrop + measurement grid */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_45%,rgb(24_31_36)_0%,rgb(17_23_27)_55%,rgb(12_17_20)_100%)]" />
        <div aria-hidden className="absolute inset-0 grid-atlas opacity-40 [mask-image:radial-gradient(70%_70%_at_50%_50%,black,transparent_80%)]" />

        {/* travelling rings — the journey inward */}
        <motion.div style={{ rotate: tunnelRotate }} className="absolute inset-0">
          {layers.map((_, i) => (
            <Ring key={i} progress={scrollYProgress} index={i} total={layers.length} />
          ))}
        </motion.div>

        {/* the macula we approach — a measured iris, not a glow */}
        <motion.div style={{ scale: coreScale, opacity: coreOpacity }} className="pointer-events-none absolute flex h-[28vmin] w-[28vmin] items-center justify-center">
          <div className="absolute inset-0 rounded-full border border-accent/50" />
          <div className="absolute inset-[22%] rounded-full border border-accent/40" />
          <div className="h-3 w-3 rounded-full bg-accent" />
        </motion.div>

        {/* section title */}
        <div className="absolute top-[13%] z-10 px-6 text-center">
          <span className="atlas-label atlas-label-accent">The passage of light</span>
          <h2 className="mt-3 font-display text-3xl font-normal tracking-tight text-fg md:text-5xl">
            Journey into your vision
          </h2>
        </div>

        {layers.map((l, i) => (
          <Label key={l.name} layer={l} progress={scrollYProgress} index={i} />
        ))}

        {/* progress rail */}
        <div className="absolute bottom-10 left-1/2 z-10 flex -translate-x-1/2 items-center gap-2.5">
          {layers.map((l, i) => (
            <Dot key={i} progress={scrollYProgress} at={l.at} />
          ))}
        </div>
      </div>
    </section>
  );
}

function Label({ layer, progress, index }: { layer: { name: string; desc: string; at: number }; progress: MotionValue<number>; index: number }) {
  const opacity = useTransform(progress, [layer.at - 0.09, layer.at - 0.02, layer.at + 0.06, layer.at + 0.12], [0, 1, 1, 0]);
  const y = useTransform(progress, [layer.at - 0.09, layer.at + 0.12], [30, -30]);
  const side = index % 2 === 0;
  return (
    <motion.div
      style={{ opacity, y }}
      className={`absolute z-20 max-w-xs px-6 ${side ? 'left-[8%] text-left md:left-[13%]' : 'right-[8%] text-right md:right-[13%]'}`}
    >
      <span className="atlas-label atlas-label-accent">Fig. {index + 1}</span>
      <h3 className="mt-2 font-display text-3xl font-normal text-fg md:text-4xl">{layer.name}</h3>
      <p className="mt-2 text-sm leading-relaxed text-fg-soft">{layer.desc}</p>
    </motion.div>
  );
}

function Dot({ progress, at }: { progress: MotionValue<number>; at: number }) {
  const scale = useTransform(progress, [at - 0.08, at, at + 0.08], [1, 1.9, 1]);
  const bg = useTransform(
    progress,
    [at - 0.08, at, at + 0.08],
    ['rgba(237,229,213,0.25)', 'rgb(101,182,240)', 'rgba(237,229,213,0.25)']
  );
  return <motion.span style={{ scale, backgroundColor: bg }} className="h-1.5 w-1.5 rounded-full" />;
}
