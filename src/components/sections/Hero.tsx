import { useEffect, useRef, useState } from 'react';
import {
  motion,
  AnimatePresence,
  useScroll,
  useTransform,
  useMotionValue,
  useSpring,
} from 'framer-motion';
import { ArrowRight, Github, Linkedin, FileText, MapPin, Sparkles } from 'lucide-react';
import { profile } from '../../data/profile';
import { scrollToId } from '../../lib/utils';
import { useHasPointer } from '../../hooks/useHooks';
import ParticleField from '../effects/ParticleField';
import Magnetic from '../ui/Magnetic';

/** Rotating role titles with a typewriter feel. */
function RoleRotator() {
  const [index, setIndex] = useState(0);
  useEffect(() => {
    const t = setInterval(
      () => setIndex((i) => (i + 1) % profile.roles.length),
      2600
    );
    return () => clearInterval(t);
  }, []);

  return (
    <span className="relative inline-flex h-[1.3em] overflow-hidden align-bottom">
      <AnimatePresence mode="wait">
        <motion.span
          key={index}
          initial={{ y: '100%', opacity: 0 }}
          animate={{ y: '0%', opacity: 1 }}
          exit={{ y: '-100%', opacity: 0 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="text-gradient-accent font-semibold"
        >
          {profile.roles[index]}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}

/** Character-by-character animated name reveal. */
function NameReveal({ text }: { text: string }) {
  return (
    <span className="inline-flex flex-wrap">
      {text.split('').map((char, i) => (
        <motion.span
          key={i}
          initial={{ y: '110%', opacity: 0 }}
          animate={{ y: '0%', opacity: 1 }}
          transition={{
            duration: 0.7,
            delay: 0.5 + i * 0.04,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="inline-block"
          style={{ whiteSpace: char === ' ' ? 'pre' : 'normal' }}
        >
          {char}
        </motion.span>
      ))}
    </span>
  );
}

export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const hasPointer = useHasPointer();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });
  const yContent = useTransform(scrollYProgress, [0, 1], [0, 120]);
  const opacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

  // 3D tilt on the portrait card
  const tiltX = useMotionValue(0);
  const tiltY = useMotionValue(0);
  const sx = useSpring(tiltX, { stiffness: 150, damping: 18 });
  const sy = useSpring(tiltY, { stiffness: 150, damping: 18 });

  const onPortraitMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!hasPointer) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    tiltY.set(px * 16);
    tiltX.set(-py * 16);
  };
  const resetPortrait = () => {
    tiltX.set(0);
    tiltY.set(0);
  };

  return (
    <section
      id="home"
      ref={sectionRef}
      className="relative flex min-h-screen items-center overflow-hidden pt-28 pb-16"
    >
      {/* Particle constellation layer */}
      <ParticleField className="opacity-70" />

      {/* Animated gradient orb behind portrait */}
      <div className="pointer-events-none absolute right-[8%] top-1/3 h-[28rem] w-[28rem] rounded-full bg-gradient-to-br from-accent/30 to-cyber/20 blur-[120px]" />

      <motion.div
        className="container-wide relative z-10"
        style={{ y: yContent, opacity }}
      >
        <div className="grid items-center gap-12 lg:grid-cols-[1.15fr_0.85fr]">
          {/* Left: copy */}
          <div className="order-2 lg:order-1">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-4 py-1.5 text-xs text-white/60 backdrop-blur-md"
            >
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
              </span>
              Available for new opportunities
            </motion.div>

            <h1 className="text-5xl font-bold leading-[1.05] tracking-tight sm:text-6xl lg:text-7xl">
              <span className="block text-white/50 text-2xl font-medium sm:text-3xl">
                <motion.span
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4 }}
                >
                  Hello, I’m
                </motion.span>
              </span>
              <span className="mt-1 block text-gradient">
                <NameReveal text={profile.name} />
              </span>
            </h1>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1 }}
              className="mt-4 text-2xl font-medium text-white/80 sm:text-3xl"
            >
              <RoleRotator />
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.15, duration: 0.6 }}
              className="mt-6 max-w-xl text-base leading-relaxed text-white/55"
            >
              {profile.bio}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.3, duration: 0.6 }}
              className="mt-8 flex flex-wrap items-center gap-3"
            >
              <Magnetic>
                <a
                  href={profile.resumeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary group"
                >
                  <FileText className="h-4 w-4" />
                  Download Resume
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </a>
              </Magnetic>
              <Magnetic>
                <button
                  onClick={() => scrollToId('projects')}
                  className="btn-ghost group"
                >
                  View Projects
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </button>
              </Magnetic>
              <Magnetic>
                <a
                  href={profile.socials.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex h-12 w-12 items-center justify-center rounded-full border border-white/15 bg-white/[0.03] text-white/80 transition-colors hover:border-white/30 hover:text-white"
                  aria-label="GitHub"
                >
                  <Github className="h-5 w-5" />
                </a>
              </Magnetic>
              <Magnetic>
                <a
                  href={profile.socials.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex h-12 w-12 items-center justify-center rounded-full border border-white/15 bg-white/[0.03] text-white/80 transition-colors hover:border-[#0a66c2]/60 hover:text-[#0a66c2]"
                  aria-label="LinkedIn"
                >
                  <Linkedin className="h-5 w-5" />
                </a>
              </Magnetic>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.5 }}
              className="mt-8 flex items-center gap-2 text-sm text-white/40"
            >
              <MapPin className="h-4 w-4" />
              {profile.location}
            </motion.div>
          </div>

          {/* Right: portrait */}
          <motion.div
            className="order-1 flex justify-center lg:order-2 lg:justify-end"
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.9, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
          >
            <div
              className="perspective relative"
              onMouseMove={onPortraitMove}
              onMouseLeave={resetPortrait}
            >
              <motion.div
                className="preserve-3d relative h-[22rem] w-[18rem] sm:h-[26rem] sm:w-[21rem] lg:h-[30rem] lg:w-[24rem]"
                style={{ rotateX: sx, rotateY: sy }}
              >
                {/* Rotating ring */}
                <div className="absolute inset-0 -m-6 rounded-[2.5rem] border border-white/10 [transform:translateZ(-40px)]">
                  <div className="absolute inset-0 animate-spin-slow rounded-[2.5rem] border-t-2 border-accent/40" />
                </div>

                {/* Card */}
                <div className="relative h-full w-full overflow-hidden rounded-[2rem] border border-white/10 bg-gradient-to-b from-white/[0.08] to-white/[0.02] backdrop-blur-xl">
                  <div className="absolute inset-x-0 bottom-0 h-2/3 bg-gradient-to-t from-accent/20 to-transparent" />
                  <img
                    src={profile.avatarHero}
                    alt={profile.name}
                    className="absolute inset-0 h-full w-full object-cover object-top"
                    loading="eager"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-ink-950/70 via-transparent to-transparent" />
                </div>

                {/* Floating badge */}
                <motion.div
                  className="absolute -left-6 top-8 [transform:translateZ(60px)]"
                  animate={{ y: [0, -10, 0] }}
                  transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
                >
                  <div className="flex items-center gap-2 rounded-2xl border border-white/10 bg-ink-850/80 px-3 py-2 shadow-xl backdrop-blur-xl">
                    <Sparkles className="h-4 w-4 text-cyber" />
                    <div className="text-left">
                      <p className="text-xs font-semibold text-white">Software</p>
                      <p className="text-[10px] text-white/50">Engineer</p>
                    </div>
                  </div>
                </motion.div>

                <motion.div
                  className="absolute -right-4 bottom-10 [transform:translateZ(80px)]"
                  animate={{ y: [0, 12, 0] }}
                  transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
                >
                  <div className="rounded-2xl border border-white/10 bg-ink-850/80 px-4 py-3 text-center shadow-xl backdrop-blur-xl">
                    <p className="text-gradient-accent text-2xl font-bold">2+</p>
                    <p className="text-[10px] text-white/50">Years Exp.</p>
                  </div>
                </motion.div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.button
        onClick={() => scrollToId('about')}
        className="absolute bottom-8 left-1/2 z-10 -translate-x-1/2"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.8 }}
        aria-label="Scroll down"
      >
        <div className="flex flex-col items-center gap-2">
          <span className="text-[10px] uppercase tracking-[0.3em] text-white/40">
            Scroll
          </span>
          <div className="flex h-9 w-5 justify-center rounded-full border border-white/20 p-1">
            <motion.span
              className="h-1.5 w-1 rounded-full bg-white/60"
              animate={{ y: [0, 12, 0] }}
              transition={{ duration: 1.5, repeat: Infinity }}
            />
          </div>
        </div>
      </motion.button>
    </section>
  );
}
