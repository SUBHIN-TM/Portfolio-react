import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Quote, ChevronLeft, ChevronRight } from 'lucide-react';
import { testimonials } from '../../data/misc';
import SectionHeading from '../ui/SectionHeading';

export default function Testimonials() {
  const [[index, dir], setState] = useState<[number, number]>([0, 0]);
  const current = testimonials[index];

  const paginate = (d: number) => {
    setState([
      (index + d + testimonials.length) % testimonials.length,
      d,
    ]);
  };

  return (
    <section className="relative py-28 sm:py-32">
      <div className="container-wide">
        <SectionHeading
          eyebrow="Kind Words"
          title={
            <>
              Trusted by teams &{' '}
              <span className="text-gradient-accent">mentors</span>
            </>
          }
        />

        <div className="relative mx-auto mt-16 max-w-3xl">
          <Quote className="mx-auto h-12 w-12 text-accent/30" />

          <div className="relative mt-6 min-h-[220px]">
            <AnimatePresence mode="wait" custom={dir}>
              <motion.div
                key={index}
                custom={dir}
                initial={{ opacity: 0, x: dir > 0 ? 60 : -60 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: dir > 0 ? -60 : 60 }}
                transition={{ duration: 0.4 }}
                className="card-glow p-8 text-center sm:p-10"
              >
                <p className="text-balance text-lg leading-relaxed text-white/80 sm:text-xl">
                  “{current.quote}”
                </p>
                <div className="mt-6 flex items-center justify-center gap-3">
                  <span className="flex h-12 w-12 items-center justify-center rounded-full border border-white/10 bg-gradient-to-br from-accent/30 to-cyber/20 text-sm font-bold text-white">
                    {current.initials}
                  </span>
                  <div className="text-left">
                    <p className="text-sm font-semibold text-white">
                      {current.name}
                    </p>
                    <p className="text-xs text-white/50">{current.role}</p>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Controls */}
          <div className="mt-8 flex items-center justify-center gap-4">
            <button
              onClick={() => paginate(-1)}
              className="flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-white/[0.03] text-white/70 transition-colors hover:border-white/30 hover:text-white"
              aria-label="Previous testimonial"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>

            <div className="flex items-center gap-2">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setState([i, i > index ? 1 : -1])}
                  className={`h-2 rounded-full transition-all ${
                    i === index
                      ? 'w-8 bg-gradient-to-r from-accent to-cyber'
                      : 'w-2 bg-white/20 hover:bg-white/40'
                  }`}
                  aria-label={`Go to testimonial ${i + 1}`}
                />
              ))}
            </div>

            <button
              onClick={() => paginate(1)}
              className="flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-white/[0.03] text-white/70 transition-colors hover:border-white/30 hover:text-white"
              aria-label="Next testimonial"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
