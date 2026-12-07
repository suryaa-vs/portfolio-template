import React from 'react';
import SlideReveal from './SlideReveal';
import { InstagramIcon, RadarIcon, TelegramIcon } from './Icons';

const DISTRICTS = [
  'Madurai',
  'Virudhunagar',
  'Tenkasi',
  'Tirunelveli',
  'Thoothukudi',
  'Kanniyakumari',
  'Theni',
  'Sivagangai',
  'Ramanathapuram',
  'Dindigul',
];

const WeatherNetwork: React.FC = () => {
  return (
    <section id="weather-network" className="content-section">
      <div className="section-container">
        <SlideReveal direction="up">
          <div className="weather-banner">
            <div className="radar-bg" aria-hidden="true">
              <div className="radar-ring r1" />
              <div className="radar-ring r2" />
              <div className="radar-ring r3" />
              <div className="radar-sweep" />
            </div>

            <div className="weather-grid">
              <div className="weather-copy">
                <div className="live-pill">
                  <RadarIcon size={16} />
                  <span>03 // COMMUNITY IMPACT &amp; LEADERSHIP</span>
                </div>

                <h2>South Tamil Nadu Weather Network</h2>
                <p>
                  Founded in November 2024 to translate numerical weather models, monsoon
                  dynamics, and heat-stress advisories into clear, bilingual emergency and
                  farmer-focused updates across 10 districts of South Tamil Nadu.
                </p>

                <div className="district-tags">
                  {DISTRICTS.map((d) => (
                    <span key={d} className="district-chip">
                      {d}
                    </span>
                  ))}
                </div>

                <div className="weather-cta-row">
                  <a
                    href="https://www.instagram.com/southtamilnadu_weather/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-instagram"
                  >
                    <InstagramIcon size={18} />
                    <span>Visit Instagram</span>
                  </a>
                  <a
                    href="https://t.me/l_E_6yB6FloxYTE9"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-telegram"
                  >
                    <TelegramIcon size={18} />
                    <span>Join Telegram Community</span>
                  </a>
                </div>
              </div>

              <div className="weather-stats-col">
                <div className="stat-glass-card">
                  <span className="stat-big cyan">12.5K+</span>
                  <span className="stat-title">Instagram Followers</span>
                  <span className="stat-note">Localized daily forecasts &amp; reels</span>
                </div>
                <div className="stat-glass-card">
                  <span className="stat-big emerald">200+</span>
                  <span className="stat-title">Telegram Members</span>
                  <span className="stat-note">Real-time Q&amp;A &amp; rain alerts</span>
                </div>
                <div className="stat-glass-card">
                  <span className="stat-big amber">10 Districts</span>
                  <span className="stat-title">Active Coverage</span>
                  <span className="stat-note">English &amp; Tamil bulletins</span>
                </div>
              </div>
            </div>
          </div>
        </SlideReveal>
      </div>
    </section>
  );
};

export default WeatherNetwork;
