import React from 'react';
import SlideReveal from './SlideReveal';
import { BriefcaseIcon, GraduationCapIcon } from './Icons';

interface TimelineEntry {
  period: string;
  role: string;
  org: string;
  location: string;
  type: 'work' | 'edu';
  details: string[];
}

const ENTRIES: TimelineEntry[] = [
  {
    period: 'Nov 2024 – Present',
    role: 'Founder & Network Coordinator',
    org: 'South Tamil Nadu Weather Network',
    location: 'Sattur, Tamil Nadu',
    type: 'work',
    details: [
      'Founded and coordinate a regional weather network with 12.5K+ Instagram followers and a 200+ member Telegram community.',
      'Deliver real-time weather forecasts, cyclone/heat precautions, and farmer-focused advisories in clear English & Tamil.',
    ],
  },
  {
    period: 'May 2024 – Jun 2024',
    role: 'Web Development Intern',
    org: 'Techvolt Software Limited',
    location: 'Coimbatore, India',
    type: 'work',
    details: [
      'Completed an intensive one-month web development internship building and updating responsive web pages.',
      'Worked hands-on with HTML5, CSS3, JavaScript, and PHP backend modules.',
    ],
  },
  {
    period: 'Sep 2022 – May 2026',
    role: 'B.Tech — Information Technology',
    org: 'Kalasalingam Academy of Research and Education',
    location: 'Krishnankoil, Tamil Nadu',
    type: 'edu',
    details: [
      'Graduated with CGPA: 7.4 / 10 (no standing arrears).',
      'Specialized in Java Full Stack development, relational databases, REST API engineering, and automated software testing.',
    ],
  },
];

const Timeline: React.FC = () => {
  return (
    <section id="history" className="content-section">
      <div className="section-container">
        <SlideReveal direction="up">
          <div className="section-header">
            <span className="section-eyebrow">04 // CAREER &amp; ACADEMICS</span>
            <h2 className="section-title">Education &amp; Experience</h2>
            <p className="section-desc">
              Combining formal engineering foundations with real-world internships and grassroots
              community leadership.
            </p>
          </div>
        </SlideReveal>

        <div className="timeline-wrap">
          <div className="timeline-spine" aria-hidden="true" />

          {ENTRIES.map((entry, idx) => {
            const isLeft = idx % 2 === 0;
            return (
              <div
                key={entry.role}
                className={`timeline-row ${isLeft ? 'row-left' : 'row-right'}`}
              >
                <div className={`timeline-node ${entry.type}`}>
                  {entry.type === 'work' ? (
                    <BriefcaseIcon size={17} />
                  ) : (
                    <GraduationCapIcon size={18} />
                  )}
                </div>

                <SlideReveal
                  direction={isLeft ? 'left' : 'right'}
                  delay={idx * 120}
                  className="timeline-card-slot"
                >
                  <div className="timeline-card">
                    <div className="timeline-top">
                      <span className="timeline-period">{entry.period}</span>
                      <span className="timeline-loc">{entry.location}</span>
                    </div>
                    <h3>{entry.role}</h3>
                    <h4>{entry.org}</h4>
                    <ul>
                      {entry.details.map((line) => (
                        <li key={line}>{line}</li>
                      ))}
                    </ul>
                  </div>
                </SlideReveal>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Timeline;
