import { useState, type FormEvent } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Mail,
  Phone,
  MapPin,
  Github,
  Linkedin,
  Twitter,
  Send,
  CheckCircle2,
  AlertCircle,
  Loader2,
  ArrowUpRight,
} from 'lucide-react';
import { profile } from '../../data/profile';
import SectionHeading from '../ui/SectionHeading';
import Magnetic from '../ui/Magnetic';

// Web3Forms access key — delivers contact-form submissions to your inbox.
// Safe to expose in frontend code; it can only send to your verified email.
// Manage it at https://web3forms.com
const WEB3FORMS_ACCESS_KEY = 'c5047a74-e5d0-4541-afa5-70cd40634c54';

const socialLinks = [
  { icon: Github, label: 'GitHub', href: profile.socials.github },
  { icon: Linkedin, label: 'LinkedIn', href: profile.socials.linkedin },
  { icon: Twitter, label: 'Twitter', href: profile.socials.twitter },
  { icon: Mail, label: 'Email', href: profile.socials.email },
];

type Status = 'idle' | 'sending' | 'success' | 'error';

export default function Contact() {
  const [status, setStatus] = useState<Status>('idle');
  const [form, setForm] = useState({ name: '', email: '', message: '' });

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();

    setStatus('sending');
    try {
      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          access_key: WEB3FORMS_ACCESS_KEY,
          name: form.name,
          email: form.email,
          message: form.message,
          subject: `Portfolio enquiry from ${form.name}`,
          from_name: 'Portfolio Contact Form',
        }),
      });
      const data = await res.json();
      if (data.success) {
        setStatus('success');
        setForm({ name: '', email: '', message: '' });
      } else {
        setStatus('error');
      }
    } catch {
      setStatus('error');
    }
    setTimeout(() => setStatus('idle'), 5000);
  };

  const field =
    'w-full rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 text-sm text-white placeholder:text-white/30 outline-none transition-colors focus:border-accent/50 focus:bg-white/[0.05]';

  return (
    <section id="contact" className="relative py-28 sm:py-32">
      <div className="container-wide">
        <SectionHeading
          eyebrow="Get In Touch"
          title={
            <>
              Let’s build something{' '}
              <span className="text-gradient-accent">exceptional</span>
            </>
          }
          subtitle="Have a project in mind or a role to fill? I’m one message away."
        />

        <div className="mt-16 grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
          {/* Left: info */}
          <div className="flex flex-col gap-6">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="card-glow p-7"
            >
              <h3 className="text-xl font-semibold text-white">
                Contact details
              </h3>
              <p className="mt-2 text-sm text-white/55">
                Prefer a direct line? Reach me here.
              </p>

              <div className="mt-6 flex flex-col gap-3">
                <a
                  href={profile.socials.email}
                  className="group flex items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.02] p-4 transition-colors hover:border-accent/40"
                >
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-accent/15 text-accent-soft">
                    <Mail className="h-5 w-5" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-[10px] uppercase tracking-wider text-white/40">
                      Email
                    </p>
                    <p className="truncate text-sm text-white">{profile.email}</p>
                  </div>
                  <ArrowUpRight className="ml-auto h-4 w-4 text-white/30 transition-colors group-hover:text-white" />
                </a>

                <a
                  href={`tel:${profile.phoneRaw}`}
                  className="group flex items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.02] p-4 transition-colors hover:border-accent/40"
                >
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-cyber/15 text-cyber">
                    <Phone className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="text-[10px] uppercase tracking-wider text-white/40">
                      Phone
                    </p>
                    <p className="text-sm text-white">{profile.phone}</p>
                  </div>
                  <ArrowUpRight className="ml-auto h-4 w-4 text-white/30 transition-colors group-hover:text-white" />
                </a>

                <div className="flex items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.02] p-4">
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-400/15 text-emerald-300">
                    <MapPin className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="text-[10px] uppercase tracking-wider text-white/40">
                      Location
                    </p>
                    <p className="text-sm text-white">{profile.location}</p>
                  </div>
                </div>
              </div>

              {/* Socials */}
              <div className="mt-6 flex gap-3">
                {socialLinks.map((s) => {
                  const Icon = s.icon;
                  return (
                    <Magnetic key={s.label}>
                      <a
                        href={s.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-white/[0.03] text-white/70 transition-colors hover:border-accent/50 hover:text-white"
                        aria-label={s.label}
                      >
                        <Icon className="h-5 w-5" />
                      </a>
                    </Magnetic>
                  );
                })}
              </div>
            </motion.div>
          </div>

          {/* Right: form */}
          <motion.form
            onSubmit={handleSubmit}
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="card-glow relative flex flex-col gap-4 p-7 sm:p-8"
          >
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="mb-1.5 block text-xs font-medium text-white/60">
                  Your Name
                </label>
                <input
                  required
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder="Jane Doe"
                  className={field}
                />
              </div>
              <div>
                <label className="mb-1.5 block text-xs font-medium text-white/60">
                  Your Email
                </label>
                <input
                  required
                  type="email"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  placeholder="jane@company.com"
                  className={field}
                />
              </div>
            </div>
            <div>
              <label className="mb-1.5 block text-xs font-medium text-white/60">
                Message
              </label>
              <textarea
                required
                rows={6}
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                placeholder="Tell me about your project or role…"
                className={`${field} resize-none`}
              />
            </div>

            <div className="flex flex-wrap items-center gap-4">
              <Magnetic className="self-start">
                <button
                  type="submit"
                  disabled={status === 'sending'}
                  className="btn-primary group !py-3.5 disabled:cursor-not-allowed disabled:opacity-70"
                >
                  <AnimatePresence mode="wait" initial={false}>
                    {status === 'sending' ? (
                      <motion.span
                        key="sending"
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -8 }}
                        className="flex items-center gap-2"
                      >
                        <Loader2 className="h-4 w-4 animate-spin" />
                        Sending…
                      </motion.span>
                    ) : status === 'success' ? (
                      <motion.span
                        key="success"
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -8 }}
                        className="flex items-center gap-2"
                      >
                        <CheckCircle2 className="h-4 w-4" />
                        Message sent!
                      </motion.span>
                    ) : (
                      <motion.span
                        key="send"
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -8 }}
                        className="flex items-center gap-2"
                      >
                        <Send className="h-4 w-4 transition-transform group-hover:translate-x-1 group-hover:-translate-y-0.5" />
                        Send Message
                      </motion.span>
                    )}
                  </AnimatePresence>
                </button>
              </Magnetic>

              <AnimatePresence>
                {status === 'success' && (
                  <motion.p
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0 }}
                    className="flex items-center gap-2 text-sm text-emerald-400"
                  >
                    <CheckCircle2 className="h-4 w-4" />
                    Thanks! I’ll get back to you soon.
                  </motion.p>
                )}
                {status === 'error' && (
                  <motion.p
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0 }}
                    className="flex items-center gap-2 text-sm text-red-400"
                  >
                    <AlertCircle className="h-4 w-4" />
                    Something went wrong. Please email me directly.
                  </motion.p>
                )}
              </AnimatePresence>
            </div>
          </motion.form>
        </div>
      </div>
    </section>
  );
}
