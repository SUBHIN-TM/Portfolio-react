import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Palette, Check } from 'lucide-react';

/**
 * Live color-theme switcher (top-right). Each theme maps to a `data-theme`
 * value whose CSS variables are defined in `index.css`. The choice is
 * persisted to localStorage and applied to <html>, so the entire site
 * (buttons, gradients, glows, ambient blobs, scrollbar) recolors instantly.
 *
 * "Default" is the original purple/cyan palette.
 */

export const THEME_STORAGE_KEY = 'portfolio-theme';

export interface ThemeOption {
  key: string;
  label: string;
  /** swatch preview: [primary, secondary] */
  swatch: [string, string];
}

export const themes: ThemeOption[] = [
  { key: 'default', label: 'Default', swatch: ['#7c5cff', '#22d3ee'] },
  { key: 'sunset', label: 'Warm Sunset', swatch: ['#ff7a18', '#ff3d68'] },
  { key: 'emerald', label: 'Emerald & Gold', swatch: ['#10b981', '#f5c451'] },
  { key: 'magenta', label: 'Sunset Magenta', swatch: ['#f43f8e', '#ff8a3d'] },
  { key: 'terracotta', label: 'Terracotta Sand', swatch: ['#e2683c', '#8faa6b'] },
  { key: 'acidlime', label: 'Acid Lime', swatch: ['#a3e635', '#f472b6'] },
];

export function applyTheme(key: string) {
  document.documentElement.setAttribute('data-theme', key);
  try {
    localStorage.setItem(THEME_STORAGE_KEY, key);
  } catch {
    /* ignore storage errors (private mode, etc.) */
  }
}

export default function ThemeSwitcher() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState('default');
  const ref = useRef<HTMLDivElement>(null);

  // Sync with whatever the no-flash inline script (or storage) already set.
  useEffect(() => {
    const stored =
      document.documentElement.getAttribute('data-theme') ||
      localStorage.getItem(THEME_STORAGE_KEY) ||
      'default';
    setActive(stored);
    document.documentElement.setAttribute('data-theme', stored);
  }, []);

  // Close on outside click / Escape.
  useEffect(() => {
    if (!open) return;
    const onClick = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('mousedown', onClick);
    window.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener('mousedown', onClick);
      window.removeEventListener('keydown', onKey);
    };
  }, [open]);

  const pick = (key: string) => {
    setActive(key);
    applyTheme(key);
    setOpen(false);
  };

  return (
    <div ref={ref} className="fixed bottom-4 right-4 z-[70]">
      <button
        onClick={() => setOpen((o) => !o)}
        aria-label="Change color theme"
        aria-expanded={open}
        className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-ink-900/70 text-white/70 backdrop-blur-xl transition-colors hover:text-white"
      >
        <Palette className="h-[18px] w-[18px]" />
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 8, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.96 }}
            transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
            className="absolute bottom-12 right-0 w-60 rounded-2xl border border-white/10 bg-ink-850/95 p-2 shadow-[0_20px_60px_-20px_rgba(0,0,0,0.8)] backdrop-blur-2xl"
          >
            <p className="px-3 pb-1.5 pt-1 text-[10px] font-medium uppercase tracking-[0.25em] text-white/40">
              Color Theme
            </p>
            {themes.map((t) => (
              <button
                key={t.key}
                onClick={() => pick(t.key)}
                className={`flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left text-sm transition-colors ${
                  active === t.key
                    ? 'bg-white/10 text-white'
                    : 'text-white/70 hover:bg-white/5'
                }`}
              >
                <span
                  className="flex h-5 w-5 shrink-0 overflow-hidden rounded-full ring-1 ring-white/15"
                  aria-hidden
                >
                  <span className="h-full w-1/2" style={{ background: t.swatch[0] }} />
                  <span className="h-full w-1/2" style={{ background: t.swatch[1] }} />
                </span>
                <span className="flex-1">{t.label}</span>
                {active === t.key && <Check className="h-4 w-4 text-white/80" />}
              </button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
