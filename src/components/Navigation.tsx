import React, { useEffect, useState } from 'react';
import { CloseIcon, MenuIcon, MoonIcon, SunIcon } from './Icons';

interface NavigationProps {
  theme: 'dark' | 'light';
  onToggleTheme: () => void;
  activeSection: string;
}

const NAV_ITEMS = [
  { label: 'Home', id: 'hero' },
  { label: 'Expertise', id: 'expertise' },
  { label: 'Projects', id: 'projects' },
  { label: 'Weather Net', id: 'weather-network' },
  { label: 'Journey', id: 'history' },
  { label: 'Contact', id: 'contact' },
];

const Navigation: React.FC<NavigationProps> = ({ theme, onToggleTheme, activeSection }) => {
  const [scrolled, setScrolled] = useState<boolean>(false);
  const [mobileOpen, setMobileOpen] = useState<boolean>(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 28);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollTo = (id: string) => {
    setMobileOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <header className={`glass-nav-wrap ${scrolled ? 'is-scrolled' : ''}`}>
      <nav className="glass-nav" aria-label="Primary Navigation">
        <button
          type="button"
          className="nav-brand"
          onClick={() => scrollTo('hero')}
          aria-label="Scroll to top"
        >
          <span className="brand-dot" />
          <span className="brand-code">suryaa.dev</span>
        </button>

        <ul className="nav-links">
          {NAV_ITEMS.map((item) => (
            <li key={item.id}>
              <button
                type="button"
                className={`nav-link-btn ${activeSection === item.id ? 'is-active' : ''}`}
                onClick={() => scrollTo(item.id)}
              >
                {item.label}
              </button>
            </li>
          ))}
        </ul>

        <div className="nav-actions">
          <button
            type="button"
            className="icon-pill-btn"
            onClick={onToggleTheme}
            aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            title={theme === 'dark' ? 'Light Mode' : 'Dark Mode'}
          >
            {theme === 'dark' ? <SunIcon size={17} /> : <MoonIcon size={17} />}
          </button>

          <a
            href={`${process.env.PUBLIC_URL}/Suryaa-Resume.pdf`}
            download="Suryaa-Resume.pdf"
            className="nav-resume-cta"
          >
            Resume
          </a>

          <button
            type="button"
            className="icon-pill-btn mobile-toggle"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Toggle Menu"
          >
            {mobileOpen ? <CloseIcon size={20} /> : <MenuIcon size={20} />}
          </button>
        </div>
      </nav>

      <div className={`mobile-drawer ${mobileOpen ? 'is-open' : ''}`}>
        {NAV_ITEMS.map((item) => (
          <button
            key={item.id}
            type="button"
            className={`mobile-link ${activeSection === item.id ? 'is-active' : ''}`}
            onClick={() => scrollTo(item.id)}
          >
            {item.label}
          </button>
        ))}
        <a
          href={`${process.env.PUBLIC_URL}/Suryaa-Resume.pdf`}
          download="Suryaa-Resume.pdf"
          className="mobile-resume-btn"
          onClick={() => setMobileOpen(false)}
        >
          Download Resume PDF
        </a>
      </div>
    </header>
  );
};

export default Navigation;
