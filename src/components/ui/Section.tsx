'use client';

import { ReactNode } from 'react';
import { FocusIn } from './Reveal';

export function SectionHeading({
  title,
  subtitle,
  align = 'left',
  focus = false,
  className = '',
}: {
  title: ReactNode;
  subtitle?: ReactNode;
  align?: 'center' | 'left';
  /** Out-of-focus entrance. Only for sections that are about seeing. */
  focus?: boolean;
  className?: string;
}) {
  const centred = align === 'center';
  return (
    <div className={`${centred ? 'mx-auto max-w-3xl text-center' : 'max-w-2xl'} ${className}`}>
      <h2 className="text-balance font-display text-[2.2rem] font-normal leading-[1.08] tracking-tight text-fg md:text-5xl lg:text-[3.4rem]">
        {focus ? <FocusIn>{title}</FocusIn> : title}
      </h2>
      {subtitle && (
        <p className={`mt-5 text-pretty text-lg leading-relaxed text-fg-soft ${centred ? 'mx-auto max-w-xl' : 'max-w-xl'}`}>
          {subtitle}
        </p>
      )}
    </div>
  );
}
