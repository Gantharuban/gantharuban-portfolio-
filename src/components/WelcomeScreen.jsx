import { useEffect } from 'react';
import gsap from 'gsap';
import { personalInfo } from '../data/portfolioData';
import HeroCharacter from './HeroCharacter';
import FloatingVisuals from './FloatingVisuals';

export default function WelcomeScreen({ onEnter, onSelectMode }) {
  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

      tl.from('.welcome-nav', {
        y: -30,
        opacity: 0,
        duration: 0.8,
      })
        .from(
          '.welcome-copy > *',
          {
            y: 40,
            opacity: 0,
            duration: 0.8,
            stagger: 0.1,
          },
          '-=0.4'
        )
        .from(
          '.welcome-visual',
          {
            scale: 0.96,
            opacity: 0,
            duration: 1.1,
          },
          '-=0.7'
        );
    });

    return () => ctx.revert();
  }, []);

  return (
    <main className="welcome-screen">
      <div className="welcome-background" />
      <div className="gold-glow" />
      <div className="red-glow" />
      <div className="welcome-grain" />

      {/* Top Welcome Nav */}
      <nav className="welcome-nav">
        <div className="logo-group">
          <span className="logo">GS.</span>
          <span className="logo-sub">GANTHARUBAN S</span>
        </div>

        <div className="welcome-nav-actions">
          <button className="welcome-direct-btn" onClick={() => onSelectMode('engineer')}>
            TECHNICAL FOCUS ↗
          </button>
          <button className="welcome-direct-btn" onClick={() => onSelectMode('creator')}>
            CREATIVE FOCUS ↗
          </button>
          <button className="welcome-contact" onClick={onEnter}>
            EXPLORE PORTFOLIO ↗
          </button>
        </div>
      </nav>

      {/* Main Welcome Hero */}
      <section className="welcome-hero" id="home">
        <div className="welcome-copy">
          <div className="welcome-tag">
            <span className="status-dot" />
            <span>ELECTRONICS &times; CREATIVE EXPLORATION</span>
          </div>

          <h1 className="welcome-name">{personalInfo.name.toUpperCase()}</h1>

          <p className="welcome-description">
            An engineer by education.
            <br />
            A creator by instinct.
          </p>

          <p className="welcome-intro">
            {personalInfo.supportingIntro}
          </p>

          <div className="welcome-actions">
            <button className="welcome-button" onClick={onEnter}>
              ENTER COMPLETE PORTFOLIO <span>↗</span>
            </button>
            <button
              className="welcome-secondary-btn"
              onClick={() => onSelectMode('selection')}
            >
              CHOOSE IDENTITY PERSPECTIVE ↘
            </button>
          </div>

          <div className="welcome-meta">
            <div className="meta-pill">
              <span className="meta-dot" />
              <span>{personalInfo.location.toUpperCase()}</span>
            </div>
            <div className="meta-pill">
              <span className="meta-dot red" />
              <span>{personalInfo.degree.toUpperCase()}</span>
            </div>
            <div className="meta-pill">
              <span className="meta-dot" />
              <span>{personalInfo.institution.toUpperCase()}</span>
            </div>
          </div>
        </div>

        <div className="welcome-visual">
          <FloatingVisuals />
          <HeroCharacter className="welcome-character" variant="welcome" />
        </div>
      </section>
    </main>
  );
}
