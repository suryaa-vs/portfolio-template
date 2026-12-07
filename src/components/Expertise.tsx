import React from 'react';
import SlideReveal from './SlideReveal';
import SpotlightCard from './SpotlightCard';
import { DatabaseIcon, ServerIcon, ShieldCheckIcon } from './Icons';

interface SkillColumn {
  title: string;
  subtitle: string;
  description: string;
  accent: string;
  badgeClass: string;
  icon: React.ReactNode;
  skills: string[];
}

const COLUMNS: SkillColumn[] = [
  {
    title: 'Backend Engineering',
    subtitle: 'Resilient RESTful Microservices',
    description:
      'Designing clean layered REST APIs with Java 21, Spring Boot, and Node.js—backed by Spring Security, JWT RBAC, rate-limit fallbacks, and centralized error handling.',
    accent: 'rgba(56, 189, 248, 0.25)',
    badgeClass: 'cyan',
    icon: <ServerIcon size={26} />,
    skills: [
      'Java 21',
      'Spring Boot',
      'Spring Security',
      'JWT',
      'REST APIs',
      'Node.js',
      'Express.js',
      'Maven',
    ],
  },
  {
    title: 'Database & Concurrency',
    subtitle: 'Schema Integrity & Locking',
    description:
      'Modeling relational schemas in MySQL with Flyway versioned migrations, JPA/Hibernate persistence, transactional pessimistic locking, and optimistic concurrency control.',
    accent: 'rgba(52, 211, 153, 0.25)',
    badgeClass: 'emerald',
    icon: <DatabaseIcon size={26} />,
    skills: [
      'MySQL',
      'H2',
      'SQL',
      'Spring Data JPA',
      'Hibernate',
      'Flyway',
      'Database Design',
      'Caffeine Cache',
    ],
  },
  {
    title: 'Testing & DevOps CI/CD',
    subtitle: 'Automated Quality & Cloud Delivery',
    description:
      'Shipping with confidence through 100+ unit & integration tests, Docker Compose smoke tests, Swagger/OpenAPI docs, GitHub Actions workflows, and Render/Aiven deployments.',
    accent: 'rgba(167, 139, 250, 0.25)',
    badgeClass: 'violet',
    icon: <ShieldCheckIcon size={26} />,
    skills: [
      'JUnit 5',
      'Mockito',
      'MockMvc',
      'MockWebServer',
      'Docker',
      'Docker Compose',
      'GitHub Actions',
      'Swagger / OpenAPI',
      'Postman',
      'Render',
    ],
  },
];

const Expertise: React.FC = () => {
  return (
    <section id="expertise" className="content-section">
      <div className="section-container">
        <SlideReveal direction="up">
          <div className="section-header">
            <span className="section-eyebrow">01 // CORE CAPABILITIES</span>
            <h2 className="section-title">Technical Expertise</h2>
            <p className="section-desc">
              Production-minded backend engineering focused on security, concurrency safety,
              automated testing, and reliable cloud delivery.
            </p>
          </div>
        </SlideReveal>

        <div className="expertise-grid">
          {COLUMNS.map((col, idx) => (
            <SlideReveal key={col.title} direction="up" delay={idx * 120}>
              <SpotlightCard accent={col.accent} className="expertise-card">
                <div className={`expertise-icon ${col.badgeClass}`}>{col.icon}</div>
                <span className={`expertise-sub ${col.badgeClass}`}>{col.subtitle}</span>
                <h3>{col.title}</h3>
                <p>{col.description}</p>
                <div className="skill-chip-wrap">
                  {col.skills.map((skill) => (
                    <span key={skill} className="skill-chip">
                      {skill}
                    </span>
                  ))}
                </div>
              </SpotlightCard>
            </SlideReveal>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Expertise;
