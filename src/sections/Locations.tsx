'use client';

import { clinic, socials } from '@/lib/content';
import { SectionHeading } from '@/components/ui/Section';
import { Reveal } from '@/components/ui/Reveal';
import BrandButton from '@/components/ui/BrandButton';
import { scrollToId } from '@/lib/scroll';

export default function Locations() {
  return (
    <section id="location" className="relative bg-alt py-20 md:py-28 lg:py-36">
      <div className="container-p">
        <SectionHeading
          title={
            <>
              Find us in Ahmedabad.
            </>
          }
        />

        <div className="mt-14 grid gap-6 lg:grid-cols-[1fr_1.3fr]">
          {/* Info card */}
          <Reveal>
            <div className="plate flex h-full flex-col justify-between p-6 sm:p-8">
              <div>
                <h3 className="font-display text-2xl font-medium text-fg">{clinic.name}</h3>
                <div className="mt-6 space-y-5 text-lg">
                  <Row icon="pin" label="Address" value={clinic.addressLine} />
                  <Row icon="clock" label="Hours" value={clinic.hours} />
                  <Row icon="phone" label="Phone" value={clinic.phone} href={clinic.phoneHref} />
                  {clinic.email && <Row icon="mail" label="Email" value={clinic.email} href={`mailto:${clinic.email}`} />}
                </div>
              </div>
              <div className="mt-8 flex flex-wrap gap-3">
                <BrandButton href={socials.maps} target="_blank">
                  Get Directions
                </BrandButton>
                <BrandButton variant="secondary" onClick={() => scrollToId('#book')}>
                  Book Appointment
                </BrandButton>
              </div>
            </div>
          </Reveal>

          {/* Map */}
          <Reveal delay={0.1}>
            <div className="relative h-[360px] min-h-[300px] overflow-hidden rounded-[14px] border border-line sm:h-[440px] lg:h-full">
              {/* Google's own marker shows the clinic — no decorative overlay pin
                  (it previously sat at the map centre, over the wrong building). */}
              <iframe
                title="Unnati Retina Clinic location"
                src={clinic.mapEmbed}
                className="absolute inset-0 h-full w-full border-0 [filter:grayscale(0.2)_contrast(1.05)] dark:[filter:invert(0.92)_hue-rotate(180deg)]"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

const paths: Record<string, string> = {
  pin: 'M12 21s-7-4.35-7-10a7 7 0 1114 0c0 5.65-7 10-7 10zM12 11a2 2 0 100-4 2 2 0 000 4z',
  clock: 'M12 6v6l4 2M12 22a10 10 0 100-20 10 10 0 000 20z',
  phone: 'M4 4h4l2 5-3 2a12 12 0 006 6l2-3 5 2v4a2 2 0 01-2 2A16 16 0 013 6a2 2 0 011-2z',
  mail: 'M4 6h16v12H4zM4 7l8 6 8-6',
};

function Row({ icon, label, value, href }: { icon: string; label: string; value: string; href?: string }) {
  return (
    <div className="flex items-start gap-4">
      <span className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-accent/25 text-accent">
        <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
          <path d={paths[icon]} />
        </svg>
      </span>
      <div>
        <div className="text-[0.95rem] text-fg-soft">{label}</div>
        {href ? (
          <a href={href} className="inline-flex min-h-[44px] items-center font-medium text-accent underline decoration-accent/40 underline-offset-4 transition-colors hover:decoration-accent">{value}</a>
        ) : (
          <div className="mt-0.5 text-fg">{value}</div>
        )}
      </div>
    </div>
  );
}
