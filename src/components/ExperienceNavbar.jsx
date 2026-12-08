import { useState, useEffect } from 'react';
import { useRouter } from '../router/Router';

export default function ExperienceNavbar({
  experienceTitle = 'PORTFOLIO',
  sectionLinks = [],
  activeSection = '',
}) {
  const { path, navigate } = useRouter();
  const [scrolled, setScrolled] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 30);
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(docHeight > 0 ? Math.min(1, Math.max(0, window.scrollY / docHeight)) : 0);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleScrollTo = (id) => {
    setMobileOpen(false);
    const element = document.getElementById(id);
    if (element) {
      const topOffset = 85;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - topOffset;
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth',
      });
    }
  };

  return (
    <header className={`experience-navbar ${scrolled ? 'is-scrolled' : ''}`}>
      <div className="exp-nav-container">
        {/* Left: Brand & Experience Title */}
        <div className="exp-nav-left">
          <button
            className="exp-brand-link"
            onClick={() => navigate('/')}
            title="Return to Welcome / Home Screen"
          >
            <span className="exp-brand-logo">GS</span>
            <span className="exp-badge">{experienceTitle}</span>
          </button>
        </div>

        {/* Center: In-page Section Links */}
        <nav className="exp-nav-center">
          {sectionLinks.map((link) => (
            <button
              key={link.id}
              onClick={() => handleScrollTo(link.id)}
              className={`exp-nav-anchor ${activeSection === link.id ? 'active' : ''}`}
            >
              {link.label}
              {activeSection === link.id && <span className="anchor-glow-dot" />}
            </button>
          ))}
        </nav>

        {/* Right: Page-Level Navigation & Perspective Switcher */}
        <div className="exp-nav-right">
          <div className="perspective-pill-box">
            <span className="persp-label">LENS:</span>
            <button
              className={`persp-btn ${path === '/technical' || path.startsWith('/project/') ? 'active' : ''}`}
              onClick={() => navigate('/technical')}
            >
              ENGINEER
            </button>
            <button
              className={`persp-btn ${path === '/creative' ? 'active' : ''}`}
              onClick={() => navigate('/creative')}
            >
              CREATOR
            </button>
            <button
              className={`persp-btn ${path === '/complete' ? 'active' : ''}`}
              onClick={() => navigate('/complete')}
            >
              COMPLETE
            </button>
          </div>

          <button
            className="exp-home-cta"
            onClick={() => navigate('/explore')}
            title="Open Identity Selection Page"
          >
            PORTALS ↗
          </button>

          <button
            className="exp-home-cta home-btn"
            onClick={() => navigate('/')}
            title="Return to Welcome Screen"
          >
            HOME ⌂
          </button>

          {/* Mobile Hamburger Toggle */}
          <button
            className={`exp-hamburger ${mobileOpen ? 'open' : ''}`}
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle navigation drawer"
          >
            <span />
            <span />
            <span />
          </button>
        </div>
      </div>

      {/* Subtle Gold Scroll Progress Line */}
      <div
        className="exp-scroll-progress-bar"
        style={{ transform: `scaleX(${scrollProgress})` }}
        aria-hidden="true"
      />

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="exp-mobile-drawer">
          <div className="mobile-drawer-inner">
            <div className="mobile-persp-select">
              <span className="drawer-title">SWITCH PAGE EXPERIENCE:</span>
              <div className="mobile-persp-links">
                <button
                  className={`mobile-persp-btn ${path === '/' ? 'active' : ''}`}
                  onClick={() => {
                    setMobileOpen(false);
                    navigate('/');
                  }}
                >
                  WELCOME / HOME SCREEN
                </button>
                <button
                  className={`mobile-persp-btn ${path === '/explore' ? 'active' : ''}`}
                  onClick={() => {
                    setMobileOpen(false);
                    navigate('/explore');
                  }}
                >
                  IDENTITY SELECTION PORTALS
                </button>
                <button
                  className={`mobile-persp-btn ${path === '/technical' ? 'active' : ''}`}
                  onClick={() => {
                    setMobileOpen(false);
                    navigate('/technical');
                  }}
                >
                  TECHNICAL PORTFOLIO (THE ENGINEER)
                </button>
                <button
                  className={`mobile-persp-btn ${path === '/creative' ? 'active' : ''}`}
                  onClick={() => {
                    setMobileOpen(false);
                    navigate('/creative');
                  }}
                >
                  CREATIVE PORTFOLIO (THE CREATOR)
                </button>
                <button
                  className={`mobile-persp-btn ${path === '/complete' ? 'active' : ''}`}
                  onClick={() => {
                    setMobileOpen(false);
                    navigate('/complete');
                  }}
                >
                  COMPLETE UNIFIED PORTFOLIO
                </button>
              </div>
            </div>

            {sectionLinks.length > 0 && (
              <div className="mobile-anchors-section">
                <span className="drawer-title">ON THIS PAGE:</span>
                <div className="mobile-anchors-list">
                  {sectionLinks.map((link) => (
                    <button
                      key={link.id}
                      onClick={() => handleScrollTo(link.id)}
                      className="mobile-anchor-item"
                    >
                      <span>{link.label}</span>
                      <span>↓</span>
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
