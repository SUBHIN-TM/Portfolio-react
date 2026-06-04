import { motion } from 'framer-motion';
import { ArrowUp, Github, Linkedin, Twitter, Mail } from 'lucide-react';
import { profile, navLinks } from '../../data/profile';
import { scrollToId } from '../../lib/utils';

const socials = [
  { icon: Github, href: profile.socials.github, label: 'GitHub' },
  { icon: Linkedin, href: profile.socials.linkedin, label: 'LinkedIn' },
  { icon: Twitter, href: profile.socials.twitter, label: 'Twitter' },
  { icon: Mail, href: profile.socials.email, label: 'Email' },
];

export default function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-white/5 py-14">
      {/* Giant wordmark */}
      <div className="pointer-events-none absolute inset-x-0 bottom-[-2rem] flex justify-center">
        <span className="select-none bg-gradient-to-b from-white/[0.05] to-transparent bg-clip-text text-[18vw] font-bold leading-none text-transparent">
          SUBHIN
        </span>
      </div>

      <div className="container-wide relative z-10">
        <div className="flex flex-col items-center gap-8 text-center">
          <button
            onClick={() => scrollToId('home')}
            className="flex items-center gap-2.5"
          >
            <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-gradient-to-br from-accent/30 to-cyber/20 font-mono text-base font-bold text-white">
              S
            </span>
            <span className="text-lg font-bold uppercase tracking-[0.15em] text-white">
              SUBHIN<span className="text-accent-soft">.</span>TM
            </span>
          </button>

          <nav className="flex flex-wrap justify-center gap-x-6 gap-y-2">
            {navLinks.map((link) => (
              <button
                key={link.id}
                onClick={() => scrollToId(link.id)}
                className="text-sm text-white/50 transition-colors hover:text-white"
              >
                {link.label}
              </button>
            ))}
          </nav>

          <div className="flex gap-3">
            {socials.map((s) => {
              const Icon = s.icon;
              return (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-white/[0.03] text-white/60 transition-colors hover:border-accent/50 hover:text-white"
                  aria-label={s.label}
                >
                  <Icon className="h-5 w-5" />
                </a>
              );
            })}
          </div>

          <div className="flex w-full flex-col items-center gap-3 border-t border-white/5 pt-8 sm:flex-row sm:justify-between">
            <p className="text-xs text-white/40">
              © {new Date().getFullYear()} {profile.name}. Crafted with React,
              TypeScript & Framer Motion.
            </p>
            <p className="font-mono text-xs text-white/30">
              Press{' '}
              <kbd className="rounded border border-white/15 px-1.5 py-0.5">
                ⌘ K
              </kbd>{' '}
              to navigate
            </p>
          </div>
        </div>
      </div>

      {/* Back to top */}
      <motion.button
        onClick={() => scrollToId('home')}
        whileHover={{ y: -4 }}
        className="absolute bottom-6 right-6 z-20 flex h-12 w-12 items-center justify-center rounded-full border border-white/10 bg-ink-850/80 text-white backdrop-blur-xl transition-colors hover:border-accent/50"
        aria-label="Back to top"
      >
        <ArrowUp className="h-5 w-5" />
      </motion.button>
    </footer>
  );
}
