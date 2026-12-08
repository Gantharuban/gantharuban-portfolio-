import { useEffect, useState } from 'react';
import gsap from 'gsap';
import { useRouter } from '../router/Router';

export default function IdentitySelectionPage() {
  const { navigate } = useRouter();
  const [hoveredSide, setHoveredSide] = useState(null); // 'engineer' | 'creator' | null

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
    const ctx = gsap.context(() => {
      gsap.from('.identity-header', {
        y: -18,
        opacity: 0,
        duration: 0.55,
        ease: 'power3.out',
      });
      gsap.from('.split-intro-banner > *', {
        y: 20,
        opacity: 0,
        duration: 0.65,
        stagger: 0.08,
        ease: 'power3.out',
      });
      gsap.from('.split-hemisphere', {
        y: 30,
        opacity: 0,
        duration: 0.8,
        stagger: 0.14,
        ease: 'power3.out',
        delay: 0.12,
      });
    });

    return () => ctx.revert();
  }, []);

  return (
    <main className="identity-page-root split-stage-page">
      <div className="identity-bg-mesh" aria-hidden="true" />
      <div className="gold-glow selection-glow-1" aria-hidden="true" />
      <div className="red-glow selection-glow-2" aria-hidden="true" />

      {/* Top Breadcrumb Header */}
      <header className="identity-header">
        <button className="back-link-btn" onClick={() => navigate('/')}>
          ← RETURN TO WELCOME
        </button>
        <div className="identity-header-brand">
          <span className="exp-brand-logo">GS</span>
          <span className="identity-header-tag">CHOOSE YOUR PERSPECTIVE</span>
        </div>
      </header>

      <div className="split-selection-shell">
        <div className="split-intro-banner">
          <span className="selection-eyebrow">TWO DISTINCT DIMENSIONS · ONE MULTIDISCIPLINARY IDENTITY</span>
          <h1 className="selection-main-heading">CHOOSE A PORTFOLIO EXPERIENCE</h1>
        </div>

        {/* Pure Dual Split Stage: ENGINEER vs CREATOR */}
        <div className={`split-dual-stage ${hoveredSide ? `focus-${hoveredSide}` : ''}`}>
          {/* HEMISPHERE 01 — ENGINEER */}
          <article
            className="split-hemisphere hemisphere-engineer"
            onMouseEnter={() => setHoveredSide('engineer')}
            onMouseLeave={() => setHoveredSide(null)}
            onClick={() => navigate('/technical')}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => e.key === 'Enter' && navigate('/technical')}
          >
            <div className="hemisphere-bg-circuit" aria-hidden="true" />

            <div className="hemisphere-inner">
              <div className="hemisphere-top-row">
                <span className="hemisphere-index">01</span>
                <span className="hemisphere-kicker tech-kicker">VLSI · EMBEDDED · AI</span>
              </div>

              <div className="hemisphere-motif">
                <svg viewBox="0 0 220 84" fill="none" className="circuit-motif-svg">
                  <rect x="14" y="14" width="54" height="54" rx="4" stroke="#c69b51" strokeWidth="1.4" fill="rgba(23,19,16,0.9)" />
                  <rect x="24" y="24" width="34" height="34" rx="2" stroke="rgba(234,208,156,0.45)" strokeWidth="1" strokeDasharray="3 2" />
                  <path d="M68 32 H132 L152 52 H206" stroke="#ead09c" strokeWidth="1.4" />
                  <path d="M68 50 H112 V70 H178" stroke="rgba(198,155,81,0.55)" strokeWidth="1.2" strokeDasharray="4 3" />
                  <circle cx="132" cy="32" r="3.5" fill="#c69b51" />
                  <circle cx="206" cy="52" r="3.5" fill="#8d2929" />
                  <text x="41" y="45" fill="#ead09c" fontSize="10" fontWeight="700" textAnchor="middle">RV32I</text>
                </svg>
              </div>

              <div className="hemisphere-body">
                <h2 className="hemisphere-title">ENGINEER</h2>
                <p className="hemisphere-lead">
                  VLSI Engineering, Custom 32-bit RISC-V Verilog RTL &amp; Verilator Verification, Robotics, and Applied Machine Learning Research.
                </p>

                <ul className="hemisphere-specs">
                  <li><span>01</span> 6 Detailed Hardware &amp; AI Case Studies</li>
                  <li><span>02</span> RV32I Processor &amp; TERRAGUARD-X Robotics</li>
                  <li><span>03</span> IEEE ICSES 2026 Audio Captioning Co-Author</li>
                  <li><span>04</span> Microchip Virtual Internship &amp; DVPL Experience</li>
                </ul>
              </div>

              <div className="hemisphere-action-row">
                <span className="hemisphere-cta eng-cta">
                  ENTER ENGINEER PORTFOLIO <span className="arrow">↗</span>
                </span>
              </div>
            </div>
          </article>

          <div className="split-divider-rail" aria-hidden="true">
            <span className="divider-node">&times;</span>
          </div>

          {/* HEMISPHERE 02 — CREATOR */}
          <article
            className="split-hemisphere hemisphere-creator"
            onMouseEnter={() => setHoveredSide('creator')}
            onMouseLeave={() => setHoveredSide(null)}
            onClick={() => navigate('/creative')}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => e.key === 'Enter' && navigate('/creative')}
          >
            <div className="hemisphere-bg-darkroom" aria-hidden="true" />

            <div className="hemisphere-inner">
              <div className="hemisphere-top-row">
                <span className="hemisphere-index">02</span>
                <span className="hemisphere-kicker cine-kicker">MEDIA · BRAND · EVENTS</span>
              </div>

              <div className="hemisphere-motif">
                <svg viewBox="0 0 220 84" fill="none" className="cine-motif-svg">
                  <rect x="25" y="14" width="170" height="54" rx="2" stroke="#c69b51" strokeWidth="1.4" fill="rgba(20,14,12,0.85)" />
                  <line x1="25" y1="32" x2="195" y2="32" stroke="rgba(198,155,81,0.22)" />
                  <line x1="25" y1="50" x2="195" y2="50" stroke="rgba(198,155,81,0.22)" />
                  <line x1="82" y1="14" x2="82" y2="68" stroke="rgba(198,155,81,0.22)" />
                  <line x1="138" y1="14" x2="138" y2="68" stroke="rgba(198,155,81,0.22)" />
                  <circle cx="110" cy="41" r="10" stroke="#ead09c" strokeWidth="1.2" />
                  <text x="110" y="80" fill="#ead09c" fontSize="7.5" letterSpacing="2" textAnchor="middle">VISUAL COMPOSITION &amp; STORY</text>
                </svg>
              </div>

              <div className="hemisphere-body">
                <h2 className="hemisphere-title">CREATOR</h2>
                <p className="hemisphere-lead">
                  Cinematography, CapCut Video Editing, Graphic Design, RYZEN DYNAMICS Brand Identity, Campus TV, and Event Coordination.
                </p>

                <ul className="hemisphere-specs">
                  <li><span>01</span> Graphic Design (Canva, Photoshop) &amp; CapCut Editing</li>
                  <li><span>02</span> RYZEN DYNAMICS Brand Associate &amp; Ryzo Mascot</li>
                  <li><span>03</span> Campus TV Event Coordinator</li>
                  <li><span>04</span> 100+ Events Across Coordination &amp; Media</li>
                </ul>
              </div>

              <div className="hemisphere-action-row">
                <span className="hemisphere-cta cine-cta">
                  ENTER CREATOR PORTFOLIO <span className="arrow">↗</span>
                </span>
              </div>
            </div>
          </article>
        </div>
      </div>
    </main>
  );
}
