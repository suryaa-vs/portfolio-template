import React, { useEffect, useState } from 'react';
import profileImg from '../assets/images/profile.jpg';
import {
  DownloadIcon,
  GitHubIcon,
  LinkedInIcon,
  MapPinIcon,
} from './Icons';

const ROLES = [
  'Java 21 & Spring Boot Developer',
  'Backend Systems & REST API Engineer',
  'Concurrency, JWT & CI/CD Builder',
  'Weather Network Founder (12.5K+)',
];

const Main: React.FC = () => {
  const [roleIndex, setRoleIndex] = useState<number>(0);
  const [typed, setTyped] = useState<string>('');
  const [deleting, setDeleting] = useState<boolean>(false);

  useEffect(() => {
    const target = ROLES[roleIndex];
    const speed = deleting ? 32 : 58;

    const timer = window.setTimeout(() => {
      if (!deleting) {
        const next = target.slice(0, typed.length + 1);
        setTyped(next);
        if (next === target) {
          window.setTimeout(() => setDeleting(true), 1750);
        }
      } else {
        const next = target.slice(0, typed.length - 1);
        setTyped(next);
        if (next === '') {
          setDeleting(false);
          setRoleIndex((prev) => (prev + 1) % ROLES.length);
        }
      }
    }, speed);

    return () => window.clearTimeout(timer);
  }, [typed, deleting, roleIndex]);

  const scrollToProjects = () => {
    const el = document.getElementById('projects');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="hero" className="hero-section">
      <div className="section-container hero-grid">
        <div className="hero-copy">
          <div className="status-pill">
            <span className="pulse-dot" />
            <span>Open to Associate Software Engineer &amp; Backend Roles</span>
          </div>

          <h1 className="hero-title">
            <span className="hero-greeting">Hi, I&apos;m</span>
            <span className="gradient-text">Suryaa V S</span>
          </h1>

          <div className="typewriter-line" aria-live="polite">
            <span className="code-prompt">&gt;_</span>
            <span>{typed}</span>
            <span className="cursor-blink" />
          </div>

          <p className="hero-summary">
            B.Tech Information Technology graduate (2026) engineering production-ready{' '}
            <strong>Java 21 &amp; Spring Boot</strong> REST APIs with MySQL, Spring Security,
            JWT, pessimistic/optimistic concurrency locking, API resilience, 100+ automated
            tests, and Docker CI/CD pipelines.
          </p>

          <div className="hero-meta">
            <span className="meta-chip">
              <MapPinIcon size={15} /> Chennai, India &bull; Open to Relocation
            </span>
          </div>

          <div className="hero-cta-row">
            <a
              href={`${process.env.PUBLIC_URL}/Suryaa-Resume.pdf`}
              download="Suryaa-Resume.pdf"
              className="btn-primary-glow"
            >
              <DownloadIcon size={17} />
              <span>Download Resume</span>
            </a>

            <button
              type="button"
              onClick={scrollToProjects}
              className="btn-secondary-glass"
            >
              <span>Explore Projects</span>
              <span className="arrow-shift">&rarr;</span>
            </button>

            <div className="hero-socials">
              <a
                href="https://github.com/suryaa-vs"
                target="_blank"
                rel="noopener noreferrer"
                className="social-circle"
                aria-label="GitHub Profile"
              >
                <GitHubIcon size={19} />
              </a>
              <a
                href="https://www.linkedin.com/in/suryaavs"
                target="_blank"
                rel="noopener noreferrer"
                className="social-circle"
                aria-label="LinkedIn Profile"
              >
                <LinkedInIcon size={19} />
              </a>
            </div>
          </div>

          <div className="hero-metrics">
            <div className="metric-box">
              <span className="metric-val">100+</span>
              <span className="metric-label">Automated Tests</span>
            </div>
            <div className="metric-box">
              <span className="metric-val">3</span>
              <span className="metric-label">Backend Systems</span>
            </div>
            <div className="metric-box">
              <span className="metric-val">12.5K+</span>
              <span className="metric-label">Community Reach</span>
            </div>
          </div>
        </div>

        <div className="hero-visual">
          <div className="avatar-stage">
            <div className="orbit-ring ring-outer" />
            <div className="orbit-ring ring-inner" />
            <div className="avatar-glow-frame">
              <img src={profileImg} alt="Suryaa V S" className="avatar-img" />
            </div>

            <div className="floating-badge badge-tl">
              <span className="badge-dot cyan" />
              <span>Java 21 &bull; Spring Boot</span>
            </div>
            <div className="floating-badge badge-br">
              <span className="badge-dot emerald" />
              <span>Docker &bull; GitHub Actions CI</span>
            </div>
            <div className="floating-badge badge-tr">
              <span className="badge-dot amber" />
              <span>JWT &bull; MySQL &bull; Flyway</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Main;
