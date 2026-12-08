import { useState } from 'react';

export default function RyzenShowcase() {
  const [activeTab, setActiveTab] = useState('responsibilities');

  return (
    <div className="ryzen-showcase-container ryzen-blue-white-theme">
      {/* RYZEN DYNAMICS Header Stage (Blue & White Sub-Brand Identity) */}
      <div className="ryzen-header-card">
        <div className="ryzen-badge-row">
          <span className="ryzen-status-badge">PHYSICAL AI &amp; AUTONOMOUS SYSTEMS STARTUP</span>
          <span className="ryzen-established">FOUNDED OCTOBER 2025 · TAMIL NADU</span>
        </div>

        <div className="ryzen-title-grid">
          <div className="ryzen-brand-identity-block">
            {/* Preserved Clean RYZEN Emblem SVG */}
            <div className="ryzen-logo-emblem" aria-hidden="true">
              <svg viewBox="0 0 64 64" fill="none" className="ryzen-emblem-svg">
                <polygon points="32,4 58,18 58,46 32,60 6,46 6,18" stroke="#38bdf8" strokeWidth="2.2" fill="#0b1736" />
                <path d="M22 44 V20 H36 C41 20 44 23 44 27.5 C44 31.5 41 34.5 36 34.5 H22 M34 34.5 L44 44" stroke="#ffffff" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" />
                <circle cx="46" cy="20" r="3" fill="#38bdf8" />
              </svg>
            </div>
            <div>
              <span className="ryzen-tagline-pill">RISE BEYOND LIMITS.</span>
              <h3 className="ryzen-main-name">RYZEN DYNAMICS</h3>
              <p className="ryzen-my-title">
                Role: <span>Digital Media &amp; Brand Development Associate</span>
              </p>
            </div>
          </div>

          <div className="ryzen-mascot-pill">
            <span className="mascot-star">★</span>
            <span>Creator of Official Ryzo Mascot Concept</span>
          </div>
        </div>

        <div className="ryzen-nav-tabs" role="tablist" aria-label="RYZEN DYNAMICS Sections">
          <button
            role="tab"
            aria-selected={activeTab === 'responsibilities'}
            className={`ryzen-tab-btn ${activeTab === 'responsibilities' ? 'active' : ''}`}
            onClick={() => setActiveTab('responsibilities')}
          >
            My Brand &amp; Media Contributions
          </button>
          <button
            role="tab"
            aria-selected={activeTab === 'mascot'}
            className={`ryzen-tab-btn ${activeTab === 'mascot' ? 'active' : ''}`}
            onClick={() => setActiveTab('mascot')}
          >
            Ryzo Mascot Concept
          </button>
          <button
            role="tab"
            aria-selected={activeTab === 'startup-profile'}
            className={`ryzen-tab-btn ${activeTab === 'startup-profile' ? 'active' : ''}`}
            onClick={() => setActiveTab('startup-profile')}
          >
            Physical AI &amp; Domain Focus
          </button>
          <button
            role="tab"
            aria-selected={activeTab === 'startup-milestones'}
            className={`ryzen-tab-btn ${activeTab === 'startup-milestones' ? 'active' : ''}`}
            onClick={() => setActiveTab('startup-milestones')}
          >
            Company Milestones (6 Recognitions)
          </button>
        </div>
      </div>

      <div className="ryzen-tab-body" role="tabpanel">
        {activeTab === 'responsibilities' && (
          <div className="ryzen-responsibilities-view">
            <div className="responsibilities-editorial">
              <span className="editorial-pill">DIGITAL MEDIA &amp; BRAND DEVELOPMENT ASSOCIATE</span>
              <h4>Shaping the Public Visual Voice of a Physical AI Startup</h4>
              <p>
                At RYZEN DYNAMICS, I serve as the <strong>Digital Media &amp; Brand Development Associate</strong>, developing the visual assets, announcements, brand identity concepts, and creative mascot visuals that help communicate complex physical AI and autonomous robotics initiatives clearly.
              </p>
            </div>

            <div className="contributions-grid">
              <div className="contribution-card">
                <span className="contrib-num">01</span>
                <h5>Social Media Content Planning</h5>
                <p>
                  Structured content calendars and informative posting sequences across official brand channels.
                </p>
              </div>

              <div className="contribution-card">
                <span className="contrib-num">02</span>
                <h5>Poster &amp; Announcement Design</h5>
                <p>
                  Designed promotional posters, key institutional announcements, and structured visual cards aligned with RYZEN&apos;s blue-and-white visual identity.
                </p>
              </div>

              <div className="contribution-card">
                <span className="contrib-num">03</span>
                <h5>Captions &amp; Promotional Content</h5>
                <p>
                  Authored engaging promotional copy, brand captions, and accessible technology explanations.
                </p>
              </div>

              <div className="contribution-card">
                <span className="contrib-num">04</span>
                <h5>Brand Identity &amp; Visual Concepts</h5>
                <p>
                  Developed typography treatments, visual guidelines, and presentation layouts for ecosystem touchpoints.
                </p>
              </div>

              <div className="contribution-card">
                <span className="contrib-num">05</span>
                <h5>Ryzo Mascot Creation (AI-Assisted)</h5>
                <p>
                  Conceived and developed the original Ryzo brand mascot using personal creative imagination paired with AI-assisted illustration tools.
                </p>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'mascot' && (
          <div className="ryzen-mascot-view">
            <div className="mascot-visual-col">
              <div className="mascot-frame">
                {/* Original Ryzo Brand Mascot Visual */}
                <svg
                  viewBox="0 0 200 200"
                  className="mascot-svg"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <circle
                    cx="100"
                    cy="100"
                    r="88"
                    stroke="#38bdf8"
                    strokeWidth="1.5"
                    strokeDasharray="4 4"
                  />
                  <circle
                    cx="100"
                    cy="100"
                    r="75"
                    fill="#0d1b3e"
                    stroke="rgba(255,255,255,0.35)"
                    strokeWidth="2"
                  />

                  {/* Stylized Autonomous Mascot Visor & Fins */}
                  <path
                    d="M60 70 L75 40 L90 65"
                    stroke="#ffffff"
                    strokeWidth="3"
                    strokeLinejoin="round"
                    fill="rgba(56,189,248,0.2)"
                  />
                  <path
                    d="M140 70 L125 40 L110 65"
                    stroke="#ffffff"
                    strokeWidth="3"
                    strokeLinejoin="round"
                    fill="rgba(56,189,248,0.2)"
                  />

                  {/* Head Shield */}
                  <polygon
                    points="100,55 145,80 135,135 100,155 65,135 55,80"
                    fill="#09132c"
                    stroke="#38bdf8"
                    strokeWidth="2.5"
                  />

                  {/* Luminous Optical Eye Band */}
                  <rect
                    x="72"
                    y="90"
                    width="56"
                    height="18"
                    rx="9"
                    fill="#142b61"
                    stroke="#ffffff"
                    strokeWidth="1.5"
                  />
                  <circle cx="86" cy="99" r="4.5" fill="#38bdf8" />
                  <circle cx="114" cy="99" r="4.5" fill="#38bdf8" />

                  {/* Telemetry Accents */}
                  <path
                    d="M80 125 L100 135 L120 125"
                    stroke="#ffffff"
                    strokeWidth="2"
                    strokeLinecap="round"
                  />
                  <line x1="100" y1="135" x2="100" y2="148" stroke="#38bdf8" strokeWidth="2" />
                </svg>

                <div className="mascot-tag">
                  <span>OFFICIAL BRAND CHARACTER</span>
                  <strong>RYZO · THE RYZEN MASCOT</strong>
                </div>
              </div>
            </div>

            <div className="mascot-story-col">
              <span className="editorial-pill">ORIGINAL CONCEPT · AI-ASSISTED CREATION</span>
              <h4>Conceived from Imagination for RYZEN DYNAMICS</h4>
              <p>
                To give RYZEN DYNAMICS an approachable and memorable visual presence across digital platforms and incubators, I conceptualized Ryzo—blending autonomous robotics armor with character warmth.
              </p>
              <div className="mascot-principles">
                <div className="principle-item">
                  <span className="bullet-gold">◆</span>
                  <div>
                    <strong>Symbolism of Physical AI:</strong>
                    <span> Combines clean geometric lines with optical sensor visors reflecting autonomous sensing.</span>
                  </div>
                </div>
                <div className="principle-item">
                  <span className="bullet-gold">◆</span>
                  <div>
                    <strong>AI-Assisted Creative Process:</strong>
                    <span> Originated from imagination and iterated via AI-assisted illustration tools for consistent visual assets.</span>
                  </div>
                </div>
                <div className="principle-item">
                  <span className="bullet-gold">◆</span>
                  <div>
                    <strong>Brand Identity Alignment:</strong>
                    <span> Built around RYZEN&apos;s crisp electric blue and white aesthetic and &ldquo;RISE BEYOND LIMITS.&rdquo; spirit.</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'startup-profile' && (
          <div className="ryzen-startup-view">
            <div className="profile-intro-row">
              <div className="intro-badge-group">
                <span className="profile-label">CORE DOMAIN · EST. OCT 2025</span>
                <h4>Physical AI &amp; Autonomous Systems</h4>
              </div>
              <p className="profile-lead-text">
                RYZEN DYNAMICS is a Tamil Nadu technology startup established in October 2025 focused on Physical AI and Autonomous Systems, carrying the tagline <strong>&ldquo;RISE BEYOND LIMITS.&rdquo;</strong>
              </p>
            </div>

            <div className="flagship-rover-card">
              <div className="flagship-badge-row">
                <span className="flagship-pill">APPLIED R&amp;D DIRECTION</span>
                <span className="status-live">TAMIL NADU ECOSYSTEM</span>
              </div>

              <h5>Autonomous Agricultural Surveillance Systems</h5>
              <p>
                Exploring physical AI mobility paired with multi-spectrum sensing to address agricultural monitoring and crop protection challenges in the field.
              </p>

              <div className="tech-pillars-grid">
                <div className="pillar-item">
                  <span className="pillar-num">01</span>
                  <h6>Physical AI Mobility</h6>
                  <p>Rugged chassis design engineered for field navigation.</p>
                </div>
                <div className="pillar-item">
                  <span className="pillar-num">02</span>
                  <h6>Computer Vision</h6>
                  <p>Real-time perception concepts for target detection.</p>
                </div>
                <div className="pillar-item">
                  <span className="pillar-num">03</span>
                  <h6>Thermal &amp; Night Vision</h6>
                  <p>Low-light monitoring integration for continuous operation.</p>
                </div>
                <div className="pillar-item">
                  <span className="pillar-num">04</span>
                  <h6>Non-Lethal Deterrence</h6>
                  <p>Acoustic and visual signaling concepts for farmland safety.</p>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'startup-milestones' && (
          <div className="ryzen-milestones-view">
            <div className="milestone-disclaimer">
              <span className="disclaimer-icon">ℹ</span>
              <p>
                <strong>Organizational Attribution:</strong> The following honors and milestones are institutional achievements of <strong>RYZEN DYNAMICS</strong>, supported by my brand and digital media work as Digital Media &amp; Brand Development Associate.
              </p>
            </div>

            <div className="milestones-grid">
              <div className="startup-milestone-card highlight">
                <span className="milestone-badge-top">INNOVATION GRANT</span>
                <h4>₹3 Lakh EDII-TN Innovation Voucher</h4>
                <p>
                  Awarded by the Entrepreneurship Development and Innovation Institute – Tamil Nadu (EDII-TN).
                </p>
              </div>

              <div className="startup-milestone-card">
                <span className="milestone-badge-top">PRE-INCUBATION</span>
                <h4>Pre-Incubated at CITIL</h4>
                <p>
                  Selected for pre-incubation support at Chennai Institute of Technology Innovation and Incubation Lab.
                </p>
              </div>

              <div className="startup-milestone-card">
                <span className="milestone-badge-top">PARTNERSHIP</span>
                <h4>Collaboration with CITBIF</h4>
                <p>
                  Established formal incubation collaboration with CIT Business Incubation Forum.
                </p>
              </div>

              <div className="startup-milestone-card highlight">
                <span className="milestone-badge-top">STATE RECOGNITION</span>
                <h4>Recognition from Deputy CM of Maharashtra</h4>
                <p>
                  Commended by the Hon. Deputy Chief Minister of Maharashtra for autonomous systems innovation.
                </p>
              </div>

              <div className="startup-milestone-card">
                <span className="milestone-badge-top">NATIONAL SHOWCASE</span>
                <h4>Pune International Agri Hackathon 2025</h4>
                <p>
                  Selected showcase participant demonstrating agricultural Physical AI concepts.
                </p>
              </div>

              <div className="startup-milestone-card">
                <span className="milestone-badge-top">FIRST-YEAR TRACTION</span>
                <h4>Two LOIs in Inaugural Year</h4>
                <p>
                  Secured two official Letters of Intent (LOIs) within the company&apos;s first year.
                </p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
