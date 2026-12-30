'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { SegmentedControl, SegmentedControlItem } from '@astryxdesign/core/SegmentedControl';
import { clinic, conditions, type Condition } from '@/lib/content';
import { SectionHeading } from '@/components/ui/Section';
import FundusFigure, { type FundusKind } from '@/components/atlas/FundusFigure';
import BrandButton from '@/components/ui/BrandButton';
import { scrollToId } from '@/lib/scroll';

const EASE = [0.16, 1, 0.3, 1] as const;

function Detail({ c }: { c: Condition }) {
  const [view, setView] = useState('finding');
  const urgent = c.id === 'retinal-detachment';

  return (
    <div className="grid gap-7 p-5 sm:p-8 md:grid-cols-[1fr_1fr] md:gap-10 lg:p-10">
      <div>
        <FundusFigure
          key={c.id}
          kind={c.id as FundusKind}
          treated={view === 'goal'}
          animateOn="mount"
          weight={0.75}
          className="mx-auto h-auto w-full max-w-[340px]"
        />
        <div className="mt-5">
          <SegmentedControl value={view} onChange={setView} label="Show the retina" layout="fill" size="lg">
            <SegmentedControlItem value="finding" label="Finding" />
            <SegmentedControlItem value="goal" label="Goal" />
          </SegmentedControl>
        </div>
        <p className="mt-3 min-h-[2.6rem] text-sm text-fg-soft">{view === 'goal' ? 'What treatment aims for. Results differ from person to person.' : 'Illustration of the typical sign.'}</p>
      </div>

      <div className="flex flex-col items-start">
        <h3 className="text-balance font-display text-3xl leading-tight text-fg lg:text-[2.1rem]">{c.name}</h3>
        <p className="mt-4 text-pretty text-base leading-relaxed text-fg-soft">{c.description}</p>
        <h4 className="mt-6 text-base font-medium text-fg">What you may notice</h4>
        <ul className="mt-2 w-full">
          {c.signs.map((s, i) => (
            <motion.li
              key={s}
              initial={{ opacity: 0, x: 10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.25 + i * 0.08, duration: 0.5, ease: EASE }}
              className="border-b border-line py-2.5 text-base text-fg"
            >
              {s}
            </motion.li>
          ))}
        </ul>
        <div className="mt-7">
          {urgent ? (
            <>
              <p className="mb-3 text-base font-medium text-signal">This is an emergency. Do not wait for an appointment.</p>
              <BrandButton size="lg" href={clinic.phoneHref} className="!bg-signal !text-bright">
                {`Call ${clinic.phone}`}
              </BrandButton>
            </>
          ) : (
            <BrandButton size="lg" onClick={() => scrollToId('#book')}>
              Book a consultation
            </BrandButton>
          )}
        </div>
      </div>
    </div>
  );
}

/** Choose a condition, see its defining sign draw itself on the retina.
    A list beside a plate on large screens, an accordion on small ones. */
export default function Conditions() {
  const [desk, setDesk] = useState(conditions[0].id);
  const [open, setOpen] = useState<string | null>(conditions[0].id);
  const current = conditions.find((c) => c.id === desk)!;

  return (
    <section id="conditions" className="relative bg-page py-20 md:py-28 lg:py-36">
      <div className="container-p relative">
        <SectionHeading
          title={
            <>
              Retinal conditions, explained.
            </>
          }
          subtitle="Choose a condition to see what it does to the retina, what you might notice, and what treatment aims for."
        />

        {/* large screens */}
        <div className="mt-14 hidden gap-8 lg:grid lg:grid-cols-[0.8fr_1.6fr]">
          <ul className="border-t border-line-strong">
            {conditions.map((c) => {
              const on = c.id === desk;
              return (
                <li key={c.id} className="relative border-b border-line-strong">
                  {on && (
                    <motion.span
                      layoutId="condition-marker"
                      transition={{ duration: 0.45, ease: EASE }}
                      className="absolute inset-0 rounded-md bg-accent/[0.09]"
                    />
                  )}
                  <button
                    type="button"
                    aria-pressed={on}
                    onClick={() => setDesk(c.id)}
                    className="group relative flex w-full items-center gap-4 px-3 py-3 text-left"
                  >
                    <FundusFigure kind={c.id as FundusKind} weight={1.5} className="h-12 w-12 shrink-0" />
                    <span className={`flex-1 font-display text-lg leading-snug transition-colors duration-200 ${on ? 'text-accent' : 'text-fg group-hover:text-accent'}`}>
                      {c.name}
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>
          <div className="plate self-start overflow-hidden">
            <motion.div
              key={current.id}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.35 }}
            >
              <Detail c={current} />
            </motion.div>
          </div>
        </div>

        {/* small screens */}
        <ul className="mt-10 border-t border-line-strong lg:hidden">
          {conditions.map((c) => {
            const on = open === c.id;
            return (
              <li key={c.id} className="border-b border-line-strong">
                <button
                  type="button"
                  aria-expanded={on}
                  onClick={() => setOpen(on ? null : c.id)}
                  className="flex w-full items-center gap-4 py-3.5 text-left"
                >
                  <FundusFigure kind={c.id as FundusKind} weight={1.5} className="h-14 w-14 shrink-0" />
                  <span className="flex-1">
                    <span className={`block font-display text-xl leading-snug ${on ? 'text-accent' : 'text-fg'}`}>{c.name}</span>
                    <span className="mt-0.5 block text-[0.95rem] leading-snug text-fg-soft">{c.short}</span>
                  </span>
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden className={`shrink-0 text-accent transition-transform duration-300 ${on ? 'rotate-180' : ''}`}>
                    <path d="M6 9l6 6 6-6" />
                  </svg>
                </button>
                <AnimatePresence initial={false}>
                  {on && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.4, ease: EASE }}
                      className="overflow-hidden"
                    >
                      <div className="plate mb-5">
                        <Detail c={c} />
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
