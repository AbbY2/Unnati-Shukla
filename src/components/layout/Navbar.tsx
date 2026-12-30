'use client';

import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { clinic } from '@/lib/content';
import BrandButton from '@/components/ui/BrandButton';
import ThemeToggle from '@/components/ui/ThemeToggle';
import { scrollToId } from '@/lib/scroll';

const links = [
  { label: 'Specialist', href: '#specialist' },
  { label: 'Conditions', href: '#conditions' },
  { label: 'Vision simulator', href: '#simulator' },
  { label: 'Technology', href: '#technology' },
  { label: 'Location', href: '#location' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [current, setCurrent] = useState('');

  // Underline the section being read
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => {
        const href = `#${e.target.id}`;
        if (e.isIntersecting) setCurrent(href);
        else setCurrent((c) => (c === href ? '' : c));
      }),
      { rootMargin: '-45% 0px -50% 0px' }
    );
    links.forEach((l) => {
      const el = document.querySelector(l.href);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const go = (href: string) => {
    setOpen(false);
    scrollToId(href);
  };

  // Atlas: ink text throughout; the bar condenses into a paper plate on scroll.
  const textMuted = 'text-fg-soft hover:text-fg';
  const brandText = 'text-fg';
  const barLine = 'bg-fg';
  const iconBorder = 'border-fg/20 text-fg';

  return (
    <header
      className="fixed inset-x-0 top-0 z-[100]"
    >
      <div className={`transition-[padding] duration-300 ease-out-strong ${scrolled ? 'px-3 py-3' : 'py-5'}`}>
        <div
          className={`container-p flex items-center justify-between rounded-full transition-[max-width,padding,background-color,border-color,box-shadow] duration-300 ease-out-strong ${
            scrolled ? '!rounded-full border border-line-strong bg-bright mx-auto max-w-[1180px] !px-4 py-2 sm:!px-6' : ''
          }`}
        >
          <button onClick={() => go('#top')} className="flex items-center min-w-0 gap-2.5" aria-label="Home">
            <span className="relative flex h-9 w-9 items-center justify-center" aria-hidden>
              <svg viewBox="0 0 36 36" className="h-full w-full text-fg" fill="none">
                <circle cx="18" cy="18" r="15" stroke="currentColor" strokeWidth="1.4" />
                <circle cx="18" cy="18" r="8.5" stroke="currentColor" strokeWidth="1.4" opacity="0.5" />
                <circle cx="18" cy="18" r="3" className="text-accent" fill="currentColor" />
              </svg>
            </span>
            <span className={`truncate font-display text-[1.08rem] max-[350px]:text-[0.94rem] font-medium tracking-tight transition-colors ${brandText}`}>
              {clinic.shortName}<span className="max-[350px]:hidden"> Clinic</span>
            </span>
          </button>

          <nav className="hidden items-center gap-1 lg:flex">
            {links.map((l) => (
              <button
                key={l.href}
                onClick={() => go(l.href)}
                className={`relative min-h-[44px] whitespace-nowrap px-3 text-[0.95rem] transition-colors ${current === l.href ? 'text-accent' : textMuted}`}
                aria-current={current === l.href ? 'true' : undefined}
              >
                {l.label}
                {current === l.href && (
                  <motion.span layoutId="nav-mark" transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }} className="absolute inset-x-3 bottom-1.5 h-[2px] rounded-full bg-accent" />
                )}
              </button>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <ThemeToggle />
            <span className="hidden sm:inline-flex">
              <BrandButton onClick={() => go('#book')}>Book Appointment</BrandButton>
            </span>
            <button
              onClick={() => setOpen((o) => !o)}
              className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-full border transition-colors lg:hidden ${iconBorder}`}
              aria-label={open ? 'Close menu' : 'Open menu'}
              aria-expanded={open}
            >
              <span className="relative block h-3 w-4">
                <span className={`absolute left-0 top-0 h-0.5 w-full transition-transform ${barLine} ${open ? 'translate-y-[5px] rotate-45' : ''}`} />
                <span className={`absolute bottom-0 left-0 h-0.5 w-full transition-transform ${barLine} ${open ? '-translate-y-[5px] -rotate-45' : ''}`} />
              </span>
            </button>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            key="scrim"
            aria-hidden
            onClick={() => setOpen(false)}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 -z-10 bg-page/90 lg:hidden"
          />
        )}
        {open && (
          <motion.div
            key="menu"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="container-p lg:hidden"
          >
            <div className="plate-raised mt-2 p-3">
              {links.map((l) => (
                <button
                  key={l.href}
                  onClick={() => go(l.href)}
                  className="block min-h-[52px] w-full rounded-xl px-4 text-left text-lg text-fg hover:bg-fg/5"
                >
                  {l.label}
                </button>
              ))}
              <div className="mt-2">
                <BrandButton onClick={() => go('#book')} width="100%">
                  Book Appointment
                </BrandButton>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
