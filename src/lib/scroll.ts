type LenisLike = { scrollTo: (t: Element | number, o?: object) => void };

/** Smooth-scroll to a section, through Lenis when it is running. */
export function scrollToId(href: string) {
  const el = document.querySelector(href);
  if (!el) return;
  const lenis = (window as unknown as { __lenis?: LenisLike }).__lenis;
  // Dark, full-bleed sections meet the top edge; the rest clear the fixed bar.
  const offset = href === '#journey' || href === '#top' ? 0 : -72;
  if (lenis) lenis.scrollTo(el, { offset, duration: 1.3 });
  else el.scrollIntoView();
}
