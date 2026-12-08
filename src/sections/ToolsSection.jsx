import { useState } from 'react';
import SectionHeading from '../components/SectionHeading';
import { toolsAndWorkflow } from '../data/portfolioData';

export default function ToolsSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const currentSuite = toolsAndWorkflow[activeIndex] || toolsAndWorkflow[0];

  return (
    <section className="content-section reveal tools-workbench-section" id="tools">
      <SectionHeading
        number="09"
        label="TOOLS & WORKFLOW INSTRUMENTS"
        title={
          <>
            Instruments of creation.
            <br />
            <span>Hardware simulators to media suites.</span>
          </>
        }
        subtitle="The cycle-accurate simulators, microcontroller toolchains, and post-production environments powering every build."
      />

      {/* Interactive Workbench Console (Tab Strip + Horizontal Specification Table) */}
      <div className="workbench-shell">
        <div className="workbench-tabs" role="tablist" aria-label="Tool categories">
          {toolsAndWorkflow.map((cat, idx) => (
            <button
              key={cat.category}
              role="tab"
              aria-selected={activeIndex === idx}
              className={`workbench-tab-btn ${activeIndex === idx ? 'active' : ''}`}
              onClick={() => setActiveIndex(idx)}
            >
              <span className="wb-tab-num">0{idx + 1}</span>
              <span className="wb-tab-name">{cat.category}</span>
            </button>
          ))}
        </div>

        <div className="workbench-stage" role="tabpanel">
          <div className="workbench-stage-intro">
            <span className="wb-active-kicker">INSTRUMENT DOMAIN 0{activeIndex + 1}</span>
            <h3>{currentSuite.category}</h3>
            <p>{currentSuite.description}</p>
          </div>

          <div className="workbench-instruments-list">
            {currentSuite.tools.map((tool, tIdx) => (
              <div key={tool.name} className="workbench-instrument-row">
                <div className="inst-index">0{tIdx + 1}</div>
                <div className="inst-name">{tool.name}</div>
                <div className="inst-role">{tool.role}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
