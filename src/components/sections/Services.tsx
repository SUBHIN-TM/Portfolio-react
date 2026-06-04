import { motion } from 'framer-motion';
import { services } from '../../data/misc';
import SectionHeading from '../ui/SectionHeading';

export default function Services() {
  return (
    <section id="services" className="relative py-28 sm:py-32">
      <div className="container-wide">
        <SectionHeading
          eyebrow="What I Do"
          title={
            <>
              Services built to{' '}
              <span className="text-gradient-accent">ship & scale</span>
            </>
          }
          subtitle="End-to-end product development — from the first pixel to production deployment."
        />

        <div className="mt-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service, i) => {
            const Icon = service.icon;
            return (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.5, delay: (i % 3) * 0.1 }}
                whileHover={{ y: -6 }}
                className="card-glow group relative p-7"
              >
                {/* Number watermark */}
                <span className="absolute right-5 top-4 font-mono text-5xl font-bold text-white/[0.04] transition-colors group-hover:text-accent/10">
                  0{i + 1}
                </span>

                <div className="relative flex h-14 w-14 items-center justify-center rounded-2xl border border-white/10 bg-gradient-to-br from-accent/20 to-cyber/10 transition-transform duration-300 group-hover:scale-110">
                  <Icon className="h-6 w-6 text-accent-soft" />
                </div>

                <h3 className="relative mt-5 text-lg font-semibold text-white">
                  {service.title}
                </h3>
                <p className="relative mt-2 text-sm leading-relaxed text-white/55">
                  {service.description}
                </p>

                <div className="relative mt-5 h-px w-full bg-white/5">
                  <span className="block h-px w-0 bg-gradient-to-r from-accent to-cyber transition-all duration-500 group-hover:w-full" />
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
