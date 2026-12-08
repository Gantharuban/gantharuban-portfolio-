import { useState } from 'react';
import SectionHeading from '../components/SectionHeading';
import { creativeCapabilities } from '../data/portfolioData';

export default function CreativeSection() {
  const [activeDiscipline, setActiveDiscipline] = useState('Cinematography');

  const activeCapability =
    creativeCapabilities.find((c) => c.discipline === activeDiscipline) ||
    creativeCapabilities[0];

  return (
    <section className="content-section reveal" id="creative">
      <SectionHeading
        number="06"
        label="CREATIVE DISCIPLINES & VISUAL MEDIA"
        title={
          <>
            Framing narratives.
            <br />
            <span>Pacing emotion through visual craft.</span>
          </>
        }
        subtitle="A dedicated creative practice spanning cinematography, post-production rhythm, graphic design, and brand identity."
      />

      {/* Editorial Disciplines Navigator */}
      <div className="creative-nav-strip">
        {creativeCapabilities.map((cap) => (
          <button
            key={cap.discipline}
            className={`creative-nav-tab ${activeDiscipline === cap.discipline ? 'active' : ''}`}
            onClick={() => setActiveDiscipline(cap.discipline)}
          >
            <span className="tab-title">{cap.discipline}</span>
          </button>
        ))}
      </div>

      {/* Featured Editorial Discipline Showcase */}
      <div className="creative-showcase-card">
        <div className="showcase-content-side">
          <div className="showcase-badge-row">
            <span className="showcase-pill">DISCIPLINE SHOWCASE</span>
            <span className="showcase-name-tag">{activeCapability.discipline}</span>
          </div>

          <h3 className="showcase-headline">{activeCapability.description}</h3>

          <div className="capabilities-editorial-list">
            {activeCapability.skills.map((skill, idx) => (
              <div key={skill.name} className="capability-entry">
                <span className="cap-index">0{idx + 1}</span>
                <div className="cap-details">
                  <h4 className="cap-name">{skill.name}</h4>
                  <p className="cap-desc">{skill.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Clean Visual Craft Representation (No Fake Telemetry Numbers) */}
        <div className="showcase-visual-side">
          {activeDiscipline === 'Cinematography' && (
            <div className="cinematography-viewfinder">
              <div className="viewfinder-header">
                <span>CINEMATOGRAPHY</span>
                <span>COMPOSITION &amp; LIGHTING</span>
              </div>

              <div className="editorial-rule-grid">
                <div className="grid-third h-one" />
                <div className="grid-third h-two" />
                <div className="grid-third v-one" />
                <div className="grid-third v-two" />
                <div className="ratio-focus-zone">VISUAL BALANCE · DEPTH LAYERING</div>
              </div>

              <div className="viewfinder-footer">
                <span>RULE OF THIRDS</span>
                <span>LEADING LINES</span>
                <span>NATURAL LIGHTING</span>
              </div>
              <span className="viewfinder-caption">VISUAL STORYTELLING &amp; CAMERA COMPOSITION</span>
            </div>
          )}

          {activeDiscipline === 'Video Editing' && (
            <div className="editing-timeline-visual">
              <div className="timeline-header">
                <span>POST-PRODUCTION STRUCTURE</span>
                <span className="timeline-status">CAPCUT EDITING</span>
              </div>

              <div className="timeline-tracks">
                <div className="track track-video">
                  <span className="track-tag">VISUAL FLOW</span>
                  <div className="clip-block gold-clip">OPENING HOOK</div>
                  <div className="clip-block cut-clip">STORY SEQUENCE</div>
                  <div className="clip-block gold-clip">CLOSING BEAT</div>
                </div>

                <div className="track track-overlay">
                  <span className="track-tag">TYPOGRAPHY</span>
                  <div className="clip-block mini-clip">TITLE CARD</div>
                  <div className="clip-block mini-clip">TRANSITION</div>
                </div>

                <div className="track track-audio">
                  <span className="track-tag">PACING</span>
                  <div className="audio-wave-block">
                    <div className="wave-bars">
                      {[12, 28, 16, 32, 24, 18, 30, 22, 14, 26, 34, 20, 16, 24, 28, 19].map((h, i) => (
                        <span key={i} style={{ height: `${h}px` }} className="wave-bar" />
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              <span className="viewfinder-caption">RHYTHM, MATCH CUTS, &amp; AUDIO SYNC</span>
            </div>
          )}

          {activeDiscipline === 'Graphic Design' && (
            <div className="graphic-design-mockup">
              <div className="poster-composition-frame">
                <div className="poster-accent-bar" />
                <span className="poster-lead-kicker">INSTITUTIONAL SYMPOSIUM</span>
                <h4 className="poster-main-title">TELEVERSE 2025</h4>
                <p className="poster-subtext">Visual Hierarchy &amp; Promotional Assets</p>
                <div className="poster-details-row">
                  <span>CANVA DESIGN SUITE</span>
                  <span>ADOBE PHOTOSHOP</span>
                </div>
              </div>
              <span className="viewfinder-caption">EDITORIAL POSTER DESIGN &amp; VISUAL HIERARCHY</span>
            </div>
          )}

          {activeDiscipline === 'Digital Content & Brand Communication' && (
            <div className="content-strategy-mockup">
              <div className="strategy-card">
                <div className="strategy-card-head">
                  <span className="strategy-dot" />
                  <span>BRAND COMMUNICATION PRINCIPLES</span>
                </div>
                <div className="strategy-body">
                  <div className="strategy-pill">CLARITY OVER HYPE</div>
                  <div className="strategy-pill">ACCESSIBLE TECH STORYTELLING</div>
                  <div className="strategy-pill">ORIGINAL MASCOT IDENTITY (RYZO)</div>
                  <div className="strategy-pill">CONSISTENT ANNOUNCEMENT DESIGN</div>
                </div>
              </div>
              <span className="viewfinder-caption">BRAND IDENTITY &amp; DIGITAL STORYTELLING</span>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
