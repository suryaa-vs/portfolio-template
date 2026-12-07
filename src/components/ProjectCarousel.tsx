import React, { useCallback, useEffect, useRef, useState } from 'react';
import weatherPoster from '../assets/images/weather-alert-poster.png';
import slotwisePoster from '../assets/images/slotwise-poster.png';
import taskApiPoster from '../assets/images/task-api-poster.png';
import SlideReveal from './SlideReveal';
import {
  ChevronLeftIcon,
  ChevronRightIcon,
  CloseIcon,
  ExpandIcon,
  ExternalLinkIcon,
  GitHubIcon,
  PauseIcon,
  PlayIcon,
} from './Icons';

interface ProjectItem {
  id: string;
  badge: string;
  accent: 'cyan' | 'emerald' | 'violet';
  title: string;
  subtitle: string;
  poster: string;
  summary: string;
  highlights: string[];
  stack: string[];
  githubUrl: string;
  liveUrl?: string;
}

const PROJECTS: ProjectItem[] = [
  {
    id: 'weather-alert',
    badge: 'PROJECT 01 // LIVE ON RENDER',
    accent: 'cyan',
    title: 'Weather Alert Service',
    subtitle: 'Java 21 • Spring Boot • MySQL • Open-Meteo API',
    poster: weatherPoster,
    summary:
      'Production-deployed regional weather monitoring & heat-stress alerting backend serving Sattur, Kovilpatti, and Tirunelveli with bilingual English/Tamil messages and Telegram alerts.',
    highlights: [
      'Resilient API pipeline: Caffeine Cache, HTTP 429 Retry-After, provider cooldown & stale-data fallback',
      'API-key protection, global exception handling, Flyway migrations & Swagger/OpenAPI docs',
      '100+ automated tests (JUnit 5, Mockito, MockMvc, MockWebServer, H2) + GitHub Actions CI & Aiven MySQL',
    ],
    stack: ['Java 21', 'Spring Boot', 'MySQL', 'Caffeine Cache', 'Flyway', 'JUnit 5', 'Render', 'Aiven'],
    githubUrl: 'https://github.com/suryaa-vs/weather-alert-service',
    liveUrl: 'https://weather-alert-service.onrender.com',
  },
  {
    id: 'slotwise',
    badge: 'PROJECT 02 // CONCURRENCY & SECURITY',
    accent: 'emerald',
    title: 'Slot Wise — Clinic Appointment System',
    subtitle: 'Java 21 • Spring Boot • Spring Security • JWT • Docker',
    poster: slotwisePoster,
    summary:
      'Clinic appointment booking REST API engineered for conflict-free concurrent scheduling, strict role-based security, account lockout protection, and full Dockerized CI.',
    highlights: [
      'JWT authentication & RBAC for ADMIN, STAFF, and PATIENT with login lockout protection',
      'Conflict-free booking using transactions + pessimistic locking & optimistic locking for concurrent updates',
      'Flyway V1–V4 schema migrations, audit trails, Docker Compose smoke tests & MySQL integration CI',
    ],
    stack: ['Java 21', 'Spring Boot', 'Spring Security', 'JWT', 'MySQL', 'Flyway', 'Docker', 'GitHub Actions'],
    githubUrl: 'https://github.com/suryaa-vs/slotwise',
  },
  {
    id: 'task-api',
    badge: 'PROJECT 03 // NODE.JS REST API',
    accent: 'violet',
    title: 'Task Management REST API',
    subtitle: 'Node.js • Express.js • MySQL • mysql2',
    poster: taskApiPoster,
    summary:
      'Clean modular RESTful CRUD backend built with Express.js and MySQL, separating routing, controller logic, and database configuration with SQL-injection-safe parameterized queries.',
    highlights: [
      'Complete CRUD endpoints (POST, GET, PUT, DELETE /tasks) with clean JSON status responses',
      'Strict modular flow: server.js → taskRoutes.js → taskController.js → config/db.js',
      'Parameterized SQL queries via mysql2, input validation, error handling & Postman endpoint verification',
    ],
    stack: ['Node.js', 'Express.js', 'MySQL', 'mysql2', 'REST APIs', 'Postman', 'Git'],
    githubUrl: 'https://github.com/suryaa-vs/task-management-api',
  },
];

const AUTOPLAY_MS = 6500;

const ProjectCarousel: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState<number>(0);
  const [isPlaying, setIsPlaying] = useState<boolean>(true);
  const [isHovered, setIsHovered] = useState<boolean>(false);
  const [progress, setProgress] = useState<number>(0);
  const [lightboxImg, setLightboxImg] = useState<{ src: string; title: string } | null>(null);
  const touchStartX = useRef<number | null>(null);

  const goNext = useCallback(() => {
    setActiveIndex((prev) => (prev + 1) % PROJECTS.length);
    setProgress(0);
  }, []);

  const goPrev = useCallback(() => {
    setActiveIndex((prev) => (prev - 1 + PROJECTS.length) % PROJECTS.length);
    setProgress(0);
  }, []);

  const selectSlide = (idx: number) => {
    setActiveIndex(idx);
    setProgress(0);
  };

  // Autoplay progress ticker
  useEffect(() => {
    if (!isPlaying || isHovered || lightboxImg) return;

    const tickMs = 50;
    const step = (tickMs / AUTOPLAY_MS) * 100;
    const timer = window.setInterval(() => {
      setProgress((prev) => {
        if (prev + step >= 100) {
          setActiveIndex((idx) => (idx + 1) % PROJECTS.length);
          return 0;
        }
        return prev + step;
      });
    }, tickMs);

    return () => window.clearInterval(timer);
  }, [isPlaying, isHovered, lightboxImg]);

  // Keyboard navigation
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && lightboxImg) {
        setLightboxImg(null);
      } else if (!lightboxImg && e.key === 'ArrowRight') {
        goNext();
      } else if (!lightboxImg && e.key === 'ArrowLeft') {
        goPrev();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [goNext, goPrev, lightboxImg]);

  const handleTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e: React.TouchEvent<HTMLDivElement>) => {
    if (touchStartX.current === null) return;
    const delta = e.changedTouches[0].clientX - touchStartX.current;
    if (delta > 50) goPrev();
    if (delta < -50) goNext();
    touchStartX.current = null;
  };

  return (
    <section id="projects" className="content-section">
      <div className="section-container">
        <SlideReveal direction="up">
          <div className="section-header-split">
            <div>
              <span className="section-eyebrow">02 // ARCHITECTURE SHOWCASE</span>
              <h2 className="section-title">Featured Projects</h2>
              <p className="section-desc">
                Swipe, slide, or use arrow keys to explore system architectures. Click any poster
                for full-screen inspection.
              </p>
            </div>

            <div className="carousel-controls">
              <button
                type="button"
                className="ctrl-btn"
                onClick={() => setIsPlaying((p) => !p)}
                aria-label={isPlaying ? 'Pause autoplay' : 'Play autoplay'}
                title={isPlaying ? 'Pause Auto-Slide' : 'Resume Auto-Slide'}
              >
                {isPlaying ? <PauseIcon size={14} /> : <PlayIcon size={14} />}
              </button>
              <button
                type="button"
                className="ctrl-btn"
                onClick={goPrev}
                aria-label="Previous project"
              >
                <ChevronLeftIcon size={19} />
              </button>
              <span className="slide-counter">
                0{activeIndex + 1} / 0{PROJECTS.length}
              </span>
              <button
                type="button"
                className="ctrl-btn"
                onClick={goNext}
                aria-label="Next project"
              >
                <ChevronRightIcon size={19} />
              </button>
            </div>
          </div>
        </SlideReveal>

        <SlideReveal direction="scale" delay={100}>
          <div
            className="carousel-shell"
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
          >
            {/* Animated autoplay bar */}
            <div className="autoplay-bar-track">
              <div
                className={`autoplay-bar-fill accent-${PROJECTS[activeIndex].accent}`}
                style={{ width: `${isPlaying ? progress : 0}%` }}
              />
            </div>

            {/* Horizontal Sliding Viewport */}
            <div className="carousel-viewport">
              <div
                className="carousel-slider"
                style={{ transform: `translateX(-${activeIndex * 100}%)` }}
              >
                {PROJECTS.map((project) => (
                  <article key={project.id} className="project-slide">
                    <div className="project-slide-grid">
                      {/* Architecture Poster */}
                      <div className="project-poster-col">
                        <button
                          type="button"
                          className={`poster-frame accent-${project.accent}`}
                          onClick={() =>
                            setLightboxImg({ src: project.poster, title: project.title })
                          }
                          aria-label={`Inspect ${project.title} architecture poster fullscreen`}
                        >
                          <img
                            src={project.poster}
                            alt={`${project.title} architecture diagram`}
                            className="poster-img"
                          />
                          <span className="poster-zoom-badge">
                            <ExpandIcon size={14} />
                            <span>Zoom Architecture</span>
                          </span>
                        </button>
                      </div>

                      {/* Details */}
                      <div className="project-info-col">
                        <span className={`project-badge accent-${project.accent}`}>
                          {project.badge}
                        </span>
                        <h3 className="project-title">{project.title}</h3>
                        <p className="project-sub">{project.subtitle}</p>
                        <p className="project-summary">{project.summary}</p>

                        <ul className="project-highlights">
                          {project.highlights.map((pt) => (
                            <li key={pt}>{pt}</li>
                          ))}
                        </ul>

                        <div className="skill-chip-wrap">
                          {project.stack.map((tech) => (
                            <span key={tech} className="skill-chip">
                              {tech}
                            </span>
                          ))}
                        </div>

                        <div className="project-links">
                          <a
                            href={project.githubUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="btn-primary-glow compact"
                          >
                            <GitHubIcon size={16} />
                            <span>Source Code</span>
                          </a>
                          {project.liveUrl && (
                            <a
                              href={project.liveUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="btn-secondary-glass compact"
                            >
                              <ExternalLinkIcon size={15} />
                              <span>Live Deployment</span>
                            </a>
                          )}
                        </div>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            </div>

            {/* Thumbnail / Quick-Jump Selector Strip */}
            <div className="carousel-thumbs">
              {PROJECTS.map((project, idx) => (
                <button
                  key={project.id}
                  type="button"
                  onClick={() => selectSlide(idx)}
                  className={`thumb-btn ${idx === activeIndex ? 'is-active' : ''} accent-${project.accent}`}
                >
                  <img src={project.poster} alt="" className="thumb-img" />
                  <div className="thumb-meta">
                    <span className="thumb-num">0{idx + 1}</span>
                    <span className="thumb-title">{project.title}</span>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </SlideReveal>
      </div>

      {/* Fullscreen Architecture Poster Lightbox */}
      {lightboxImg && (
        <div
          className="lightbox-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label={lightboxImg.title}
          onClick={() => setLightboxImg(null)}
        >
          <div className="lightbox-content" onClick={(e) => e.stopPropagation()}>
            <div className="lightbox-header">
              <span>{lightboxImg.title} — System Architecture</span>
              <button
                type="button"
                className="lightbox-close"
                onClick={() => setLightboxImg(null)}
                aria-label="Close fullscreen view"
              >
                <CloseIcon size={20} />
              </button>
            </div>
            <img src={lightboxImg.src} alt={lightboxImg.title} className="lightbox-img" />
          </div>
        </div>
      )}
    </section>
  );
};

export default ProjectCarousel;
