import { useEffect, useState } from 'react';
import { navLinks } from '../data/profile';

/** Detect whether the user prefers reduced motion. */
export function usePrefersReducedMotion(): boolean {
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReduced(mq.matches);
    const handler = () => setReduced(mq.matches);
    mq.addEventListener('change', handler);
    return () => mq.removeEventListener('change', handler);
  }, []);
  return reduced;
}

/** Generic media-query hook. */
export function useMediaQuery(query: string): boolean {
  const [matches, setMatches] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia(query);
    setMatches(mq.matches);
    const handler = () => setMatches(mq.matches);
    mq.addEventListener('change', handler);
    return () => mq.removeEventListener('change', handler);
  }, [query]);
  return matches;
}

/** Returns whether the device supports a fine pointer (mouse). */
export function useHasPointer(): boolean {
  return useMediaQuery('(hover: hover) and (pointer: fine)');
}

/** Track which section is currently in view for nav highlighting. */
export function useActiveSection(): string {
  const [active, setActive] = useState<string>('home');

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]) setActive(visible[0].target.id);
      },
      { rootMargin: '-45% 0px -45% 0px', threshold: [0, 0.25, 0.5, 1] }
    );

    // Sections below the hero are lazy-loaded, so they may not exist yet.
    // Observe whatever is present now, and pick up the rest as they mount.
    const observed = new Set<Element>();
    const observeAvailable = () => {
      for (const { id } of navLinks) {
        const el = document.getElementById(id);
        if (el && !observed.has(el)) {
          observed.add(el);
          observer.observe(el);
        }
      }
      if (observed.size === navLinks.length) mutations.disconnect();
    };

    const mutations = new MutationObserver(observeAvailable);
    mutations.observe(document.body, { childList: true, subtree: true });
    observeAvailable();

    return () => {
      mutations.disconnect();
      observer.disconnect();
    };
  }, []);

  return active;
}

/** Track scroll progress (0–1) of the whole page. */
export function useScrollProgress(): number {
  const [progress, setProgress] = useState(0);
  useEffect(() => {
    const onScroll = () => {
      const scrollTop = window.scrollY;
      const height = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(height > 0 ? scrollTop / height : 0);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
  return progress;
}
