import { useEffect, useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Search,
  Home,
  User,
  Briefcase,
  Cpu,
  FolderGit2,
  Mail,
  Github,
  Linkedin,
  FileText,
  Twitter,
  CornerDownLeft,
} from 'lucide-react';
import { profile, navLinks } from '../../data/profile';
import { scrollToId } from '../../lib/utils';

interface Command {
  id: string;
  label: string;
  hint: string;
  icon: typeof Home;
  action: () => void;
}

const sectionIcons: Record<string, typeof Home> = {
  home: Home,
  about: User,
  experience: Briefcase,
  skills: Cpu,
  projects: FolderGit2,
  services: Briefcase,
  contact: Mail,
};

export default function CommandPalette() {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);

  const commands = useMemo<Command[]>(() => {
    const nav: Command[] = navLinks.map((l) => ({
      id: `go-${l.id}`,
      label: `Go to ${l.label}`,
      hint: 'Navigation',
      icon: sectionIcons[l.id] ?? Home,
      action: () => scrollToId(l.id),
    }));
    const links: Command[] = [
      {
        id: 'resume',
        label: 'Download Resume',
        hint: 'Link',
        icon: FileText,
        action: () => window.open(profile.resumeUrl, '_blank'),
      },
      {
        id: 'github',
        label: 'Open GitHub',
        hint: 'Social',
        icon: Github,
        action: () => window.open(profile.socials.github, '_blank'),
      },
      {
        id: 'linkedin',
        label: 'Open LinkedIn',
        hint: 'Social',
        icon: Linkedin,
        action: () => window.open(profile.socials.linkedin, '_blank'),
      },
      {
        id: 'twitter',
        label: 'Open Twitter / X',
        hint: 'Social',
        icon: Twitter,
        action: () => window.open(profile.socials.twitter, '_blank'),
      },
      {
        id: 'email',
        label: 'Send an Email',
        hint: 'Contact',
        icon: Mail,
        action: () => window.open(profile.socials.email, '_blank'),
      },
    ];
    return [...nav, ...links];
  }, []);

  const filtered = useMemo(() => {
    if (!query.trim()) return commands;
    const q = query.toLowerCase();
    return commands.filter((c) => c.label.toLowerCase().includes(q));
  }, [commands, query]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setOpen((o) => !o);
      }
      if (e.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  useEffect(() => {
    setActiveIndex(0);
  }, [query, open]);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  const run = (cmd: Command) => {
    setOpen(false);
    setQuery('');
    setTimeout(() => cmd.action(), 120);
  };

  const onListKey = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setActiveIndex((i) => (i + 1) % filtered.length);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setActiveIndex((i) => (i - 1 + filtered.length) % filtered.length);
    } else if (e.key === 'Enter' && filtered[activeIndex]) {
      e.preventDefault();
      run(filtered[activeIndex]);
    }
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[10001] flex items-start justify-center px-4 pt-[14vh]"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <div
            className="absolute inset-0 bg-ink-950/70 backdrop-blur-sm"
            onClick={() => setOpen(false)}
          />
          <motion.div
            className="relative w-full max-w-xl overflow-hidden rounded-2xl border border-white/10 bg-ink-850/90 shadow-2xl backdrop-blur-2xl"
            initial={{ opacity: 0, y: -16, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -16, scale: 0.98 }}
            transition={{ duration: 0.2 }}
            onKeyDown={onListKey}
          >
            <div className="flex items-center gap-3 border-b border-white/10 px-4">
              <Search className="h-4 w-4 text-white/40" />
              <input
                autoFocus
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Type a command or search…"
                className="w-full bg-transparent py-4 text-sm text-white outline-none placeholder:text-white/30"
              />
              <kbd className="hidden rounded border border-white/15 px-1.5 py-0.5 font-mono text-[10px] text-white/40 sm:block">
                ESC
              </kbd>
            </div>

            <div className="max-h-[50vh] overflow-y-auto p-2">
              {filtered.length === 0 && (
                <p className="px-3 py-6 text-center text-sm text-white/40">
                  No results found.
                </p>
              )}
              {filtered.map((cmd, i) => {
                const Icon = cmd.icon;
                return (
                  <button
                    key={cmd.id}
                    onClick={() => run(cmd)}
                    onMouseEnter={() => setActiveIndex(i)}
                    className={`flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left text-sm transition-colors ${
                      i === activeIndex
                        ? 'bg-accent/15 text-white'
                        : 'text-white/70 hover:bg-white/5'
                    }`}
                  >
                    <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/10 bg-white/[0.03]">
                      <Icon className="h-4 w-4" />
                    </span>
                    <span className="flex-1">{cmd.label}</span>
                    <span className="text-[11px] uppercase tracking-wider text-white/30">
                      {cmd.hint}
                    </span>
                    {i === activeIndex && (
                      <CornerDownLeft className="h-3.5 w-3.5 text-accent-soft" />
                    )}
                  </button>
                );
              })}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
