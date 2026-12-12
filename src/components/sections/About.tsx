import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Building2, PiggyBank, Workflow } from 'lucide-react';
import { profile } from '../../data/profile';
import SectionHeading from '../ui/SectionHeading';
import Magnetic from '../ui/Magnetic';

// Key achievements from the CV.
const highlights = [
  {
    icon: Building2,
    title: 'Digitalised operations',
    text: 'Replaced manual Excel workflows with portal modules used by 300+ employees.',
  },
  {
    icon: PiggyBank,
    title: 'Cut tool costs',
    text: 'In-house form builder replaced paid form services and kept data private.',
  },
  {
    icon: Workflow,
    title: 'Automated follow-ups',
    text: 'Rules-based task generation replaced manual tracking of client interactions.',
  },
];

export default function About() {
  return (
    <section id="about" className="relative py-28 sm:py-32">
      <div className="container-wide">
        <SectionHeading
          eyebrow="About Me"
          title={
            <>
              Crafting digital products with{' '}
              <span className="text-gradient-accent">precision & passion</span>
            </>
          }
          align="center"
        />

        <div className="mt-16 grid items-center gap-12 lg:grid-cols-[0.85fr_1.15fr]">
          {/* Portrait */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.7 }}
            className="relative mx-auto w-full max-w-sm"
          >
            <div className="card-glow relative aspect-[4/5] overflow-hidden">
              <img
                src={profile.avatarAbout}
                alt={profile.name}
                className="h-full w-full object-cover object-top"
                loading="lazy"
          decoding="async"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink-950/80 via-transparent to-transparent" />
            </div>

            {/* Floating tags */}
            <motion.div
              className="absolute -right-4 top-8 rounded-2xl border border-white/10 bg-ink-850 px-4 py-2.5 shadow-xl"
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 4, repeat: Infinity }}
            >
              <p className="text-xs font-semibold text-white">Software Engineer</p>
            </motion.div>
            <motion.div
              className="absolute -left-4 bottom-10 rounded-2xl border border-white/10 bg-ink-850 px-4 py-2.5 text-center shadow-xl"
              animate={{ y: [0, 10, 0] }}
              transition={{ duration: 5, repeat: Infinity }}
            >
              <p className="text-xs font-semibold text-white">Subhin TM</p>
              <p className="text-[10px] text-white/50">Kerala, India</p>
            </motion.div>
          </motion.div>

          {/* Story */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.7 }}
          >
            <h3 className="text-2xl font-semibold text-white sm:text-3xl">
              Full Stack{' '}
              <span className="text-gradient-accent">Software Engineer</span>
            </h3>
            <p className="mt-5 text-base leading-relaxed text-white/60">
              {profile.bio}
            </p>
            <p className="mt-4 text-base leading-relaxed text-white/60">
              {profile.bioLong}
            </p>

            {/* Highlights */}
            <div className="mt-8 grid gap-4 sm:grid-cols-3">
              {highlights.map((h, i) => {
                const Icon = h.icon;
                return (
                  <motion.div
                    key={h.title}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: i * 0.1 }}
                    className="group rounded-2xl border border-white/10 bg-white/[0.03] p-4 transition-colors hover:border-accent/40 hover:bg-white/[0.05]"
                  >
                    <Icon className="h-6 w-6 text-accent-soft transition-transform group-hover:scale-110" />
                    <p className="mt-3 text-sm font-semibold text-white">
                      {h.title}
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-white/50">
                      {h.text}
                    </p>
                  </motion.div>
                );
              })}
            </div>

            {/* Contact strip */}
            <div className="mt-8 flex flex-wrap gap-3">
              <Magnetic>
                <a
                  href={profile.socials.email}
                  className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.03] px-4 py-3 transition-colors hover:border-white/25"
                >
                  <Mail className="h-5 w-5 text-cyber" />
                  <div className="text-left">
                    <p className="text-[10px] uppercase tracking-wider text-white/40">
                      Email
                    </p>
                    <p className="text-sm text-white">{profile.email}</p>
                  </div>
                </a>
              </Magnetic>
              <Magnetic>
                <a
                  href={`tel:${profile.phoneRaw}`}
                  className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.03] px-4 py-3 transition-colors hover:border-white/25"
                >
                  <Phone className="h-5 w-5 text-cyber" />
                  <div className="text-left">
                    <p className="text-[10px] uppercase tracking-wider text-white/40">
                      Call
                    </p>
                    <p className="text-sm text-white">{profile.phone}</p>
                  </div>
                </a>
              </Magnetic>
              <div className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.03] px-4 py-3">
                <MapPin className="h-5 w-5 text-cyber" />
                <div className="text-left">
                  <p className="text-[10px] uppercase tracking-wider text-white/40">
                    Location
                  </p>
                  <p className="text-sm text-white">Kerala, India</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
