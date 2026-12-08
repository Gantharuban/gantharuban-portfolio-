import { useState, useEffect } from 'react';

export default function Navbar({ activeSection, currentMode, onModeChange, onReturnHome }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About' },
    { id: 'skills', label: 'Skills' },
    { id: 'projects', label: 'Projects' },
    { id: 'experience', label: 'Experience' },
    { id: 'achievements', label: 'Achievements' },
    { id: 'creative', label: 'Creative' },
    { id: 'events', label: 'Events' },
    { id: 'tools', label: 'Tools' },
    { id: 'contact', label: 'Contact' },
  ];

  const handleLinkClick = (id) => {
    setMobileMenuOpen(false);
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
    <header className={`navbar-header ${scrolled ? 'is-scrolled' : ''}`}>
      <nav className="nav-container">
        {/* Brand Logo */}
        <button
          className="brand-logo"
          onClick={() => {
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          aria-label="Scroll to top"
        >
          <span className="logo-text">GS.</span>
          <span className="logo-badge">ECE &times; CREATIVE</span>
        </button>

        {/* Desktop Navigation Links */}
        <div className="nav-links-desktop">
          {navLinks.map((link) => (
            <button
              key={link.id}
              onClick={() => handleLinkClick(link.id)}
              className={`nav-link-item ${activeSection === link.id ? 'active' : ''}`}
            >
              {link.label}
              {activeSection === link.id && <span className="active-glow-dot" />}
            </button>
          ))}
        </div>

        {/* Right Actions: Mode Switcher & Home */}
        <div className="nav-actions-desktop">
          <div className="mode-toggle-group" title="Switch view perspective">
            <button
              className={`mode-btn ${currentMode === 'all' ? 'active' : ''}`}
              onClick={() => onModeChange('all')}
            >
              ALL
            </button>
            <button
              className={`mode-btn ${currentMode === 'engineer' ? 'active' : ''}`}
              onClick={() => onModeChange('engineer')}
            >
              TECH
            </button>
            <button
              className={`mode-btn ${currentMode === 'creator' ? 'active' : ''}`}
              onClick={() => onModeChange('creator')}
            >
              CREATIVE
            </button>
          </div>

          <button
            className="home-return-btn"
            onClick={onReturnHome}
            title="Return to Welcome Screen"
          >
            INTRO ↗
          </button>
        </div>

        {/* Mobile Hamburger Toggle */}
        <button
          className={`hamburger-btn ${mobileMenuOpen ? 'open' : ''}`}
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label="Toggle navigation menu"
        >
          <span className="hamburger-line" />
          <span className="hamburger-line" />
          <span className="hamburger-line" />
        </button>
      </nav>

      {/* Mobile Drawer Overlay */}
      {mobileMenuOpen && (
        <div className="mobile-drawer-overlay">
          <div className="mobile-drawer-content">
            <div className="drawer-mode-select">
              <span className="drawer-label">SELECT PERSPECTIVE:</span>
              <div className="drawer-mode-btns">
                <button
                  className={`drawer-mode-btn ${currentMode === 'all' ? 'active' : ''}`}
                  onClick={() => {
                    onModeChange('all');
                    setMobileMenuOpen(false);
                  }}
                >
                  COMPLETE PORTFOLIO
                </button>
                <button
                  className={`drawer-mode-btn ${currentMode === 'engineer' ? 'active' : ''}`}
                  onClick={() => {
                    onModeChange('engineer');
                    setMobileMenuOpen(false);
                  }}
                >
                  ENGINEERING FOCUS
                </button>
                <button
                  className={`drawer-mode-btn ${currentMode === 'creator' ? 'active' : ''}`}
                  onClick={() => {
                    onModeChange('creator');
                    setMobileMenuOpen(false);
                  }}
                >
                  CREATIVE FOCUS
                </button>
              </div>
            </div>

            <div className="drawer-links-list">
              {navLinks.map((link) => (
                <button
                  key={link.id}
                  onClick={() => handleLinkClick(link.id)}
                  className={`drawer-link-item ${activeSection === link.id ? 'active' : ''}`}
                >
                  <span className="drawer-link-text">{link.label}</span>
                  <span className="drawer-link-arrow">↗</span>
                </button>
              ))}
            </div>

            <div className="drawer-footer">
              <button
                className="drawer-home-btn"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onReturnHome();
                }}
              >
                ← BACK TO WELCOME SCREEN
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
