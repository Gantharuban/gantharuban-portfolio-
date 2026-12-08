import { useEffect, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useRouter } from '../router/Router';
import { useScrollAnimation } from '../hooks/useScrollAnimation';
import ExperienceNavbar from '../components/ExperienceNavbar';
import ImpactMetricsSection from '../components/ImpactMetricsSection';
import Footer from '../components/Footer';
import AboutSection from '../sections/AboutSection';
import TechnicalSkillsSection from '../sections/TechnicalSkillsSection';
import TechnicalProjectsSection from '../sections/TechnicalProjectsSection';
import AchievementsSection from '../sections/AchievementsSection';
import ToolsSection from '../sections/ToolsSection';
import ContactSection from '../sections/ContactSection';
import { professionalExperience } from '../data/portfolioData';

gsap.registerPlugin(ScrollTrigger);

const sectionLinks = [
  { id: 'tech-hero', label: 'Overview' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Case Studies' },
  { id: 'internships', label: 'Internships' },
  { id: 'achievements', label: 'Milestones' },
  { id: 'tools', label: 'Tools' },
  { id: 'contact', label: 'Contact' },
];

export default function TechnicalPortfolioPage() {
  const { navigate } = useRouter();
  const [activeSection, setActiveSection] = useState('tech-hero');
  useScrollAnimation();

  const internships = professionalExperience.filter(
    (exp) => exp.organization !== 'RYZEN DYNAMICS'
  );

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
    const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return undefined;

    const ctx = gsap.context(() => {
      gsap.from('.eng-hero-left > *', {
        y: 32,
        opacity: 0,
        duration: 0.8,
        stagger: 0.08,
        ease: 'power3.out',
      });

      gsap.from('.eng-blueprint-monolith', {
        x: 36,
        opacity: 0,
        duration: 0.9,
        ease: 'power3.out',
        delay: 0.14,
      });

      // Subtle scrubbed parallax depth on hero monolith schematic
      gsap.to('.eng-blueprint-monolith', {
        y: -26,
        ease: 'none',
        scrollTrigger: {
          trigger: '.tech-asymmetric-hero',
          start: 'top top',
          end: 'bottom top',
          scrub: 0.6,
        },
      });

      // Editorial headings: subtle bottom-to-top clip mask reveal
      gsap.utils.toArray('.section-title-main').forEach((heading) => {
        gsap.from(heading, {
          clipPath: 'polygon(0 100%, 100% 100%, 100% 100%, 0 100%)',
          y: 22,
          opacity: 0,
          duration: 0.8,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: heading,
            start: 'top 88%',
            once: true,
          },
        });
      });

      // Interactive spreads and split consoles: depth-scale rise
      gsap.utils.toArray('.flagship-spread, .skills-split-console, .contact-cinema-slate').forEach((el) => {
        gsap.from(el, {
          scale: 0.975,
          y: 30,
          opacity: 0,
          duration: 0.78,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: el,
            start: 'top 88%',
            once: true,
          },
        });
      });
    });

    const handleScroll = () => {
      const scrollPos = window.scrollY + 200;
      for (let i = sectionLinks.length - 1; i >= 0; i--) {
        const el = document.getElementById(sectionLinks[i].id);
        if (el && el.offsetTop <= scrollPos) {
          setActiveSection(sectionLinks[i].id);
          break;
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });

    return () => {
      ctx.revert();
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  const scrollToProjects = () => {
    const el = document.getElementById('projects');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="experience-page-root technical-experience-page">
      <div className="tech-bg-circuit-grid" aria-hidden="true" />
      <div className="gold-glow top-glow" />
      <div className="gold-glow bottom-glow" />

      <ExperienceNavbar
        experienceTitle="THE ENGINEER"
        sectionLinks={sectionLinks}
        activeSection={activeSection}
      />

      <main className="experience-main-container">
        {/* ASYMMETRIC ARCHITECTURAL ENGINEER HERO */}
        <section className="dedicated-hero tech-asymmetric-hero" id="tech-hero">
          <div className="eng-hero-grid">
            <div className="eng-hero-left">
              <div className="hero-kicker-pill">
                <span className="kicker-chip-icon">❖</span>
                <span>VLSI · PROCESSOR DESIGN · EMBEDDED ROBOTICS · AI</span>
              </div>

              <h1 className="dedicated-hero-title">
                THE ENGINEER
                <span className="title-sub single-line-name">GANTHARUBAN&nbsp;S</span>
              </h1>

              <p className="dedicated-hero-lead">
                Electronics &amp; Communication Engineering student at Chennai Institute of Technology engineering custom 32-bit RISC-V RTL processors, Verilator verification suites, tracked robotics hardware, and machine learning systems.
              </p>

              <div className="eng-hero-actions">
                <button className="spread-case-btn primary" onClick={scrollToProjects}>
                  EXPLORE 6 CASE STUDIES <span>↓</span>
                </button>
                <button className="spread-lab-toggle" onClick={() => navigate('/creative')}>
                  SWITCH TO CREATOR STUDIO ↗
                </button>
              </div>
            </div>

            {/* Right Architectural Blueprint Telemetry Monolith */}
            <aside className="eng-blueprint-monolith">
              <div className="monolith-header">
                <span className="mono-badge">FEATURED CASE STUDIES</span>
                <span className="mono-status">VLSI · ROBOTICS · AI</span>
              </div>

              <div className="monolith-schematic">
                <svg viewBox="0 0 320 120" fill="none" className="mono-svg">
                  <rect x="16" y="20" width="76" height="76" rx="4" stroke="#c69b51" strokeWidth="1.5" fill="#171310" />
                  <rect x="28" y="32" width="52" height="52" rx="2" stroke="rgba(234,208,156,0.35)" strokeDasharray="3 2" />
                  <text x="54" y="62" fill="#ead09c" fontSize="11" fontWeight="800" textAnchor="middle">RV32I</text>
                  <path d="M92 46 H165 L190 70 H298" stroke="#c69b51" strokeWidth="1.5" />
                  <path d="M92 74 H145 V98 H250" stroke="#8d2929" strokeWidth="1.4" strokeDasharray="4 3" />
                  <circle cx="165" cy="46" r="3" fill="#ead09c" />
                  <circle cx="298" cy="70" r="3" fill="#c69b51" />
                  <text x="242" y="58" fill="#a69b8c" fontSize="8.5" textAnchor="middle">VERILATOR RTL</text>
                </svg>
              </div>

              <div className="monolith-rows">
                <div className="mono-row" onClick={() => navigate('/project/riscv-cpu')}>
                  <span className="m-idx">01</span>
                  <div className="m-info">
                    <strong>Custom 32-bit RISC-V CPU</strong>
                    <span>Verilog RTL · 10-Op ALU · Regression Verified</span>
                  </div>
                  <span className="m-go">↗</span>
                </div>
                <div className="mono-row" onClick={() => navigate('/project/terraguard-x')}>
                  <span className="m-idx">02</span>
                  <div className="m-info">
                    <strong>TERRAGUARD-X Rover</strong>
                    <span>ESP32 Tracked Surveillance · Wokwi &amp; Webots</span>
                  </div>
                  <span className="m-go">↗</span>
                </div>
                <div className="mono-row" onClick={() => navigate('/project/audio-captioning')}>
                  <span className="m-idx">03</span>
                  <div className="m-info">
                    <strong>IEEE ICSES 2026 Co-Author</strong>
                    <span>Audio Captioning via MLP &amp; Graph Attention Net</span>
                  </div>
                  <span className="m-go">↗</span>
                </div>
              </div>
            </aside>
          </div>
        </section>

        {/* Impact Counter Monolith Band */}
        <ImpactMetricsSection focus="engineer" />

        {/* 1. Editorial About Monograph */}
        <AboutSection />

        {/* 2. Split-Pane Technical Capabilities Matrix */}
        <TechnicalSkillsSection />

        {/* 3. Major Engineering Case Studies & Interactive Labs */}
        <TechnicalProjectsSection />

        {/* 4. Technical Internships — Split Chronological Rail */}
        <section className="content-section reveal" id="internships">
          <div className="section-heading reveal-heading">
            <div className="section-label-row">
              <span className="section-number-accent">04</span>
              <span className="section-label-divider">/</span>
              <span className="section-label-text">TECHNICAL INTERNSHIPS</span>
            </div>
            <h2 className="section-title-main">
              Hardware training &amp; <span>telecommunications exposure.</span>
            </h2>
            <p className="section-subtitle-main">
              Intensive semiconductor coursework and practical enterprise networking infrastructure training.
            </p>
          </div>

          <div className="internships-chronology-list reveal-stagger">
            {internships.map((internship, idx) => (
              <article key={internship.organization} className="internship-dossier-row reveal-card">
                <div className="intern-left-meta">
                  <span className="intern-seq">0{idx + 1}</span>
                  <span className="internship-period">{internship.period}</span>
                  <span className="internship-cat">{internship.category}</span>
                  <h4 className="internship-org-name">{internship.organization}</h4>
                  <span className="intern-loc">{internship.location}</span>
                </div>

                <div className="intern-right-body">
                  <h3 className="internship-position">{internship.position}</h3>
                  <p className="internship-overview">{internship.overview}</p>

                  <div className="internship-bullets">
                    <span className="bullets-title">KEY RESPONSIBILITIES &amp; VERIFIED LEARNINGS</span>
                    <ul>
                      {internship.myResponsibilities.map((resp, rIdx) => (
                        <li key={rIdx}>
                          <span className="bullet-dash">―</span>
                          <span>{resp}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* 5. Achievements Ledger */}
        <AchievementsSection />

        {/* 6. Workbench Tools */}
        <ToolsSection />

        {/* 7. Framed Contact Closing */}
        <ContactSection />
      </main>

      <Footer />
    </div>
  );
}
