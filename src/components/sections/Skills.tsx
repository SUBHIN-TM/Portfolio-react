import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { skillCategories, allSkills } from '../../data/skills';
import SectionHeading from '../ui/SectionHeading';

export default function Skills() {
  const [active, setActive] = useState<string>('all');

  const tabs = [{ key: 'all', label: 'All', accent: '#7c5cff' }, ...skillCategories];
  const visible =
    active === 'all'
      ? allSkills
      : allSkills.filter(
          (s) =>
            s.category ===
            skillCategories.find((c) => c.key === active)?.label
        );

  return (
    <section id="skills" className="relative overflow-hidden py-28 sm:py-32">
      {/* Ambient ring */}
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-[40rem] w-[40rem] -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/[0.04]" />
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-[28rem] w-[28rem] -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/[0.04]" />

      <div className="container-wide relative z-10">
        <SectionHeading
          eyebrow="Tech Stack"
          title={
            <>
              The stack <span className="text-gradient-accent">I build with</span>
            </>
          }
          subtitle="Frontend, backend, data and infrastructure, filtered by area."
        />

        {/* Category tabs */}
        <div className="mt-12 flex flex-wrap justify-center gap-2">
          {tabs.map((tab) => (
            <button
              key={tab.key}
              onClick={() => setActive(tab.key)}
              className={`relative rounded-full px-5 py-2 text-sm font-medium transition-colors ${
                active === tab.key
                  ? 'text-white'
                  : 'text-white/50 hover:text-white/80'
              }`}
            >
              {active === tab.key && (
                <motion.span
                  layoutId="skill-tab"
                  className="absolute inset-0 rounded-full border border-white/15 bg-white/10"
                  transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                />
              )}
              <span className="relative">{tab.label}</span>
            </button>
          ))}
        </div>

        {/* Skill grid */}
        <motion.div
          layout
          className="mx-auto mt-14 grid max-w-5xl grid-cols-3 gap-4 sm:grid-cols-4 md:grid-cols-6"
        >
          <AnimatePresence mode="popLayout">
            {visible.map((skill, i) => (
              <motion.div
                key={skill.name}
                layout
                initial={{ opacity: 0, scale: 0.6 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.6 }}
                transition={{
                  duration: 0.4,
                  delay: (i % 12) * 0.03,
                  type: 'spring',
                  stiffness: 200,
                  damping: 20,
                }}
                whileHover={{ y: -8, scale: 1.06 }}
                className="group relative flex aspect-square flex-col items-center justify-center gap-2 rounded-2xl border border-white/10 bg-white/[0.03] p-3"
              >
                {/* Glow on hover */}
                <span
                  className="pointer-events-none absolute inset-0 rounded-2xl opacity-0 blur-xl transition-opacity duration-300 group-hover:opacity-60"
                  style={{ background: skill.accent }}
                />
                <span
                  className="pointer-events-none absolute inset-0 rounded-2xl border opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                  style={{ borderColor: skill.accent }}
                />
                <div className="relative flex h-11 w-11 items-center justify-center">
                  {skill.icon ? (
                    <img
                      src={skill.icon}
                      alt=""
                      className="h-9 w-9 object-contain transition-transform duration-300 group-hover:scale-110"
                      loading="lazy"
                      decoding="async"
                      onError={(e) => {
                        (e.currentTarget as HTMLImageElement).style.opacity = '0.3';
                      }}
                    />
                  ) : (
                    <span
                      className="flex h-9 w-9 items-center justify-center rounded-lg border font-mono text-xs font-bold transition-transform duration-300 group-hover:scale-110"
                      style={{ borderColor: `${skill.accent}66`, color: skill.accent, background: `${skill.accent}1a` }}
                    >
                      {skill.name.replace(/[^A-Za-z0-9 ]/g, '').split(' ').map((w) => w[0]).join('').slice(0, 2).toUpperCase()}
                    </span>
                  )}
                </div>
                <span className="relative text-center text-[11px] font-medium text-white/70 transition-colors group-hover:text-white">
                  {skill.name}
                </span>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Category legend */}
        <div className="mt-12 flex flex-wrap justify-center gap-x-6 gap-y-2">
          {skillCategories.map((c) => (
            <div key={c.key} className="flex items-center gap-2 text-xs text-white/40">
              <span
                className="h-2.5 w-2.5 rounded-full"
                style={{ background: c.accent }}
              />
              {c.label}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
