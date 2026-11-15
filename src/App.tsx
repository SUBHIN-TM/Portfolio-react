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
const Services = lazy(() => import('./components/sections/Services'));
const Testimonials = lazy(() => import('./components/sections/Testimonials'));
const Contact = lazy(() => import('./components/sections/Contact'));
const Footer = lazy(() => import('./components/layout/Footer'));
const CommandPalette = lazy(() => import('./components/ui/CommandPalette'));
const ThemeSwitcher = lazy(() => import('./components/ui/ThemeSwitcher'));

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
          <Skills />
          <Projects />
          <Services />
          <Testimonials />
          <Contact />
        </Suspense>
      </main>

      <Suspense fallback={null}>
        <Footer />
        <CommandPalette />
        <ThemeSwitcher />
      </Suspense>
    </>
  );
}
