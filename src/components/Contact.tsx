import React, { useState } from 'react';
import SlideReveal from './SlideReveal';
import {
  CheckIcon,
  CopyIcon,
  GitHubIcon,
  LinkedInIcon,
  MailIcon,
  MapPinIcon,
  PhoneIcon,
  SendIcon,
} from './Icons';

interface ContactProps {
  onToast: (msg: string) => void;
}

const Contact: React.FC<ContactProps> = ({ onToast }) => {
  const [name, setName] = useState<string>('');
  const [email, setEmail] = useState<string>('');
  const [message, setMessage] = useState<string>('');
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [errors, setErrors] = useState<{ name?: boolean; email?: boolean; message?: boolean }>({});

  const copyValue = (key: string, value: string, label: string) => {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(value).catch(() => {});
    }
    setCopiedKey(key);
    onToast(`${label} copied to clipboard!`);
    window.setTimeout(() => setCopiedKey(null), 1800);
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const nextErr = {
      name: name.trim() === '',
      email: email.trim() === '' || !email.includes('@'),
      message: message.trim() === '',
    };
    setErrors(nextErr);

    if (nextErr.name || nextErr.email || nextErr.message) {
      onToast('Please fill in your name, a valid email, and message.');
      return;
    }

    const subject = encodeURIComponent(`Portfolio Inquiry from ${name.trim()}`);
    const body = encodeURIComponent(
      `Name: ${name.trim()}
Email: ${email.trim()}

Message:
${message.trim()}`
    );
    window.location.href = `mailto:suryaavs.tn@gmail.com?subject=${subject}&body=${body}`;
    onToast('Opening your email client to send the message!');
  };

  return (
    <section id="contact" className="content-section">
      <div className="section-container">
        <SlideReveal direction="up">
          <div className="section-header">
            <span className="section-eyebrow">05 // LET&apos;S CONNECT</span>
            <h2 className="section-title">Get In Touch</h2>
            <p className="section-desc">
              Hiring for Java Backend Developer or Associate Software Engineer roles? Click any
              card to copy instantly or send a direct message below.
            </p>
          </div>
        </SlideReveal>

        <div className="contact-grid">
          <SlideReveal direction="left" delay={80}>
            <div className="contact-cards">
              <button
                type="button"
                className="contact-info-card"
                onClick={() => copyValue('email', 'suryaavs.tn@gmail.com', 'Email')}
              >
                <div className="contact-icon cyan">
                  <MailIcon size={19} />
                </div>
                <div className="contact-text">
                  <span className="contact-label">Email</span>
                  <span className="contact-val">suryaavs.tn@gmail.com</span>
                </div>
                <span className="copy-pill">
                  {copiedKey === 'email' ? <CheckIcon size={15} /> : <CopyIcon size={15} />}
                </span>
              </button>

              <button
                type="button"
                className="contact-info-card"
                onClick={() => copyValue('phone', '+91-9092459513', 'Phone number')}
              >
                <div className="contact-icon emerald">
                  <PhoneIcon size={19} />
                </div>
                <div className="contact-text">
                  <span className="contact-label">Phone</span>
                  <span className="contact-val">+91-9092459513</span>
                </div>
                <span className="copy-pill">
                  {copiedKey === 'phone' ? <CheckIcon size={15} /> : <CopyIcon size={15} />}
                </span>
              </button>

              <div className="contact-info-card static-card">
                <div className="contact-icon amber">
                  <MapPinIcon size={19} />
                </div>
                <div className="contact-text">
                  <span className="contact-label">Location</span>
                  <span className="contact-val">Chennai, India &bull; Open to Relocation</span>
                </div>
              </div>

              <div className="contact-social-row">
                <a
                  href="https://github.com/suryaa-vs"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="contact-social-tile"
                >
                  <GitHubIcon size={19} />
                  <span>github.com/suryaa-vs</span>
                </a>
                <a
                  href="https://www.linkedin.com/in/suryaavs"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="contact-social-tile"
                >
                  <LinkedInIcon size={19} />
                  <span>linkedin.com/in/suryaavs</span>
                </a>
              </div>
            </div>
          </SlideReveal>

          <SlideReveal direction="right" delay={140}>
            <form className="contact-form-card" onSubmit={handleSubmit} noValidate>
              <div className="form-row-2">
                <label className="field-group">
                  <span>Your Name</span>
                  <input
                    type="text"
                    placeholder="Recruiter / Team Name"
                    value={name}
                    onChange={(e) => {
                      setName(e.target.value);
                      if (errors.name) setErrors((prev) => ({ ...prev, name: false }));
                    }}
                    className={errors.name ? 'has-error' : ''}
                  />
                </label>

                <label className="field-group">
                  <span>Email Address</span>
                  <input
                    type="email"
                    placeholder="you@company.com"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (errors.email) setErrors((prev) => ({ ...prev, email: false }));
                    }}
                    className={errors.email ? 'has-error' : ''}
                  />
                </label>
              </div>

              <label className="field-group">
                <span>Message</span>
                <textarea
                  rows={5}
                  placeholder="Tell me about the role, team, or collaboration..."
                  value={message}
                  onChange={(e) => {
                    setMessage(e.target.value);
                    if (errors.message) setErrors((prev) => ({ ...prev, message: false }));
                  }}
                  className={errors.message ? 'has-error' : ''}
                />
              </label>

              <button type="submit" className="btn-primary-glow full-width">
                <SendIcon size={16} />
                <span>Send Message</span>
              </button>
            </form>
          </SlideReveal>
        </div>
      </div>
    </section>
  );
};

export default Contact;
