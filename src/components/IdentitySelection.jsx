import { useEffect } from 'react';
import gsap from 'gsap';

export default function IdentitySelection({ onSelect, onBackHome }) {
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.identity-content > *', {
        y: 30,
        opacity: 0,
        duration: 0.7,
        stagger: 0.1,
        ease: 'power3.out',
      });
    });
    return () => ctx.revert();
  }, []);

  return (
    <main className="identity-screen">
      <div className="gold-glow" />
      <div className="red-glow" />

      <div className="identity-content">
        <p className="section-label">A MULTIDISCIPLINARY PERSPECTIVE</p>

        <h1 className="identity-headline">WHICH PERSPECTIVE WOULD YOU LIKE TO EXPLORE?</h1>

        <p className="identity-description">
          I am an individual who explores both technical engineering frontiers and creative media disciplines. Choose a focused lens or explore the complete unified portfolio.
        </p>

        <div className="identity-cards-three">
          {/* Card 1: Technical */}
          <button
            className="identity-choice identity-tech"
            onClick={() => onSelect('engineer')}
          >
            <span className="identity-number">01</span>
            <div className="choice-badge">ENGINEERING FOCUS</div>
            <span className="identity-title">THE ENGINEER</span>
            <span className="identity-subtitle">
              VLSI · RISC-V Processor Design · Embedded Systems · Robotics · AI
            </span>
            <p className="identity-brief">
              Custom CPU architecture, Verilator verification, ESP32 robotics prototypes, and semiconductor research.
            </p>
            <span className="identity-arrow">EXPLORE TECHNICAL WORK ↗</span>
          </button>

          {/* Card 2: Creative */}
          <button
            className="identity-choice identity-creative"
            onClick={() => onSelect('creator')}
          >
            <span className="identity-number">02</span>
            <div className="choice-badge creative-pill">CREATIVE FOCUS</div>
            <span className="identity-title">THE CREATOR</span>
            <span className="identity-subtitle">
              Cinematography · Video Editing · Brand Design · Event Leadership
            </span>
            <p className="identity-brief">
              Visual storytelling, CapCut post-production, RYZEN DYNAMICS brand strategy, and Campus TV coverage.
            </p>
            <span className="identity-arrow">EXPLORE CREATIVE WORK ↗</span>
          </button>

          {/* Card 3: Complete Unified Portfolio */}
          <button
            className="identity-choice identity-unified"
            onClick={() => onSelect('all')}
          >
            <span className="identity-number">03</span>
            <div className="choice-badge unified-pill">UNIFIED EXPERIENCE</div>
            <span className="identity-title">COMPLETE PORTFOLIO</span>
            <span className="identity-subtitle">
              The Full Multidisciplinary Journey
            </span>
            <p className="identity-brief">
              Experience all dimensions seamlessly in one cohesive, cinematic narrative with full cross-domain navigation.
            </p>
            <span className="identity-arrow">EXPLORE EVERYTHING ↗</span>
          </button>
        </div>

        <div className="identity-back-row">
          <button className="back-home-btn" onClick={onBackHome}>
            ← RETURN TO WELCOME SCREEN
          </button>
        </div>
      </div>
    </main>
  );
}
