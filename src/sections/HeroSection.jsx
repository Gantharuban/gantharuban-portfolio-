import { useRef } from 'react';
import { personalInfo } from '../data/portfolioData';
import HeroCharacter from '../components/HeroCharacter';
import FloatingVisuals from '../components/FloatingVisuals';

export default function HeroSection({ mode = 'all' }) {
  const heroRef = useRef(null);

  const handleMouseMove = (e) => {
    if (!heroRef.current) return;
    const rect = heroRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    heroRef.current.style.setProperty('--mouse-x', `${x}px`);
    heroRef.current.style.setProperty('--mouse-y', `${y}px`);
  };

  return (
    <section
      className={`hero hero-${mode}`}
      id="home"
      ref={heroRef}
      onMouseMove={handleMouseMove}
    >
      {/* Interactive mouse spotlight glow */}
      <div className="hero-spotlight-glow" />

      <div className="hero-copy">
        <div className="hero-tag">
          <span className="status-dot" />
          <span>
            {mode === 'engineer'
              ? 'THE ENGINEER / VLSI & EMBEDDED'
              : mode === 'creator'
              ? 'THE CREATOR / MEDIA & BRAND'
              : 'MULTIDISCIPLINARY EXPLORER'}
          </span>
        </div>

        <h1 className="hero-title">
          {personalInfo.name.toUpperCase()}
        </h1>

        <p className="hero-positioning">
          {personalInfo.tagline}
        </p>

        <p className="hero-description">
          {personalInfo.supportingIntro}
        </p>

        <div className="hero-cta-group">
          <a className="hero-button primary" href="#projects">
            EXPLORE PROJECTS ↗
          </a>
          <a className="hero-button secondary" href="#experience">
            EXPERIENCE & BRAND ↘
          </a>
          <a className="hero-button outline" href="#contact">
            CONNECT ↗
          </a>
        </div>

        <div className="hero-personality-row">
          <span className="personality-label">MINDSET:</span>
          {personalInfo.personalityKeywords.map((keyword) => (
            <span key={keyword} className="personality-keyword">
              {keyword}
            </span>
          ))}
        </div>
      </div>

      <div className="hero-visual-wrapper">
        <FloatingVisuals />
        <HeroCharacter className="hero-character" variant="hero" />
      </div>

      <div className="hero-footer-bar">
        <div className="hero-footer-left">
          <span>{personalInfo.location.toUpperCase()}</span>
          <span className="dot-sep">·</span>
          <span>{personalInfo.institution.toUpperCase()}</span>
        </div>
        <div className="hero-footer-right">
          <span>PORTFOLIO PERSPECTIVE: {mode.toUpperCase()}</span>
        </div>
      </div>
    </section>
  );
}
