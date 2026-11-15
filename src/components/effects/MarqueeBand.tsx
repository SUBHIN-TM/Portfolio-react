const WORDS = [
  'React',
  'TypeScript',
  'Next.js',
  'Redux Toolkit',
  'TanStack Query',
  'Tailwind',
  'Node.js',
  'Socket.IO',
  'REST APIs',
  'MySQL',
  'PostgreSQL',
  'MongoDB',
];

/**
 * A continuously scrolling tech marquee band.
 * Pure CSS transform animation (GPU-composited, zero JS per frame);
 * the global prefers-reduced-motion rule in index.css stops it.
 */
export default function MarqueeBand() {
  const items = [...WORDS, ...WORDS];

  return (
    <div className="relative overflow-hidden border-y border-white/5 py-6">
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-24 bg-gradient-to-r from-ink-950 to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-24 bg-gradient-to-l from-ink-950 to-transparent" />
      <div className="flex w-max animate-marquee items-center gap-10 will-change-transform hover:[animation-play-state:paused]">
        {items.map((word, i) => (
          <div key={i} className="flex items-center gap-10" aria-hidden={i >= WORDS.length}>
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
