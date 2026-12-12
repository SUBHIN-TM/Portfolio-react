import { forwardRef, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Github,
  ArrowUpRight,
  PlayCircle,
  Star,
  X,
} from 'lucide-react';
import {
  projects,
  projectCategories,
  type Project,
} from '../../data/projects';
import SectionHeading from '../ui/SectionHeading';
import { useHasPointer } from '../../hooks/useHooks';

/* ----------------------------- Video Modal ----------------------------- */
function VideoModal({
  url,
  onClose,
}: {
  url: string | null;
  onClose: () => void;
}) {
  return (
    <AnimatePresence>
      {url && (
        <motion.div
          className="fixed inset-0 z-[10002] flex items-center justify-center p-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <div
            className="absolute inset-0 bg-ink-950/85 backdrop-blur-md"
            onClick={onClose}
          />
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

/**
 * Cursor spotlight that writes CSS variables straight to the DOM node, so
 * moving the mouse over a card never re-renders React or the card's motion tree.
 */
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

/* ------------------------- Featured Spotlight --------------------------- */
function FeaturedProject({
  project,
  onPlay,
}: {
  project: Project;
  onPlay: (url: string) => void;
}) {
  const { ref, onMouseMove } = useSpotlight();

  return (
    <motion.div
      ref={ref}
      onMouseMove={onMouseMove}
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.7 }}
      className="card-glow group relative grid gap-0 overflow-hidden lg:grid-cols-2"
    >
      {/* Cursor spotlight */}
      <div
        className="pointer-events-none absolute inset-0 z-20 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{
          background:
            'radial-gradient(500px circle at var(--spot-x, 50%) var(--spot-y, 50%), rgba(124,92,255,0.15), transparent 45%)',
        }}
      />

      {/* Image */}
      <div className="relative aspect-[16/11] overflow-hidden lg:aspect-auto">
        <img
          src={project.image}
          alt={project.title}
          className="h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
          loading="lazy"
          decoding="async"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-transparent to-ink-900/40 lg:bg-gradient-to-l" />
      </div>

      {/* Content */}
      <div className="relative z-10 flex flex-col justify-center p-7 sm:p-10">
        <div className="mb-4 flex items-center gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-400/30 bg-amber-400/10 px-3 py-1 text-xs font-medium text-amber-300">
            <Star className="h-3 w-3 fill-amber-300" /> Featured
          </span>
          <span className="text-xs uppercase tracking-wider text-white/40">
            {project.tagline}
          </span>
        </div>

        <h3 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
          {project.title}
        </h3>
        <p className="mt-4 max-w-md text-sm leading-relaxed text-white/60">
          {project.description}
        </p>

        <div className="mt-5 flex flex-wrap gap-2">
          {project.tech.map((t) => (
            <span
              key={t}
              className="rounded-lg border border-white/10 bg-white/[0.03] px-2.5 py-1 text-xs text-white/60"
            >
              {t}
            </span>
          ))}
        </div>

        <div className="mt-7 flex flex-wrap items-center gap-3">
          {project.links.live && (
            <a
              href={project.links.live}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary !py-3 text-sm"
            >
              Live Demo
              <ArrowUpRight className="h-4 w-4" />
            </a>
          )}
          {project.links.github && (
            <a
              href={project.links.github}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-ghost !py-3 text-sm"
            >
              <Github className="h-4 w-4" />
              Source
            </a>
          )}
          {project.links.video && (
            <button
              onClick={() => onPlay(project.links.video!)}
              className="flex h-12 w-12 items-center justify-center rounded-full border border-white/15 bg-white/[0.03] text-white/80 transition-colors hover:border-accent/50 hover:text-white"
              aria-label="Watch demo video"
            >
              <PlayCircle className="h-5 w-5" />
            </button>
          )}
        </div>
      </div>
    </motion.div>
  );
}

/* ----------------------------- Grid Card ------------------------------- */
// forwardRef: AnimatePresence mode="popLayout" passes a ref to measure the card.
const ProjectCard = forwardRef<
  HTMLDivElement,
  { project: Project; onPlay: (url: string) => void }
>(function ProjectCard({ project, onPlay }, forwardedRef) {
  const { ref, onMouseMove } = useSpotlight();

  const setRefs = (el: HTMLDivElement | null) => {
    ref.current = el;
    if (typeof forwardedRef === 'function') forwardedRef(el);
    else if (forwardedRef) forwardedRef.current = el;
  };

  return (
    <motion.div
      ref={setRefs}
      layout
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.5 }}
      onMouseMove={onMouseMove}
      whileHover={{ y: -8 }}
      className="card-glow group relative flex flex-col overflow-hidden"
    >
      {/* Spotlight */}
      <div
        className="pointer-events-none absolute inset-0 z-20 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{
          background:
            'radial-gradient(360px circle at var(--spot-x, 50%) var(--spot-y, 50%), rgba(34,211,238,0.12), transparent 45%)',
        }}
      />

      <div className="relative aspect-[16/10] overflow-hidden">
        <img
          src={project.image}
          alt={project.title}
          className="h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-110"
          loading="lazy"
          decoding="async"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink-900 via-ink-900/20 to-transparent" />

        {/* Hover actions */}
        <div className="absolute inset-x-0 bottom-0 z-30 flex translate-y-4 items-center gap-2 p-4 opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
          {project.links.live && (
            <a
              href={project.links.live}
              target="_blank"
              rel="noopener noreferrer"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-ink-950/90 text-white transition-colors hover:bg-accent hover:text-white"
              aria-label="Live demo"
            >
              <ArrowUpRight className="h-4 w-4" />
            </a>
          )}
          {project.links.github && (
            <a
              href={project.links.github}
              target="_blank"
              rel="noopener noreferrer"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-ink-950/90 text-white transition-colors hover:bg-white hover:text-ink-950"
              aria-label="Source code"
            >
              <Github className="h-4 w-4" />
            </a>
          )}
          {project.links.video && (
            <button
              onClick={() => onPlay(project.links.video!)}
              className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-ink-950/90 text-white transition-colors hover:bg-cyber hover:text-ink-950"
              aria-label="Watch demo"
            >
              <PlayCircle className="h-4 w-4" />
            </button>
          )}
        </div>
      </div>

      <div className="relative z-10 flex flex-1 flex-col p-5">
        <span className="text-[11px] uppercase tracking-wider text-accent-soft">
          {project.tagline}
        </span>
        <h3 className="mt-1.5 text-lg font-semibold text-white transition-colors group-hover:text-cyber">
          {project.title}
        </h3>
        <p className="mt-2 line-clamp-2 flex-1 text-sm leading-relaxed text-white/50">
          {project.description}
        </p>
        <div className="mt-4 flex flex-wrap gap-1.5">
          {project.tech.slice(0, 4).map((t) => (
            <span
              key={t}
              className="rounded-md border border-white/10 bg-white/[0.03] px-2 py-0.5 text-[10px] text-white/55"
            >
              {t}
            </span>
          ))}
        </div>
      </div>
    </motion.div>
  );
});

/* ------------------------------ Section -------------------------------- */
export default function Projects() {
  const [filter, setFilter] = useState<(typeof projectCategories)[number]>('All');
  const [videoUrl, setVideoUrl] = useState<string | null>(null);

  const featured = projects.filter((p) => p.featured);
  const heroProject = featured[0];

  const rest = projects.filter((p) => p.id !== heroProject?.id);
  const filtered =
    filter === 'All' ? rest : rest.filter((p) => p.category === filter);

  return (
    <section id="projects" className="relative py-28 sm:py-32">
      <div className="container-wide">
        <SectionHeading
          eyebrow="Selected Work"
          title={
            <>
              Projects that{' '}
              <span className="text-gradient-accent">solve real problems</span>
            </>
          }
          subtitle="From full-stack platforms to crafted interfaces — a showcase of what I love to build."
        />

        {/* Featured spotlight */}
        {heroProject && (
          <div className="mt-14">
            <FeaturedProject project={heroProject} onPlay={setVideoUrl} />
          </div>
        )}

        {/* Filters */}
        <div className="mt-16 flex flex-wrap justify-center gap-2">
          {projectCategories.map((cat) => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`relative rounded-full px-5 py-2 text-sm font-medium transition-colors ${
                filter === cat
                  ? 'text-white'
                  : 'text-white/50 hover:text-white/80'
              }`}
            >
              {filter === cat && (
                <motion.span
                  layoutId="project-filter"
                  className="absolute inset-0 rounded-full border border-white/15 bg-white/10"
                  transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                />
              )}
              <span className="relative">{cat}</span>
            </button>
          ))}
        </div>

        {/* Grid */}
        <motion.div
          layout
          className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
        >
          <AnimatePresence mode="popLayout">
            {filtered.map((project) => (
              <ProjectCard
                key={project.id}
                project={project}
                onPlay={setVideoUrl}
              />
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      <VideoModal url={videoUrl} onClose={() => setVideoUrl(null)} />
    </section>
  );
}
