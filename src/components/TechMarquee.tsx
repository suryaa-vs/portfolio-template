import React from 'react';

const ROW_ONE = [
  'Java 21',
  'Spring Boot',
  'Spring Security',
  'JWT Auth',
  'Spring Data JPA',
  'Hibernate',
  'REST APIs',
  'MySQL',
  'Flyway Migrations',
  'Caffeine Cache',
  'Node.js',
  'Express.js',
];

const ROW_TWO = [
  'JUnit 5',
  'Mockito',
  'MockMvc',
  'MockWebServer',
  'Docker',
  'Docker Compose',
  'GitHub Actions CI',
  'Swagger / OpenAPI',
  'Postman',
  'Render & Aiven',
  'Pessimistic Locking',
  'Git & GitHub',
];

const TechMarquee: React.FC = () => {
  return (
    <div className="marquee-band" aria-label="Technology Stack">
      <div className="marquee-track track-left">
        {[...ROW_ONE, ...ROW_ONE].map((item, idx) => (
          <span key={`r1-${idx}`} className="marquee-pill cyan-pill">
            <span className="pill-spark" />
            {item}
          </span>
        ))}
      </div>
      <div className="marquee-track track-right">
        {[...ROW_TWO, ...ROW_TWO].map((item, idx) => (
          <span key={`r2-${idx}`} className="marquee-pill violet-pill">
            <span className="pill-spark" />
            {item}
          </span>
        ))}
      </div>
    </div>
  );
};

export default TechMarquee;
