'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { TextInput } from '@astryxdesign/core/TextInput';
import { TextArea } from '@astryxdesign/core/TextArea';
import { SectionHeading } from '@/components/ui/Section';
import BrandButton from '@/components/ui/BrandButton';
import { clinic } from '@/lib/content';

const services = [
  { id: 'consult', title: 'Retina Consultation', desc: 'A comprehensive retinal evaluation.' },
  { id: 'diabetic', title: 'Diabetic Eye Check', desc: 'Screening & monitoring for diabetes.' },
  { id: 'imaging', title: 'Advanced Imaging', desc: 'OCT, fundus & wide-field scans.' },
  { id: 'surgery', title: 'Surgical Opinion', desc: 'Second opinion on retinal surgery.' },
  { id: 'rop', title: 'ROP Screening', desc: 'For premature infants.' },
  { id: 'other', title: 'Something Else', desc: 'Tell us what you need.' },
];

const times = ['10:00', '11:30', '13:00', '15:00', '16:30', '18:00'];

function nextDays(count: number) {
  const out: { key: string; day: string; date: string; month: string }[] = [];
  const d = new Date();
  for (let i = 1; out.length < count; i++) {
    const nd = new Date(d);
    nd.setDate(d.getDate() + i);
    if (nd.getDay() === 0) continue; // clinic closed Sunday
    out.push({
      // Local parts: toISOString() would give yesterday before 05:30 IST
      key: `${nd.getFullYear()}-${String(nd.getMonth() + 1).padStart(2, '0')}-${String(nd.getDate()).padStart(2, '0')}`,
      day: nd.toLocaleDateString('en-IN', { weekday: 'short' }),
      date: String(nd.getDate()).padStart(2, '0'),
      month: nd.toLocaleDateString('en-IN', { month: 'short' }),
    });
  }
  return out;
}

const longDate = (key: string) =>
  new Date(`${key}T12:00`).toLocaleDateString('en-IN', { weekday: 'long', day: 'numeric', month: 'long' });

const steps = ['Service', 'Date & Time', 'Your Details', 'Confirm'];

export default function Booking() {
  const [step, setStep] = useState(0);
  const [done, setDone] = useState(false);
  const [data, setData] = useState({
    service: '',
    date: '',
    time: '',
    name: '',
    phone: '',
    notes: '',
  });

  const days = nextDays(6);
  const set = (k: string, v: string) => setData((d) => ({ ...d, [k]: v }));

  const canNext =
    (step === 0 && data.service) ||
    (step === 1 && data.date && data.time) ||
    (step === 2 && data.name && data.phone.replace(/\D/g, '').length >= 8) ||
    step === 3;

  const selectedService = services.find((s) => s.id === data.service);

  // There is no booking server, so the request travels as a WhatsApp message
  // that the patient sends. Nothing is stored by the site.
  const message = [
    `Hello ${clinic.name}, I would like an appointment.`,
    `Service: ${selectedService?.title ?? ''}`,
    data.date && `Preferred time: ${longDate(data.date)}, ${data.time}`,
    `Name: ${data.name}`,
    `Phone: ${data.phone}`,
    data.notes && `Notes: ${data.notes}`,
  ]
    .filter(Boolean)
    .join('\n');
  const waLink = `${clinic.whatsapp}?text=${encodeURIComponent(message)}`;

  return (
    <section id="book" className="relative overflow-hidden bg-page py-20 md:py-28 lg:py-36">
      <div className="container-p relative">
        <SectionHeading
          align="center"
          title="Request an appointment"
          subtitle="Four short steps, then send it to us on WhatsApp. We will reply to confirm your time."
        />

        <div className="mx-auto mt-14 max-w-2xl">
          <div className="plate-raised relative overflow-hidden p-6 md:p-10">
            <AnimatePresence mode="wait">
              {done ? (
                <Success key="success" waLink={waLink} onEdit={() => setDone(false)} />
              ) : (
                <motion.div key="form">
                  {/* progress */}
                  <div className="mb-8 flex items-center gap-2">
                    {steps.map((s, i) => (
                      <div key={s} className="flex flex-1 items-center gap-2">
                        <div className="flex items-center gap-2">
                          <span
                            className={`flex h-7 w-7 items-center justify-center rounded-full text-sm transition-colors duration-300 ${
                              i <= step ? 'bg-accent text-bright' : 'bg-alt text-fg-soft'
                            }`}
                          >
                            {i < step ? (
                              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-label="Done"><path d="M5 12l5 5L19 7" /></svg>
                            ) : (
                              i + 1
                            )}
                          </span>
                          <span className={`hidden text-xs sm:block ${i <= step ? 'text-fg' : 'text-fg-soft'}`}>
                            {s}
                          </span>
                        </div>
                        {i < steps.length - 1 && (
                          <span className="h-px flex-1 bg-line-strong">
                            <span className={`block h-full origin-left bg-accent transition-transform duration-500 ease-out-strong ${i < step ? 'scale-x-100' : 'scale-x-0'}`} />
                          </span>
                        )}
                      </div>
                    ))}
                  </div>

                  <AnimatePresence mode="wait">
                    <motion.div
                      key={step}
                      initial={{ opacity: 0, x: 30 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -30 }}
                      transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                    >
                      {step === 0 && (
                        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                          {services.map((s) => (
                            <button
                              key={s.id}
                              onClick={() => set('service', s.id)}
                              aria-pressed={data.service === s.id}
                              className={`rounded-xl border p-4 text-left transition-[transform,border-color,background-color] duration-200 active:scale-[0.985] ${
                                data.service === s.id
                                  ? 'border-accent bg-accent/10 ring-1 ring-accent'
                                  : 'border-line-strong hover:border-fg-soft'
                              }`}
                            >
                              <div className="text-[1.08rem] font-medium text-fg">{s.title}</div>
                              <div className="mt-1 text-[0.95rem] text-fg-soft">{s.desc}</div>
                            </button>
                          ))}
                        </div>
                      )}

                      {step === 1 && (
                        <div>
                          <p className="mb-3 text-base text-fg">Choose a day</p>
                          <div className="flex flex-wrap gap-2">
                            {days.map((d) => (
                              <button
                                key={d.key}
                                onClick={() => set('date', d.key)}
                                aria-pressed={data.date === d.key}
                                className={`flex w-[4.4rem] flex-col items-center rounded-xl border py-3 transition ${
                                  data.date === d.key
                                    ? 'border-accent bg-accent/10 ring-1 ring-accent'
                                    : 'border-line-strong hover:border-fg-soft'
                                }`}
                              >
                                <span className="text-sm text-fg-soft">{d.day}</span>
                                <span className="font-display text-xl text-fg">{d.date}</span>
                                <span className="text-sm text-fg-soft">{d.month}</span>
                              </button>
                            ))}
                          </div>
                          <p className="mb-3 mt-6 text-base text-fg">Choose a time</p>
                          <div className="flex flex-wrap gap-2">
                            {times.map((t) => (
                              <button
                                key={t}
                                onClick={() => set('time', t)}
                                aria-pressed={data.time === t}
                                className={`rounded-xl border min-h-[48px] px-5 text-base transition ${
                                  data.time === t
                                    ? 'border-accent bg-accent/10 text-fg ring-1 ring-accent'
                                    : 'border-line-strong text-fg hover:border-fg-soft'
                                }`}
                              >
                                {t}
                              </button>
                            ))}
                          </div>
                        </div>
                      )}

                      {step === 2 && (
                        <div className="space-y-4">
                          <TextInput
                            label="Full name"
                            value={data.name}
                            onChange={(v) => set('name', v)}
                            placeholder="Your name"
                            isRequired
                            width="100%"
                            size="lg"
                          />
                          <TextInput
                            label="Phone number"
                            type="tel"
                            value={data.phone}
                            onChange={(v) => set('phone', v)}
                            placeholder="+91 …"
                            isRequired
                            width="100%"
                            size="lg"
                          />
                          <TextArea
                            label="Anything we should know?"
                            value={data.notes}
                            onChange={(v) => set('notes', v)}
                            rows={3}
                            placeholder="Symptoms, referrals, questions…"
                            isOptional
                            width="100%"
                            size="lg"
                          />
                        </div>
                      )}

                      {step === 3 && (
                        <div className="space-y-3">
                          <Summary label="Service" value={selectedService?.title ?? '—'} />
                          <Summary
                            label="When"
                            value={
                              data.date
                                ? `${longDate(data.date)}, ${data.time}`
                                : '—'
                            }
                          />
                          <Summary label="Name" value={data.name || '—'} />
                          <Summary label="Phone" value={data.phone || '—'} />
                          {data.notes && <Summary label="Notes" value={data.notes} />}
                          <p className="pt-2 text-base text-fg-soft">
                            This opens WhatsApp with your details filled in. Press send there to reach us.
                          </p>
                        </div>
                      )}
                    </motion.div>
                  </AnimatePresence>

                  {/* nav */}
                  <div className="mt-8 flex items-center justify-between">
                    <span className={step === 0 ? 'pointer-events-none opacity-0' : ''}>
                      <BrandButton
                        variant="ghost"
                        onClick={() => setStep((s) => Math.max(0, s - 1))}
                      >
                        Back
                      </BrandButton>
                    </span>
                    {step < 3 ? (
                      <BrandButton
                        onClick={() => canNext && setStep((s) => s + 1)}
                        isDisabled={!canNext}
                      >
                        Continue
                      </BrandButton>
                    ) : (
                      <BrandButton href={waLink} target="_blank" onClick={() => setDone(true)}>
                        Send on WhatsApp
                      </BrandButton>
                    )}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}

function Summary({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-start justify-between gap-4 rounded-xl border border-line bg-page px-5 py-3.5">
      <span className="text-base text-fg-soft">{label}</span>
      <span className="min-w-0 break-words text-right text-base text-fg">{value}</span>
    </div>
  );
}

function Success({ waLink, onEdit }: { waLink: string; onEdit: () => void }) {
  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="py-6 text-center">
      <svg viewBox="0 0 80 80" className="mx-auto mb-6 h-20 w-20 text-accent" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
        <motion.circle cx="40" cy="40" r="36" strokeWidth="2" initial={{ pathLength: 0 } as never} animate={{ pathLength: 1 } as never} transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }} />
        <motion.path d="M20 42 L62 22 L52 60 L38 48 Z M38 48 L62 22" strokeWidth="2.4" initial={{ pathLength: 0 } as never} animate={{ pathLength: 1 } as never} transition={{ duration: 0.8, delay: 0.35, ease: [0.16, 1, 0.3, 1] }} />
      </svg>
      <h3 className="font-display text-3xl text-fg">One last step: press send</h3>
      <p className="mx-auto mt-3 max-w-md text-pretty text-lg leading-relaxed text-fg-soft">
        Your request is waiting in WhatsApp. It reaches us only once you send it, and your time is
        fixed when we reply.
      </p>
      <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
        <BrandButton href={waLink} target="_blank">Open WhatsApp again</BrandButton>
        <BrandButton variant="secondary" href={clinic.phoneHref}>{`Call ${clinic.phone}`}</BrandButton>
        <BrandButton variant="ghost" onClick={onEdit}>Change details</BrandButton>
      </div>
    </motion.div>
  );
}
