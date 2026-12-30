'use client';

import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { clinic } from '@/lib/content';
import { scrollToId } from '@/lib/scroll';

const WhatsAppGlyph = (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M12 2a10 10 0 00-8.6 15l-1.3 4.7 4.8-1.3A10 10 0 1012 2zm5.3 14.2c-.2.6-1.3 1.2-1.8 1.2-.5.1-1 .1-1.7-.1-.4-.1-1-.3-1.6-.6-2.9-1.2-4.7-4.1-4.9-4.3-.1-.2-1.1-1.5-1.1-2.8 0-1.3.7-2 .9-2.2.2-.3.5-.3.7-.3h.5c.2 0 .4 0 .6.5l.8 2c.1.2.1.4 0 .5l-.4.6-.3.3c-.1.1-.3.3-.1.6.2.3.8 1.3 1.7 2.1 1.2 1 2.1 1.4 2.4 1.5.3.1.5.1.6-.1l.7-.9c.2-.3.4-.2.6-.1l1.9.9c.3.1.5.2.5.4.1.1.1.5-.1 1.2z" />
  </svg>
);
const CallGlyph = (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M4 4h4l2 5-3 2a12 12 0 006 6l2-3 5 2v4a2 2 0 01-2 2A16 16 0 013 6a2 2 0 011-2z" />
  </svg>
);

/** Phones get a fixed action bar from the first screen; larger screens get two
    round buttons once the hero is behind them. Both step aside for the booking form. */
export default function FloatingContact() {
  const [pastHero, setPastHero] = useState(false);
  const [atBooking, setAtBooking] = useState(false);

  useEffect(() => {
    const onScroll = () => setPastHero(window.scrollY > window.innerHeight * 0.8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    const book = document.querySelector('#book');
    const io = new IntersectionObserver(([e]) => setAtBooking(e.isIntersecting), { rootMargin: '-35% 0px -20% 0px' });
    if (book) io.observe(book);
    return () => {
      window.removeEventListener('scroll', onScroll);
      io.disconnect();
    };
  }, []);

  const cell = 'flex min-h-[52px] flex-1 items-center justify-center gap-1.5 whitespace-nowrap max-[350px]:gap-1 max-[350px]:text-[0.875rem] max-[350px]:[&_svg]:w-[18px] rounded-xl text-[0.95rem] font-medium transition-transform duration-150 active:scale-[0.97]';

  return (
    <>
      <nav
        aria-label="Contact the clinic"
        inert={atBooking}
        className={`fixed inset-x-0 bottom-0 z-[120] flex gap-2 border-t border-line-strong bg-bright px-3 pb-[calc(8px+env(safe-area-inset-bottom,0px))] pt-2 transition-transform duration-300 ease-out-strong md:hidden ${atBooking ? 'translate-y-full' : ''}`}
      >
        <a href={clinic.phoneHref} className={`${cell} border border-line-strong text-fg`}>
          {CallGlyph} Call
        </a>
        <a href={clinic.whatsapp} target="_blank" rel="noopener noreferrer" className={`${cell} flex-[1.45] bg-[#0f7a5f] text-white`}>
          {WhatsAppGlyph} WhatsApp
        </a>
        <button type="button" onClick={() => scrollToId('#book')} className={`${cell} bg-accent text-bright`}>
          Book
        </button>
      </nav>

      <AnimatePresence>
        {pastHero && !atBooking && (
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 16 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="fixed bottom-6 right-6 z-[120] hidden flex-col gap-3 md:flex"
          >
            <a href={clinic.whatsapp} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp the clinic" className="flex h-14 w-14 items-center justify-center rounded-full bg-[#0f7a5f] text-white shadow-atlas transition-transform duration-200 hover:scale-105 active:scale-95">
              {WhatsAppGlyph}
            </a>
            <a href={clinic.phoneHref} aria-label={`Call ${clinic.phone}`} className="flex h-14 w-14 items-center justify-center rounded-full border border-line-strong bg-bright text-accent transition-transform duration-200 hover:scale-105 active:scale-95">
              {CallGlyph}
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
