import { useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useRouter } from '../router/Router';
import { technicalProjects } from '../data/portfolioData';
import ExperienceNavbar from '../components/ExperienceNavbar';
import ProjectDiagram from '../components/ProjectDiagram';
import RiscVExplorer from '../components/RiscVExplorer';
import TerraGuardSimulator from '../components/TerraGuardSimulator';
import Footer from '../components/Footer';

gsap.registerPlugin(ScrollTrigger);

export default function ProjectCaseStudyPage({ projectId }) {
  const { navigate, goBack } = useRouter();

  const currentIndex = technicalProjects.findIndex((p) => p.id === projectId);
  const project = currentIndex >= 0 ? technicalProjects[currentIndex] : technicalProjects[0];
  const prevProject =
    technicalProjects[(currentIndex - 1 + technicalProjects.length) % technicalProjects.length];
  const nextProject =
    technicalProjects[(currentIndex + 1) % technicalProjects.length];

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return undefined;

    const ctx = gsap.context(() => {
      gsap.from('.case-hero-content > *', {
        y: 34,
        opacity: 0,
        duration: 0.78,
        stagger: 0.08,
        ease: 'power3.out',
      });

      gsap.from('.case-main-title', {
        clipPath: 'inset(0 100% 0 0)',
        duration: 0.85,
        delay: 0.12,
        ease: 'power3.inOut',
      });

      // Architectural problem vs solution opposing depth reveal
      gsap.utils.toArray('.case-dossier-pane').forEach((pane, idx) => {
        gsap.from(pane, {
          x: idx % 2 === 0 ? -24 : 24,
          opacity: 0,
          duration: 0.72,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: pane,
            start: 'top 92%',
            once: true,
          },
        });
      });

      // Staggered architecture SVG node & bus reveal
      const diagramNodes = gsap.utils.toArray(
        '.case-diagram-svg rect, .case-diagram-svg path, .case-diagram-svg text'
      );
      if (diagramNodes.length > 0) {
        gsap.from(diagramNodes, {
          opacity: 0,
          scale: 0.94,
          transformOrigin: 'center center',
          stagger: 0.025,
          duration: 0.55,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: '.case-architecture-section',
            start: 'top 90%',
            once: true,
          },
        });
      }

      gsap.utils.toArray('.case-block:not(.case-problem-solution-grid)').forEach((block) => {
        gsap.from(block, {
          y: 30,
          opacity: 0,
          duration: 0.72,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: block,
            start: 'top 94%',
            once: true,
          },
        });
      });
    });

    return () => ctx.revert();
  }, [project.id]);

  return (
    <div className="experience-page-root case-study-page">
      <div className="tech-bg-circuit-grid" aria-hidden="true" />
      <div className="gold-glow top-glow" />

      <ExperienceNavbar
        experienceTitle="CASE STUDY"
        sectionLinks={[
          { id: 'case-overview', label: 'Overview' },
          { id: 'case-architecture', label: 'Architecture' },
          { id: 'case-methodology', label: 'Methodology' },
          { id: 'case-results', label: 'Results' },
        ]}
        activeSection="case-overview"
      />

      <main className="case-study-container">
        {/* Top Breadcrumb Bar */}
        <div className="case-breadcrumb-bar">
          <button
            className="case-back-btn"
            onClick={() => navigate('/technical')}
          >
            ← ENGINEER PORTFOLIO
          </button>
          <button
            className="case-history-btn"
            onClick={goBack}
          >
            BACK TO PREVIOUS VIEW ↩
          </button>
        </div>

        {/* Hero Introduction */}
        <section className="case-hero-section" id="case-overview">
          <div className="case-hero-content">
            <div className="case-meta-strip">
              <span className="case-index-badge">CASE STUDY {project.number}</span>
              <span className="case-cat-label">{project.category}</span>
              <span
                className={`case-status-pill ${
                  project.id === 'audio-captioning' || project.id === 'riscv-cpu'
                    ? 'verified'
                    : ''
                }`}
              >
                {project.status}
              </span>
            </div>

            <h1 className="case-main-title">{project.title}</h1>
            <p className="case-lead-intro">{project.overview}</p>

            {/* Core Technologies */}
            <div className="case-tech-ribbon">
              <span className="ribbon-label">TECHNOLOGIES USED</span>
              <div className="ribbon-tags">
                {project.techStack.map((tech) => (
                  <span key={tech} className="tech-badge">
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Problem Statement & Proposed Solution Split */}
        <section className="case-block case-problem-solution-grid">
          <div className="case-dossier-pane">
            <span className="pane-kicker">01 / PROBLEM STATEMENT</span>
            <h3>Engineering Challenge</h3>
            <p>{project.problem}</p>
          </div>

          <div className="case-dossier-pane accent-pane">
            <span className="pane-kicker">02 / PROPOSED SOLUTION</span>
            <h3>Architectural Approach</h3>
            <p>{project.proposedSolution}</p>
          </div>
        </section>

        {/* System Architecture & Diagram */}
        <section className="case-block case-architecture-section" id="case-architecture">
          <div className="case-section-header">
            <span className="pane-kicker">03 / SYSTEM ARCHITECTURE &amp; BLOCK DIAGRAM</span>
            <h2>Signal &amp; Structural Design</h2>
            <p className="arch-summary">{project.systemArchitecture}</p>
          </div>

          <ProjectDiagram type={project.diagramType} />
        </section>

        {/* Individual Contribution, Methodology & Working Principle */}
        <section className="case-block case-methodology-grid" id="case-methodology">
          <div className="case-ruled-entry">
            <span className="ruled-index">04</span>
            <div className="ruled-body">
              <h4>My Individual Contribution</h4>
              <p>{project.myContribution}</p>
            </div>
          </div>

          <div className="case-ruled-entry">
            <span className="ruled-index">05</span>
            <div className="ruled-body">
              <h4>Implementation Methodology</h4>
              <p>{project.methodology}</p>
            </div>
          </div>

          <div className="case-ruled-entry">
            <span className="ruled-index">06</span>
            <div className="ruled-body">
              <h4>Working Principle</h4>
              <p>{project.workingPrinciple}</p>
            </div>
          </div>
        </section>

        {/* Detailed Hardware Specs (for RISC-V or TERRAGUARD-X) */}
        {project.implementationAreas && (
          <section className="case-block case-spec-matrix">
            <div className="case-spec-col">
              <h4>RTL Implementation Modules</h4>
              <ul className="spec-checklist">
                {project.implementationAreas.map((area, idx) => (
                  <li key={idx} className="spec-check-item">
                    <span className="check-bullet">▸</span>
                    <span>{area}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="case-spec-col">
              <h4>Verilator Verification Checklist</h4>
              <ul className="spec-checklist">
                {project.verificationDetails.map((verif, idx) => (
                  <li key={idx} className="spec-check-item">
                    <span className="check-bullet gold">✓</span>
                    <span>{verif}</span>
                  </li>
                ))}
              </ul>
            </div>
          </section>
        )}

        {project.developmentApproach && (
          <section className="case-block case-spec-matrix">
            <div className="case-spec-col">
              <h4>Proposed Rover Architecture ({project.budgetTarget} Target)</h4>
              <ul className="spec-checklist">
                {project.architecture.map((arch, idx) => (
                  <li key={idx} className="spec-check-item">
                    <span className="check-bullet">▸</span>
                    <span>{arch}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="case-spec-col">
              <h4>Staged Simulation-to-Hardware Pipeline</h4>
              <div className="approach-timeline">
                {project.developmentApproach.map((stage) => (
                  <div key={stage.stage} className="approach-card">
                    <span className="stage-title">{stage.stage}</span>
                    <p className="stage-desc">{stage.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* Interactive Lab if applicable */}
        {project.id === 'riscv-cpu' && (
          <section className="case-block case-interactive-lab">
            <RiscVExplorer />
          </section>
        )}

        {project.id === 'terraguard-x' && (
          <section className="case-block case-interactive-lab">
            <TerraGuardSimulator />
          </section>
        )}

        {/* Verified Results & Honest Scope Statement */}
        <section className="case-block case-results-section" id="case-results">
          <div className="results-panel">
            <span className="pane-kicker">07 / VERIFIED RESULTS &amp; STATUS</span>
            <h3>Factual Outcomes</h3>
            <ul className="results-list">
              {project.verifiedResults.map((res, idx) => (
                <li key={idx}>
                  <span className="result-marker">✓</span>
                  <span>{res}</span>
                </li>
              ))}
            </ul>
            <div className="case-honest-note">
              <strong>Authentic Scope Statement:</strong> {project.honestNote}
            </div>
          </div>
        </section>

        {/* Sequential Case Study Navigation */}
        <nav className="case-pager-nav" aria-label="Switch Case Study">
          <button
            className="case-pager-btn prev"
            onClick={() => navigate(`/project/${prevProject.id}`)}
          >
            <span className="pager-dir">← PREVIOUS CASE STUDY</span>
            <strong>{prevProject.number} · {prevProject.title}</strong>
          </button>

          <button
            className="case-pager-btn next"
            onClick={() => navigate(`/project/${nextProject.id}`)}
          >
            <span className="pager-dir">NEXT CASE STUDY →</span>
            <strong>{nextProject.number} · {nextProject.title}</strong>
          </button>
        </nav>
      </main>

      <Footer />
    </div>
  );
}
