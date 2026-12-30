'use client';

import { testimonials } from '@/lib/content';
import { SectionHeading } from '@/components/ui/Section';

function Card({ t }: { t: (typeof testimonials)[number] }) {
  return (
    <figure className="plate mx-3 flex w-[85vw] max-w-[380px] shrink-0 flex-col p-7">
      <div className="flex items-start justify-between">
        <span aria-hidden className="font-display text-5xl leading-none text-accent/30">&ldquo;</span>
        <div className="mt-1 flex gap-1 text-accent">
          {Array.from({ length: 5 }).map((_, i) => (
            <svg key={i} width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 2l2.9 6.3L22 9.3l-5 4.9 1.2 7L12 17.8 5.8 21.2 7 14.2 2 9.3l7.1-1z" />
            </svg>
          ))}
        </div>
      </div>
      <blockquote className="-mt-2 flex-1 text-[0.95rem] leading-relaxed text-fg-soft">{t.text}</blockquote>
      <figcaption className="mt-6 flex items-center gap-3 border-t border-line pt-5">
        <span className="flex h-10 w-10 items-center justify-center rounded-full border border-accent/40 font-display text-sm font-medium text-accent">
          {t.name.charAt(0)}
        </span>
        <span>
          <span className="block text-sm font-medium text-fg">{t.name}</span>
          <span className="atlas-label block text-[0.6rem]">{t.location}</span>
        </span>
      </figcaption>
    </figure>
  );
}

export default function Testimonials() {
  const row = [...testimonials, ...testimonials];
  return (
    <section className="relative overflow-hidden bg-page py-16 sm:py-20 md:py-28 lg:py-36">
      <div className="container-p">
        <SectionHeading
          title={
            <>
              Stories of vision,
              <br />
              <span className="font-display italic text-accent">restored.</span>
            </>
          }
        />
      </div>

      <div className="relative mt-14 [mask-image:linear-gradient(90deg,transparent,black_8%,black_92%,transparent)]">
        <div className="flex w-max animate-[marquee_44s_linear_infinite] hover:[animation-play-state:paused]">
          {row.map((t, i) => (
            <Card key={i} t={t} />
          ))}
        </div>
      </div>

      <style jsx global>{`
        @keyframes marquee {
          from {
            transform: translateX(0);
          }
          to {
            transform: translateX(-50%);
          }
        }
      `}</style>
    </section>
  );
}
