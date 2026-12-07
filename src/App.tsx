import React, { useEffect, useState } from 'react';
import ParticleCanvas from './components/ParticleCanvas';
import Navigation from './components/Navigation';
import Main from './components/Main';
import TechMarquee from './components/TechMarquee';
import Expertise from './components/Expertise';
import ProjectCarousel from './components/ProjectCarousel';
import WeatherNetwork from './components/WeatherNetwork';
import Timeline from './components/Timeline';
import Contact from './components/Contact';
import Footer from './components/Footer';
import { Analytics } from '@vercel/analytics/react';

const SECTION_IDS = ['hero', 'expertise', 'projects', 'weather-network', 'history', 'contact'];

function App() {
  const [theme, setTheme] = useState<'dark' | 'light'>('dark');
  const [scrollPct, setScrollPct] = useState<number>(0);
  const [activeSection, setActiveSection] = useState<string>('hero');
  const [toast, setToast] = useState<string | null>(null);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  const triggerToast = (msg: string) => {
    setToast(msg);
  };

  useEffect(() => {
    if (!toast) return;
    const t = window.setTimeout(() => setToast(null), 2600);
    return () => window.clearTimeout(t);
  }, [toast]);

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const pct = docHeight > 0 ? Math.min(100, Math.max(0, (scrollTop / docHeight) * 100)) : 0;
      setScrollPct(pct);

      const offset = scrollTop + 220;
      let current = 'hero';
      for (let i = 0; i < SECTION_IDS.length; i++) {
        const el = document.getElementById(SECTION_IDS[i]);
        if (el && el.offsetTop <= offset) {
          current = SECTION_IDS[i];
        }
      }
      setActiveSection(current);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className={`app-shell theme-${theme}`}>
      {/* Neon Scroll Progress Bar */}
      <div className="scroll-progress-track" aria-hidden="true">
        <div className="scroll-progress-bar" style={{ width: `${scrollPct}%` }} />
      </div>

      {/* Drifting Ambient Aurora & Interactive Particle Constellation */}
      <div className="aurora-layer" aria-hidden="true">
        <div className="aurora-blob blob-1" />
        <div className="aurora-blob blob-2" />
        <div className="aurora-blob blob-3" />
      </div>
      <ParticleCanvas theme={theme} />

      <Navigation theme={theme} onToggleTheme={toggleTheme} activeSection={activeSection} />

      <main className="main-stage">
        <Main />
        <TechMarquee />
        <Expertise />
        <ProjectCarousel />
        <WeatherNetwork />
        <Timeline />
        <Contact onToast={triggerToast} />
      </main>

      <Footer />

      <Analytics />

      {/* Animated Toast Notification */}

      {/* Animated Toast Notification */}
      <div className={`toast-pill ${toast ? 'is-visible' : ''}`} role="status" aria-live="polite">
        <span className="toast-dot" />
        <span>{toast}</span>
      </div>
    </div>
  );
}

export default App;
