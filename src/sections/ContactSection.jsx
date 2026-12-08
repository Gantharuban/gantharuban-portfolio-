import { useState } from 'react';
import SectionHeading from '../components/SectionHeading';
import { personalInfo } from '../data/portfolioData';

export default function ContactSection() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(personalInfo.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2400);
    }
  };

  return (
    <section className="content-section contact-section reveal" id="contact">
      <SectionHeading
        number="10"
        label="INITIATE CONTACT"
        title={
          <>
            Have a project or collaboration?
            <br />
            <span>Let&apos;s build something exceptional.</span>
          </>
        }
        subtitle="Open to connecting with VLSI engineers, robotics builders, creative directors, startup founders, and mentors."
      />

      {/* Clean Editorial Closing Slate (No Corner Brackets) */}
      <div className="contact-cinema-slate">
        <div className="contact-slate-grid">
          <div className="contact-info-col">
            <span className="contact-kicker">DIRECT CHANNELS</span>
            <h3 className="contact-name">Gantharuban&nbsp;S</h3>
            <p className="contact-subline">{personalInfo.tagline}</p>

            <div className="contact-spec-rows">
              <div className="c-spec-row">
                <span>INSTITUTION</span>
                <strong>{personalInfo.institution}</strong>
              </div>
              <div className="c-spec-row">
                <span>DIRECT EMAIL</span>
                <strong>{personalInfo.email}</strong>
              </div>
              <div className="c-spec-row">
                <span>LINKEDIN</span>
                <strong>linkedin.com/in/gantharuban-s-8b917332b</strong>
              </div>
            </div>

            <div className="contact-direct-actions">
              <a
                href={`mailto:${personalInfo.email}`}
                className="contact-action-btn primary"
              >
                SEND DIRECT EMAIL ↗
              </a>

              <button
                onClick={handleCopyEmail}
                className={`contact-action-btn copy-btn ${copied ? 'copied' : ''}`}
              >
                {copied ? '✓ COPIED ADDRESS' : 'COPY EMAIL 📋'}
              </button>

              <a
                href={personalInfo.linkedin}
                target="_blank"
                rel="noreferrer"
                className="contact-action-btn linkedin"
              >
                LINKEDIN PROFILE ↗
              </a>
            </div>
          </div>

          <div className="contact-card-editorial">
            <div className="editorial-inner-box">
              <span className="editorial-quote-mark">“</span>
              <p className="editorial-quote-text">
                Curiosity, experimentation, and versatility guide every system I engineer and every story I frame. Whether it involves Verilog processor verification, robotics prototyping, or visual storytelling and brand development, I welcome meaningful collaborations.
              </p>
              <span className="quote-author">— GANTHARUBAN&nbsp;S</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
