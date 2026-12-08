import { personalInfo } from '../data/portfolioData';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="footer-main">
      <div className="footer-glow" />

      <div className="footer-container">
        <div className="footer-top-row">
          <div className="footer-brand-col">
            <span className="footer-logo">GANTHARUBAN&nbsp;S</span>
            <p className="footer-tagline">
              Electronics & Communication Engineering Student · Aspiring VLSI Engineer · Creative Media Enthusiast
            </p>
            <p className="footer-college">{personalInfo.institution}</p>
          </div>

          <div className="footer-keywords-col">
            <span className="keywords-label">CORE PHILOSOPHY</span>
            <div className="keywords-pills">
              {personalInfo.personalityKeywords.map((kw) => (
                <span key={kw} className="kw-badge">
                  {kw}
                </span>
              ))}
            </div>
          </div>

          <div className="footer-actions-col">
            <button className="back-to-top-btn" onClick={scrollToTop}>
              BACK TO TOP ↑
            </button>
          </div>
        </div>

        <div className="footer-bottom-row">
          <p className="footer-copy">
            &copy; {currentYear} {personalInfo.name} &mdash; All rights reserved.
          </p>
          <div className="footer-social-links">
            <a href={`mailto:${personalInfo.email}`} className="footer-link">
              EMAIL
            </a>
            <span className="footer-sep">·</span>
            <a
              href={personalInfo.linkedin}
              target="_blank"
              rel="noreferrer"
              className="footer-link"
            >
              LINKEDIN
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
