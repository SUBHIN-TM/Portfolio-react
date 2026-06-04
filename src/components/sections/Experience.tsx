import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Briefcase, MapPin, CheckCircle2 } from 'lucide-react';
import { experience } from '../../data/experience';
import SectionHeading from '../ui/SectionHeading';

export default function Experience() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start 70%', 'end 80%'],
  });
  const lineScale = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section id="experience" className="relative py-28 sm:py-32">
      <div className="container-wide">
        <SectionHeading
          eyebrow="Career Journey"
          title={
            <>
              Where I’ve <span className="text-gradient-accent">made impact</span>
            </>
          }
          subtitle="A track record of owning products end-to-end — from architecture to production deployment."
        />

        <div ref={containerRef} className="relative mx-auto mt-16 max-w-4xl">
          {/* Vertical track */}
          <div className="absolute left-[19px] top-2 h-full w-px bg-white/10 md:left-1/2 md:-translate-x-1/2" />
          <motion.div
            className="absolute left-[19px] top-2 w-px origin-top bg-gradient-to-b from-accent via-accent-soft to-cyber md:left-1/2 md:-translate-x-1/2"
            style={{ scaleY: lineScale, height: '100%' }}
          />

          <div className="space-y-12">
            {experience.map((item, i) => {
              const isLeft = i % 2 === 0;
              return (
                <motion.div
                  key={item.company}
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-80px' }}
                  transition={{ duration: 0.6 }}
                  className={`relative flex flex-col gap-4 pl-14 md:pl-0 ${
                    isLeft
                      ? 'md:flex-row md:justify-start'
                      : 'md:flex-row-reverse'
                  }`}
                >
                  {/* Node */}
                  <div className="absolute left-0 top-1.5 flex h-10 w-10 items-center justify-center rounded-full border border-accent/40 bg-ink-900 md:left-1/2 md:-translate-x-1/2">
                    <span className="absolute inset-0 animate-pulse-ring rounded-full border border-accent/40" />
                    <Briefcase className="h-4 w-4 text-accent-soft" />
                  </div>

                  {/* Card */}
                  <div className="md:w-[calc(50%-2.5rem)]">
                    <motion.div
                      whileHover={{ y: -6 }}
                      transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                      className="card-glow group p-6"
                    >
                      <span className="inline-flex rounded-full border border-accent/30 bg-accent/10 px-3 py-1 text-xs font-medium text-accent-soft">
                        {item.period}
                      </span>
                      <h3 className="mt-4 text-xl font-semibold text-white">
                        {item.role}
                      </h3>
                      <div className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm">
                        <span className="font-medium text-cyber">
                          {item.company}
                        </span>
                        <span className="flex items-center gap-1 text-white/40">
                          <MapPin className="h-3.5 w-3.5" />
                          {item.location}
                        </span>
                      </div>
                      <p className="mt-3 text-sm leading-relaxed text-white/55">
                        {item.summary}
                      </p>
                      <ul className="mt-4 space-y-2">
                        {item.highlights.map((h) => (
                          <li
                            key={h}
                            className="flex items-start gap-2 text-sm text-white/65"
                          >
                            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-accent-soft" />
                            <span>{h}</span>
                          </li>
                        ))}
                      </ul>
                    </motion.div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
