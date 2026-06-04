import { useState } from 'react';
import AuroraBackground from './components/effects/AuroraBackground';
import MarqueeBand from './components/effects/MarqueeBand';
import ScrollProgress from './components/ui/ScrollProgress';
import Preloader from './components/ui/Preloader';
import CommandPalette from './components/ui/CommandPalette';
import ThemeSwitcher from './components/ui/ThemeSwitcher';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import Hero from './components/sections/Hero';
import About from './components/sections/About';
import Achievements from './components/sections/Achievements';
import Experience from './components/sections/Experience';
import Skills from './components/sections/Skills';
import Projects from './components/sections/Projects';
import Services from './components/sections/Services';
import Testimonials from './components/sections/Testimonials';
import Contact from './components/sections/Contact';

export default function App() {
  const [ready, setReady] = useState(false);

  return (
    <>
      <Preloader onDone={() => setReady(true)} />

      {/* Global ambient + interactive layers */}
      <AuroraBackground />
      <ScrollProgress />
      <CommandPalette />
      <ThemeSwitcher />

      <Navbar />

      <main className={ready ? 'opacity-100' : 'opacity-0'}>
        <Hero />
        <About />
        <Achievements />
        <MarqueeBand />
        <Experience />
        <Skills />
        <Projects />
        <Services />
        <Testimonials />
        <Contact />
      </main>

      <Footer />
    </>
  );
}
