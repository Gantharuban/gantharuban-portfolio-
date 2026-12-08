import { useState } from 'react';
import SectionHeading from '../components/SectionHeading';
import { technicalSkills } from '../data/portfolioData';

export default function TechnicalSkillsSection() {
  const [selectedCategoryIndex, setSelectedCategoryIndex] = useState(0);
  const activeDomain = technicalSkills[selectedCategoryIndex];

  return (
    <section className="content-section reveal skills-split-section" id="skills">
      <SectionHeading
        number="02"
        label="TECHNICAL CAPABILITIES"
        title={
          <>
            Grounded in hardware.
            <br />
            <span>Verified in code and simulation.</span>
          </>
        }
        subtitle="Structured across digital electronics, processor architecture, RTL verification, embedded robotics, and applied AI."
      />

      {/* Split-Pane Architectural Specification Console */}
      <div className="skills-split-console">
        {/* Left Navigation Rail */}
        <div className="skills-rail-nav" role="tablist" aria-label="Technical skill domains">
          {technicalSkills.map((cat, idx) => (
            <button
              key={cat.category}
              role="tab"
              aria-selected={selectedCategoryIndex === idx}
              className={`skills-rail-btn ${selectedCategoryIndex === idx ? 'active' : ''}`}
              onClick={() => setSelectedCategoryIndex(idx)}
            >
              <span className="rail-num">0{idx + 1}</span>
              <div className="rail-text">
                <span className="rail-title">{cat.category}</span>
                <span className="rail-count">{cat.items.length} Core Capabilities</span>
              </div>
              <span className="rail-arrow">→</span>
            </button>
          ))}
        </div>

        {/* Right Illuminated Specification Dossier */}
        <div className="skills-spec-dossier" role="tabpanel">
          <div className="dossier-top-meta">
            <span className="overview-tag">ACTIVE SPECIFICATION · 0{selectedCategoryIndex + 1}</span>
            <h3 className="overview-title">{activeDomain.category}</h3>
            <p className="overview-desc">{activeDomain.summary}</p>
          </div>

          <div className="skills-ruled-list">
            {activeDomain.items.map((skill, sIdx) => (
              <div key={skill.name} className="skill-ruled-row">
                <span className="skill-row-idx">
                  {String(selectedCategoryIndex + 1).padStart(2, '0')}.{String(sIdx + 1).padStart(2, '0')}
                </span>
                <div className="skill-row-main">
                  <h4 className="skill-row-name">{skill.name}</h4>
                  <p className="skill-row-desc">{skill.description}</p>
                </div>
                <span className="skill-row-tag">VERIFIED</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Compact Cross-Domain Snapshot Strip */}
      <div className="skills-taxonomy-strip">
        <div className="taxonomy-head">
          <span className="taxonomy-kicker">UNIFIED TECHNICAL INDEX</span>
          <span className="taxonomy-line" />
        </div>
        <div className="taxonomy-tags-flow">
          {technicalSkills.flatMap((cat) =>
            cat.items.map((item) => (
              <span key={`${cat.category}-${item.name}`} className="taxonomy-chip">
                {item.name}
              </span>
            ))
          )}
        </div>
      </div>
    </section>
  );
}
