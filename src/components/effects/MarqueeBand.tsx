import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { usePrefersReducedMotion } from '../../hooks/useHooks';

const WORDS = [
  'React',
  'TypeScript',
  'Node.js',
  'Next.js',
  'MongoDB',
  'MySQL',
  'Express',
  'Socket.IO',
  'Redux',
  'Tailwind',
  'REST APIs',
  'JWT',
];

/** A continuously scrolling, GSAP-driven tech marquee band. */
export default function MarqueeBand() {
  const trackRef = useRef<HTMLDivElement>(null);
  const reduced = usePrefersReducedMotion();

  useEffect(() => {
    if (reduced || !trackRef.current) return;
    const ctx = gsap.context(() => {
      gsap.to(trackRef.current, {
        xPercent: -50,
        ease: 'none',
        duration: 24,
        repeat: -1,
      });
    });
    return () => ctx.revert();
  }, [reduced]);

  const items = [...WORDS, ...WORDS];

  return (
    <div className="relative overflow-hidden border-y border-white/5 py-6">
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-24 bg-gradient-to-r from-ink-950 to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-24 bg-gradient-to-l from-ink-950 to-transparent" />
      <div ref={trackRef} className="flex w-max items-center gap-10">
        {items.map((word, i) => (
          <div key={i} className="flex items-center gap-10">
            <span className="text-2xl font-semibold text-white/30 transition-colors hover:text-white/70 sm:text-3xl">
              {word}
            </span>
            <span className="h-1.5 w-1.5 rounded-full bg-accent/50" />
          </div>
        ))}
      </div>
    </div>
  );
}
