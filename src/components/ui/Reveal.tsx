'use client';

import { motion } from 'framer-motion';
import { ReactNode } from 'react';

const EASE = [0.16, 1, 0.3, 1] as const;

/** Quiet supporting entrance for grouped content. */
export function Reveal({
  children,
  delay = 0,
  y = 18,
  className = '',
}: {
  children: ReactNode;
  delay?: number;
  y?: number;
  className?: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '0px 0px -8% 0px' }}
      transition={{ duration: 0.7, delay, ease: EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/**
 * The clinic's own entrance: words arrive out of focus and resolve, the way
 * sight does when a lens is set right. Used for headings only.
 */
export function FocusIn({
  children,
  delay = 0,
  className = '',
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
}) {
  const clear = { opacity: 1, filter: 'blur(0px)' };
  return (
    <motion.span
      initial={{ opacity: 0, filter: 'blur(14px)' }}
      whileInView={clear}
      viewport={{ once: true, margin: '0px 0px -10% 0px' }}
      transition={{ duration: 1.1, delay, ease: EASE }}
      className={`block ${className}`}
    >
      {children}
    </motion.span>
  );
}
