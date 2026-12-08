import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { useRouter } from '../router/Router';
import { personalInfo } from '../data/portfolioData';
import HeroCharacter from '../components/HeroCharacter';
import ImmersiveHeroScene from '../components/ImmersiveHeroScene';

export default function WelcomePage() {
  const { navigate } = useRouter();
  const prefersReducedMotion =
    typeof window !== 'undefined' &&
    Boolean(window.matchMedia?.('(prefers-reduced-motion: reduce)').matches);

  const [introSkipped, setIntroSkipped] = useState(prefersReducedMotion);
  const timelineRef = useRef(null);

  useEffect(() => {
    if (introSkipped) {
      return undefined;
    }

    const isMobile = typeof window !== 'undefined' && window.innerWidth <= 768;
    const speedMult = isMobile ? 0.72 : 1;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        defaults: { ease: 'power3.out' },
        onComplete: () => {
          setIntroSkipped(true);
        },
      });
      timelineRef.current = tl;

      // SCENE 01 — Immediate Deep Obsidian Darkness (Zero White Flash)
      tl.set('.welcome-page-root', { opacity: 1 })
        .set('.cinematic-opening-curtain', { opacity: 1, display: 'flex' })
        .set('.opening-monogram-stage', { opacity: 0, scale: 0.92 })
        .set('.opening-progress-fill', { scaleX: 0 })
        .set('.opening-monogram-line', { scaleX: 0 })
        .set('.stage-horizon-rule', { scaleX: 0 })
        .set('.welcome-watermark-gs', { opacity: 0, y: 20 })
        .set('.editorial-index-rail', { opacity: 0, x: -16 })
        .set('.monument-portrait-stage', { opacity: 0, scale: 1.04 })
        .set('.portrait-reveal-container', {
          clipPath: 'polygon(0 100%, 100% 100%, 100% 100%, 0 100%)',
        })
        .set('.editorial-kicker', { y: 16, opacity: 0 })
        .set('.welcome-hero-name', { opacity: 0 })
        .set('.name-letter-inner', { y: '112%' })
        .set('.monument-horizon-grid > *', { y: 22, opacity: 0 })
        .set('.welcome-top-nav', { y: -16, opacity: 0 });

      // SCENE 02 — Brand Identity (GS Monogram Reveal + Controlled Gold Line + Progress)
      tl.to('.opening-monogram-stage', {
        opacity: 1,
        scale: 1,
        duration: 0.45 * speedMult,
      })
        .to(
          '.opening-monogram-line',
          {
            scaleX: 1,
            duration: 0.55 * speedMult,
            ease: 'power3.inOut',
          },
          '-=0.2'
        )
        .to(
          '.opening-progress-fill',
          {
            scaleX: 1,
            duration: 0.65 * speedMult,
            ease: 'power2.inOut',
          },
          '-=0.55'
        )
        .to(
          '.opening-monogram-stage',
          {
            opacity: 0,
            y: -14,
            duration: 0.3 * speedMult,
            ease: 'power2.in',
          },
          '+=0.08'
        )

        // SCENE 03 — Cinematic Build-Up (Dark Curtain Lifts + Architectural Rules + Watermark)
        .to('.cinematic-opening-curtain', {
          opacity: 0,
          duration: 0.72 * speedMult,
          ease: 'power2.inOut',
        })
        .to(
          '.stage-horizon-rule',
          {
            scaleX: 1,
            stagger: 0.08,
            duration: 0.8 * speedMult,
            ease: 'power3.inOut',
          },
          `-=${0.55 * speedMult}`
        )
        .to(
          ['.welcome-watermark-gs', '.editorial-index-rail'],
          {
            opacity: 1,
            y: 0,
            x: 0,
            duration: 0.75 * speedMult,
          },
          `-=${0.6 * speedMult}`
        )

        // SCENE 04 — Dramatic Bottom-to-Top Portrait & Monumental Typography Reveal
        .to(
          '.monument-portrait-stage',
          {
            opacity: 1,
            scale: 1,
            duration: 0.9 * speedMult,
            ease: 'power3.out',
          },
          `-=${0.6 * speedMult}`
        )
        .to(
          '.portrait-reveal-container',
          {
            clipPath: 'polygon(0 0, 100% 0, 100% 100%, 0 100%)',
            duration: 0.95 * speedMult,
            ease: 'power3.inOut',
          },
          `-=${0.85 * speedMult}`
        )
        .to(
          '.editorial-kicker',
          {
            y: 0,
            opacity: 1,
            duration: 0.45 * speedMult,
          },
          `-=${0.55 * speedMult}`
        )
        .to(
          '.welcome-hero-name',
          {
            opacity: 1,
            duration: 0.04,
          },
          `-=${0.42 * speedMult}`
        )
        .to(
          '.name-letter-inner',
          {
            y: '0%',
            duration: 0.78 * speedMult,
            ease: 'power4.out',
          },
          `-=${0.4 * speedMult}`
        )

        // SCENE 05 — Welcome Experience & Interactive Controls Settle
        .to(
          '.monument-horizon-grid > *',
          {
            y: 0,
            opacity: 1,
            stagger: 0.1,
            duration: 0.6 * speedMult,
            ease: 'power3.out',
          },
          `-=${0.38 * speedMult}`
        )
        .to(
          '.welcome-top-nav',
          {
            y: 0,
            opacity: 1,
            duration: 0.5 * speedMult,
          },
          `-=${0.45 * speedMult}`
        );
    });

    return () => ctx.revert();
  }, [introSkipped]);

  const handleSkipIntro = () => {
    if (timelineRef.current) {
      timelineRef.current.progress(1);
    }
    setIntroSkipped(true);
  };

  return (
    <main className="welcome-page-root monument-welcome-root">
      {/* Deep Charcoal Preloader Curtain (GS Monogram + Controlled Gold Line + Progress) */}
      <div className={`cinematic-opening-curtain ${introSkipped ? 'cleared' : ''}`} aria-hidden="true">
        <div className="opening-monogram-stage">
          <div className="opening-monogram-box">
            <span className="opening-monogram-letters">GS</span>
            <span className="opening-monogram-line" />
          </div>
          <span className="opening-monogram-sub">GANTHARUBAN&nbsp;S</span>
          <div className="opening-progress-track">
            <div className="opening-progress-fill" />
          </div>
        </div>
      </div>

      {/* Skip Intro Button */}
      {!introSkipped && (
        <button
          className="welcome-skip-intro-btn"
          onClick={handleSkipIntro}
          aria-label="Skip Intro"
        >
          SKIP INTRO ⏭
        </button>
      )}

      {/* Pure Deep Obsidian Ground (#100e0d, Zero Yellow/White Atmospheric Haze) */}
      <div className="welcome-bg-mesh" aria-hidden="true" />
      <ImmersiveHeroScene />
      <div className="stage-architectural-grid" aria-hidden="true">
        <span className="stage-horizon-rule rule-top" />
        <span className="stage-horizon-rule rule-bottom" />
      </div>
      <div className="welcome-watermark-gs" aria-hidden="true">
        GS
      </div>

      {/* Vertical Left Editorial Index Spine */}
      <div className="editorial-index-rail" aria-hidden="true">
        <span>PORTFOLIO</span>
        <span className="rail-line" />
        <span>GANTHARUBAN&nbsp;S</span>
      </div>

      {/* Minimal Top Bar */}
      <header className="welcome-top-nav">
        <div className="brand-group">
          <span className="brand-initials">GS</span>
          <span className="brand-title">GANTHARUBAN&nbsp;S</span>
        </div>

        <button
          className="welcome-minimal-enter"
          onClick={() => navigate('/explore')}
        >
          <span className="nav-gold-dot" aria-hidden="true" />
          <span>ENTER PORTFOLIO ↗</span>
        </button>
      </header>

      {/* Reimagined Full-Viewport Monumental Asymmetric Composition */}
      <section className="monument-hero-stage">
        {/* Seamless Portrait Anchored Center-Right in Deep Obsidian Shadows */}
        <div className="monument-portrait-stage">
          <HeroCharacter className="hero-portrait-main" variant="welcome" />
        </div>

        {/* Full-Width Interlocking Editorial Typography & Horizon Grid */}
        <div className="monument-foreground-content">
          <div className="monument-title-block">
            <div className="editorial-kicker">
              <span className="live-status-dot" aria-hidden="true" />
              <span>AN INTRODUCTION TO MY WORLD</span>
            </div>

            <h1 className="welcome-hero-name monument-display-name">
              <span className="name-letter-mask">
                <span className="name-letter-inner">GANTHARUBAN&nbsp;S</span>
              </span>
            </h1>
          </div>

          {/* 3-Column Architectural Lower Horizon Bar */}
          <div className="monument-horizon-grid">
            <div className="horizon-col horizon-intro-col">
              <p className="welcome-positioning-line">
                {personalInfo.welcomeRoleLine}
              </p>
              <p className="welcome-manifesto">
                {personalInfo.welcomeIntro}
              </p>
            </div>

            <div className="horizon-col horizon-edu-col">
              <div className="meta-item">
                <span className="meta-kicker">INSTITUTION</span>
                <span className="meta-val">{personalInfo.institution}</span>
              </div>
              <div className="meta-item">
                <span className="meta-kicker">EDUCATION</span>
                <span className="meta-val">{personalInfo.degree}</span>
              </div>
              <div className="meta-item">
                <span className="meta-kicker">ETHOS</span>
                <span className="meta-val">
                  {personalInfo.personalityKeywords.join(' · ')}
                </span>
              </div>
            </div>

            <div className="horizon-col horizon-cta-col">
              <button
                className="explore-world-btn primary-glow magnetic-cta"
                onClick={() => navigate('/explore')}
              >
                <span>ENTER MY WORLD</span>
                <span className="btn-arrow">↗</span>
              </button>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
