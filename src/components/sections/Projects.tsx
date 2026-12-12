import { useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Github, ArrowUpRight, PlayCircle, X, Lock, CheckCircle2, TrendingUp } from 'lucide-react';
import { projects, projectGroups, type Project, type ProjectStatus } from '../../data/projects';
import SectionHeading from '../ui/SectionHeading';
import ProjectPreview from '../ui/ProjectPreview';
import { useHasPointer } from '../../hooks/useHooks';

/* ----------------------------- Video Modal ----------------------------- */
function VideoModal({ url, onClose }: { url: string | null; onClose: () => void }) {
  return (
    <AnimatePresence>
      {url && (
        <motion.div
          className="fixed inset-0 z-[10002] flex items-center justify-center p-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <div className="absolute inset-0 bg-ink-950/85 backdrop-blur-md" onClick={onClose} />
          <motion.div
            className="relative w-full max-w-xl"
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
          >
            <button
              onClick={onClose}
              className="absolute -top-12 right-0 flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/10 text-white transition-colors hover:bg-white/20"
              aria-label="Close video"
            >
              <X className="h-5 w-5" />
            </button>
            <div className="overflow-hidden rounded-2xl border border-white/10 bg-black">
              <iframe
                src={url}
                title="Project demo"
                className="h-[70vh] max-h-[640px] w-full"
                allow="autoplay; fullscreen; encrypted-media"
                allowFullScreen
                frameBorder={0}
              />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

/* ------------------------------ Helpers -------------------------------- */

/** Cursor spotlight via CSS variables: no React re-render on mouse move. */
function useSpotlight() {
  const hasPointer = useHasPointer();
  const ref = useRef<HTMLDivElement | null>(null);
  const onMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (!hasPointer || !el) return;
    const rect = el.getBoundingClientRect();
    el.style.setProperty('--spot-x', `${((e.clientX - rect.left) / rect.width) * 100}%`);
    el.style.setProperty('--spot-y', `${((e.clientY - rect.top) / rect.height) * 100}%`);
  };
  return { ref, onMouseMove };
}

const statusStyle: Record<ProjectStatus, string> = {
  'In production': 'border-emerald-400/30 bg-emerald-400/10 text-emerald-300',
  Completed: 'border-violet-400/30 bg-violet-400/10 text-violet-300',
  'Open source': 'border-sky-400/30 bg-sky-400/10 text-sky-300',
  Shipped: 'border-white/15 bg-white/5 text-white/60',
};

function StatusBadge({ status }: { status: ProjectStatus }) {
  return (
    <span className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-[11px] font-medium ${statusStyle[status]}`}>
      <span className="h-1.5 w-1.5 rounded-full bg-current" />
      {status}
    </span>
  );
}

function Visual({ project }: { project: Project }) {
  return project.image ? (
    <img
      src={project.image}
      alt={project.title}
      className="h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
      loading="lazy"
      decoding="async"
    />
  ) : (
    <ProjectPreview kind={project.preview} />
  );
}

function Links({ project, onPlay }: { project: Project; onPlay: (url: string) => void }) {
  const { live, github, video } = project.links;
  if (!live && !github && !video) {
    return (
      <span className="inline-flex items-center gap-1.5 text-xs text-white/40">
        <Lock className="h-3.5 w-3.5" />
        Private company project
      </span>
    );
  }
  return (
    <div className="flex flex-wrap items-center gap-2">
      {live && (
        <a href={live} target="_blank" rel="noopener noreferrer" className="btn-primary !px-5 !py-2.5 text-xs">
          Live demo <ArrowUpRight className="h-3.5 w-3.5" />
        </a>
      )}
      {github && (
        <a href={github} target="_blank" rel="noopener noreferrer" className="btn-ghost !px-5 !py-2.5 text-xs">
          <Github className="h-3.5 w-3.5" /> Source
        </a>
      )}
      {video && (
        <button onClick={() => onPlay(video)} className="btn-ghost !px-5 !py-2.5 text-xs">
          <PlayCircle className="h-3.5 w-3.5" /> Demo video
        </button>
      )}
    </div>
  );
}

function Tech({ tech }: { tech: string[] }) {
  return (
    <div className="flex flex-wrap gap-1.5">
      {tech.map((t) => (
        <span key={t} className="rounded-md border border-white/10 bg-white/[0.03] px-2 py-0.5 text-[11px] text-white/60">
          {t}
        </span>
      ))}
    </div>
  );
}

function Built({ items }: { items: string[] }) {
  return (
    <ul className="space-y-1.5">
      {items.map((b) => (
        <li key={b} className="flex items-start gap-2 text-sm leading-relaxed text-white/65">
          <CheckCircle2 className="mt-[3px] h-3.5 w-3.5 shrink-0 text-accent-soft" />
          <span>{b}</span>
        </li>
      ))}
    </ul>
  );
}

function Impact({ text }: { text: string }) {
  return (
    <p className="flex items-start gap-2 rounded-xl border border-emerald-400/15 bg-emerald-400/[0.06] px-3 py-2 text-sm text-emerald-200/90">
      <TrendingUp className="mt-[3px] h-3.5 w-3.5 shrink-0" />
      {text}
    </p>
  );
}

function Header({ project, big }: { project: Project; big?: boolean }) {
  return (
    <div>
      <div className="flex flex-wrap items-center gap-2">
        <StatusBadge status={project.status} />
        <span className="text-[11px] uppercase tracking-wider text-white/40">{project.context}</span>
      </div>
      <h4 className={`mt-3 font-bold tracking-tight text-white ${big ? 'text-3xl sm:text-4xl' : 'text-xl'}`}>
        {project.title}
      </h4>
      <p className="mt-1 text-sm font-medium text-accent-soft">{project.tagline}</p>
      <p className="mt-3 text-sm leading-relaxed text-white/60">{project.summary}</p>
    </div>
  );
}

/* ---------------------------- Featured card ---------------------------- */
function FeaturedProject({ project, onPlay }: { project: Project; onPlay: (url: string) => void }) {
  const { ref, onMouseMove } = useSpotlight();
  return (
    <motion.article
      ref={ref}
      onMouseMove={onMouseMove}
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.6 }}
      className="card-glow group relative grid overflow-hidden lg:grid-cols-[1.05fr_1fr]"
    >
      <div
        className="pointer-events-none absolute inset-0 z-20 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{ background: 'radial-gradient(500px circle at var(--spot-x, 50%) var(--spot-y, 50%), rgb(var(--accent) / 0.12), transparent 45%)' }}
      />
      <div className="relative aspect-[16/11] overflow-hidden border-b border-white/5 lg:aspect-auto lg:border-b-0 lg:border-r">
        <Visual project={project} />
      </div>
      <div className="relative z-10 flex flex-col gap-5 p-6 sm:p-9">
        <Header project={project} big />
        <Built items={project.built} />
        {project.impact && <Impact text={project.impact} />}
        <Tech tech={project.tech} />
        <Links project={project} onPlay={onPlay} />
      </div>
    </motion.article>
  );
}

/* ------------------------------ Grid card ------------------------------ */
function ProjectCard({ project, onPlay, index }: { project: Project; onPlay: (url: string) => void; index: number }) {
  const { ref, onMouseMove } = useSpotlight();
  return (
    <motion.article
      ref={ref}
      onMouseMove={onMouseMove}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.5, delay: (index % 3) * 0.08 }}
      className="card-glow group relative flex flex-col overflow-hidden"
    >
      <div
        className="pointer-events-none absolute inset-0 z-20 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{ background: 'radial-gradient(380px circle at var(--spot-x, 50%) var(--spot-y, 50%), rgb(var(--cyber) / 0.1), transparent 45%)' }}
      />
      <div className="relative aspect-[16/9] overflow-hidden border-b border-white/5">
        <Visual project={project} />
      </div>
      <div className="relative z-10 flex flex-1 flex-col gap-4 p-6">
        <Header project={project} />
        <Built items={project.built.slice(0, 3)} />
        {project.impact && <Impact text={project.impact} />}
        <div className="mt-auto space-y-4 pt-1">
          <Tech tech={project.tech} />
          <Links project={project} onPlay={onPlay} />
        </div>
      </div>
    </motion.article>
  );
}

/* ------------------------------ Section -------------------------------- */
export default function Projects() {
  const [videoUrl, setVideoUrl] = useState<string | null>(null);

  return (
    <section id="projects" className="relative py-28 sm:py-32">
      <div className="container-wide">
        <SectionHeading
          eyebrow="Selected Work"
          title={
            <>
              Products I’ve <span className="text-gradient-accent">built and shipped</span>
            </>
          }
          subtitle="Production systems used every day, and full products I’ve built on my own."
        />

        {projectGroups.map((group, gi) => {
          const items = projects.filter((p) => p.group === group.key);
          const featured = items.find((p) => p.featured);
          const rest = items.filter((p) => p !== featured);
          return (
            <div key={group.key} className={gi === 0 ? 'mt-14' : 'mt-24'}>
              <div className="mb-8 flex flex-col gap-1 border-l-2 border-accent/60 pl-4">
                <h3 className="text-2xl font-semibold text-white">{group.title}</h3>
                <p className="text-sm text-white/50">{group.subtitle}</p>
              </div>

              {featured && <FeaturedProject project={featured} onPlay={setVideoUrl} />}

              {rest.length > 0 && (
                <div className={`grid gap-6 md:grid-cols-2 ${rest.length === 3 ? 'xl:grid-cols-3' : ''} ${featured ? 'mt-6' : ''}`}>
                  {rest.map((project, i) => (
                    <ProjectCard key={project.id} project={project} onPlay={setVideoUrl} index={i} />
                  ))}
                </div>
              )}
            </div>
          );
        })}
      </div>

      <VideoModal url={videoUrl} onClose={() => setVideoUrl(null)} />
    </section>
  );
}
