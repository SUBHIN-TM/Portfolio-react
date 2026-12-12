/** Tiny classnames joiner (no external dep). */
export function cn(...classes: (string | false | null | undefined)[]): string {
  return classes.filter(Boolean).join(' ');
}

/** Smooth-scroll to a section id, accounting for the floating navbar. */
export function scrollToId(id: string): void {
  const go = (el: HTMLElement) => {
    const top = el.getBoundingClientRect().top + window.scrollY - 80;
    window.scrollTo({ top, behavior: 'smooth' });
  };

  const el = document.getElementById(id);
  if (el) return go(el);

  // Sections below the hero are lazy-loaded. If one isn't mounted yet,
  // wait for it (up to 3s) instead of silently ignoring the click.
  const observer = new MutationObserver(() => {
    const found = document.getElementById(id);
    if (found) {
      observer.disconnect();
      clearTimeout(timer);
      // Let the rest of the lazy content mount so the offset is final.
      requestAnimationFrame(() => go(found));
    }
  });
  const timer = window.setTimeout(() => observer.disconnect(), 3000);
  observer.observe(document.body, { childList: true, subtree: true });
}

/** Clamp a number between min and max. */
export function clamp(value: number, min: number, max: number): number {
  return Math.min(Math.max(value, min), max);
}
