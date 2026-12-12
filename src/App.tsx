import { lazy, Suspense } from 'react';
import AuroraBackground from './components/effects/AuroraBackground';
import ScrollProgress from './components/ui/ScrollProgress';
import Navbar from './components/layout/Navbar';
import Hero from './components/sections/Hero';

// Everything below the fold is split into separate chunks so the hero
// renders immediately and the rest streams in while the user reads.
const About = lazy(() => import('./components/sections/About'));
const Achievements = lazy(() => import('./components/sections/Achievements'));
const MarqueeBand = lazy(() => import('./components/effects/MarqueeBand'));
const Experience = lazy(() => import('./components/sections/Experience'));
const Skills = lazy(() => import('./components/sections/Skills'));
const Projects = lazy(() => import('./components/sections/Projects'));
const Contact = lazy(() => import('./components/sections/Contact'));
const Footer = lazy(() => import('./components/layout/Footer'));
const ThemeSwitcher = lazy(() => import('./components/ui/ThemeSwitcher'));

// Start fetching the lazy sections as soon as the hero has painted, so
// they are ready before the user scrolls or clicks a nav link.
if (typeof window !== 'undefined') {
  const preload = () => {
    import('./components/sections/About');
    import('./components/sections/Achievements');
    import('./components/effects/MarqueeBand');
    import('./components/sections/Experience');
    import('./components/sections/Projects');
    import('./components/sections/Skills');
    import('./components/sections/Contact');
    import('./components/layout/Footer');
  };
  if (document.readyState === 'complete') setTimeout(preload, 0);
  else window.addEventListener('load', preload, { once: true });
}

export default function App() {
  return (
    <>
      {/* Global ambient + interactive layers */}
      <AuroraBackground />
      <ScrollProgress />

      <Navbar />

      <main>
        <Hero />
        <Suspense fallback={<div className="min-h-screen" />}>
          <About />
          <Achievements />
          <MarqueeBand />
          <Experience />
          <Projects />
          <Skills />
          <Contact />
        </Suspense>
      </main>

      <Suspense fallback={null}>
        <Footer />
        <ThemeSwitcher />
      </Suspense>
    </>
  );
}
