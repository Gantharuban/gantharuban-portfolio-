import { useState } from 'react';
import { useRouter } from '../router/Router';
import SectionHeading from '../components/SectionHeading';
import ProjectDiagram from '../components/ProjectDiagram';
import RiscVExplorer from '../components/RiscVExplorer';
import TerraGuardSimulator from '../components/TerraGuardSimulator';
import { technicalProjects } from '../data/portfolioData';

export default function TechnicalProjectsSection() {
  const { navigate } = useRouter();
  const [openLab, setOpenLab] = useState('riscv-cpu'); // allow inline interactive lab toggle

  const riscvProject = technicalProjects.find((p) => p.id === 'riscv-cpu');
  const terraguardProject = technicalProjects.find((p) => p.id === 'terraguard-x');
  const researchProjects = technicalProjects.filter(
    (p) => p.id !== 'riscv-cpu' && p.id !== 'terraguard-x'
  );

  return (
    <section className="content-section reveal" id="projects">
      <SectionHeading
        number="03"
        label="MAJOR ENGINEERING CASE STUDIES"
        title={
          <>
            Architecture to actuation.
            <br />
            <span>Every system examined in depth.</span>
          </>
        }
        subtitle="Select any major implementation to inspect full system architecture, methodology, diagrams, and verified results."
      />

      {/* =========================================================================
          FLAGSHIP SPREAD 01: CUSTOM 32-BIT RISC-V PROCESSOR
         ========================================================================= */}
      <article className="flagship-spread reveal-card" id="project-riscv">
        <div className="spread-split-top">
          <div className="spread-narrative-col">
            <div className="spread-meta-row">
              <span className="project-num-tag">{riscvProject.number}</span>
              <span className="project-cat-pill">{riscvProject.category}</span>
              <span className="project-status-pill verified">{riscvProject.status}</span>
            </div>

            <h3 className="spread-title">{riscvProject.title}</h3>
            <p className="spread-overview">{riscvProject.overview}</p>

            <div className="spread-key-facts">
              <div className="fact-line">
                <span>CONTRIBUTION</span>
                <p>{riscvProject.myContribution}</p>
              </div>
              <div className="fact-line">
                <span>VERIFICATION SCOPE</span>
                <p>10-operation ALU · Register x0 Zero Protection · JAL/JALR &amp; Illegal Trap Validation</p>
              </div>
            </div>

            <div className="project-tags-cloud">
              {riscvProject.techStack.map((tech) => (
                <span key={tech} className="tech-badge">
                  {tech}
                </span>
              ))}
            </div>

            <div className="spread-actions-row">
              <button
                className="spread-case-btn primary"
                onClick={() => navigate(`/project/${riscvProject.id}`)}
              >
                OPEN FULL CASE STUDY <span>↗</span>
              </button>
              <button
                className="spread-lab-toggle"
                onClick={() => setOpenLab(openLab === 'riscv-cpu' ? null : 'riscv-cpu')}
              >
                {openLab === 'riscv-cpu' ? 'HIDE INLINE ALU LAB ↑' : 'LAUNCH INLINE ALU LAB ↓'}
              </button>
            </div>
          </div>

          <div className="spread-visual-col">
            <ProjectDiagram type="riscv" />
            <div className="honest-notice">
              <span className="notice-icon">✓</span>
              <span>{riscvProject.honestNote}</span>
            </div>
          </div>
        </div>

        {openLab === 'riscv-cpu' && (
          <div className="project-interactive-wrapper">
            <RiscVExplorer />
          </div>
        )}
      </article>

      {/* =========================================================================
          FLAGSHIP SPREAD 02: TERRAGUARD-X (REVERSED ASYMMETRY)
         ========================================================================= */}
      <article className="flagship-spread spread-reversed reveal-card" id="project-terraguard">
        <div className="spread-split-top">
          <div className="spread-visual-col">
            <ProjectDiagram type="terraguard" />
            <div className="honest-notice">
              <span className="notice-icon">✓</span>
              <span>{terraguardProject.honestNote}</span>
            </div>
          </div>

          <div className="spread-narrative-col">
            <div className="spread-meta-row">
              <span className="project-num-tag">{terraguardProject.number}</span>
              <span className="project-cat-pill">{terraguardProject.category}</span>
              <span className="project-status-pill in-dev">{terraguardProject.status}</span>
            </div>

            <h3 className="spread-title">{terraguardProject.title}</h3>
            <p className="spread-overview">{terraguardProject.overview}</p>

            <div className="spread-key-facts">
              <div className="fact-line">
                <span>PROTOTYPE BUDGET TARGET</span>
                <p>{terraguardProject.budgetTarget} · Non-weaponised agricultural surveillance &amp; obstacle monitoring</p>
              </div>
              <div className="fact-line">
                <span>SIMULATION PIPELINE</span>
                <p>Wokwi Serial Telemetry (F/B/L/R/S/E/X) → Webots Dynamics → Physical ESP32 Tracked Rover</p>
              </div>
            </div>

            <div className="project-tags-cloud">
              {terraguardProject.techStack.map((tech) => (
                <span key={tech} className="tech-badge">
                  {tech}
                </span>
              ))}
            </div>

            <div className="spread-actions-row">
              <button
                className="spread-case-btn primary"
                onClick={() => navigate(`/project/${terraguardProject.id}`)}
              >
                OPEN FULL CASE STUDY <span>↗</span>
              </button>
              <button
                className="spread-lab-toggle"
                onClick={() => setOpenLab(openLab === 'terraguard-x' ? null : 'terraguard-x')}
              >
                {openLab === 'terraguard-x' ? 'HIDE TELEMETRY CONSOLE ↑' : 'LAUNCH TELEMETRY CONSOLE ↓'}
              </button>
            </div>
          </div>
        </div>

        {openLab === 'terraguard-x' && (
          <div className="project-interactive-wrapper">
            <TerraGuardSimulator />
          </div>
        )}
      </article>

      {/* =========================================================================
          PROJECTS 03–06: ARCHITECTURAL DOSSIER INDEX (REPLACES IDENTICAL CARD GRID)
         ========================================================================= */}
      <div className="dossier-projects-wrapper">
        <div className="supporting-section-header">
          <div className="supporting-kicker-row">
            <span className="supporting-kicker-badge">RESEARCH PUBLICATIONS &amp; APPLIED SYSTEMS</span>
            <span className="supporting-kicker-line" />
          </div>
          <h3 className="supporting-main-title">
            Selected Research &amp; <span>Intelligent Systems.</span>
          </h3>
          <p className="supporting-lead-text">
            Each project opens into a dedicated technical dossier covering problem definition, architecture diagrams, methodology, and factual outcomes.
          </p>
        </div>

        <div className="project-dossier-list reveal-stagger">
          {researchProjects.map((proj) => (
            <article
              key={proj.id}
              className={`project-dossier-row reveal-card ${
                proj.id === 'audio-captioning' ? 'ieee-highlight' : ''
              }`}
              onClick={() => navigate(`/project/${proj.id}`)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => e.key === 'Enter' && navigate(`/project/${proj.id}`)}
            >
              <div className="dossier-row-index">
                <span className="dossier-num">{proj.number}</span>
              </div>

              <div className="dossier-row-main">
                <div className="dossier-row-meta">
                  <span className="sup-cat">{proj.category}</span>
                  <span className={`sup-status-badge ${proj.id === 'audio-captioning' ? 'published' : ''}`}>
                    <span className="status-indicator-dot" />
                    {proj.status}
                  </span>
                </div>

                <h4 className="dossier-row-title">{proj.title}</h4>
                <p className="dossier-row-desc">{proj.overview}</p>

                <div className="sup-tags">
                  {proj.techStack.map((t) => (
                    <span key={t} className="sup-tag-pill">
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              <div className="dossier-row-action">
                <span className="open-case-pill">
                  CASE STUDY <span className="arrow">↗</span>
                </span>
              </div>
            </article>
          ))}
        </div>

        {/* Category-Based Exploratory Summary (No Minor Project Clutter) */}
        <div className="minor-projects-summary-band">
          <div className="summary-count-badge">15+</div>
          <div className="summary-copy">
            <h4>PROJECTS ACROSS ENGINEERING &amp; CREATIVE DOMAINS</h4>
            <p>
              Alongside the 6 major hardware, RTL, ML, and embedded case studies above, my broader hands-on exploratory work spans digital circuit labs, sensor instrumentation experiments, microcontroller builds, visual posters, and video post-production exercises.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
