import { motion } from 'framer-motion';
import { stats } from '../../data/misc';
import AnimatedCounter from '../ui/AnimatedCounter';

export default function Achievements() {
  return (
    <section className="relative py-16">
      <div className="container-wide">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.7 }}
          className="card-glow relative overflow-hidden p-8 sm:p-12"
        >
          {/* Glow accents */}
          <div className="pointer-events-none absolute -left-40 -top-40 h-[30rem] w-[30rem]" style={{ background: 'radial-gradient(circle, rgb(var(--accent) / 0.2), transparent 60%)' }} />
          <div className="pointer-events-none absolute -bottom-40 -right-40 h-[30rem] w-[30rem]" style={{ background: 'radial-gradient(circle, rgb(var(--cyber) / 0.2), transparent 60%)' }} />

          <div className="relative grid grid-cols-2 gap-8 lg:grid-cols-4">
            {stats.map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="text-center"
              >
                <div className="text-gradient text-4xl font-bold sm:text-5xl lg:text-6xl">
                  <AnimatedCounter value={stat.value} suffix={stat.suffix} />
                </div>
                <p className="mt-2 text-sm text-white/50">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
