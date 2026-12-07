import React from 'react';
import { ArrowUpIcon, GitHubIcon, InstagramIcon, LinkedInIcon } from './Icons';

const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="site-footer">
      <div className="section-container footer-inner">
        <div className="footer-left">
          <span className="brand-code">suryaa.dev</span>
          <p>&copy; {new Date().getFullYear()} Suryaa V S. Engineered with React &amp; TypeScript.</p>
        </div>

        <div className="footer-right">
          <a
            href="https://github.com/suryaa-vs"
            target="_blank"
            rel="noopener noreferrer"
            className="social-circle small"
            aria-label="GitHub"
          >
            <GitHubIcon size={17} />
          </a>
          <a
            href="https://www.linkedin.com/in/suryaavs"
            target="_blank"
            rel="noopener noreferrer"
            className="social-circle small"
            aria-label="LinkedIn"
          >
            <LinkedInIcon size={17} />
          </a>
          <a
            href="https://www.instagram.com/southtamilnadu_weather/"
            target="_blank"
            rel="noopener noreferrer"
            className="social-circle small"
            aria-label="Instagram"
          >
            <InstagramIcon size={17} />
          </a>
          <button
            type="button"
            className="back-to-top"
            onClick={scrollToTop}
            aria-label="Back to top"
            title="Back to top"
          >
            <ArrowUpIcon size={17} />
          </button>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
