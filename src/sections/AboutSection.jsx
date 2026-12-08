import SectionHeading from '../components/SectionHeading';

export default function AboutSection() {
  return (
    <section className="intro-section reveal editorial-about-section" id="about">
      <SectionHeading
        number="01"
        label="ABOUT ME"
        title={
          <>
            Engineering rigor.
            <br />
            Creative instinct.
            <br />
            <span>Boundary-crossing exploration.</span>
          </>
        }
        subtitle="Electronics and Communication Engineering student at Chennai Institute of Technology."
      />

      {/* Asymmetric Editorial Monograph Split */}
      <div className="about-monograph-grid">
        {/* Left Sticky-Styled Editorial Anchor Column */}
        <aside className="about-anchor-col reveal-stagger">
          <blockquote className="about-pullquote">
            <span className="quote-mark-gold">“</span>
            Where clock-cycle silicon precision meets visual storytelling and collaborative leadership.
          </blockquote>

          <div className="about-dossier-rows">
            <div className="dossier-datum">
              <span className="datum-label">INSTITUTION</span>
              <span className="datum-val">Chennai Institute of Technology</span>
            </div>
            <div className="dossier-datum">
              <span className="datum-label">DEPARTMENT</span>
              <span className="datum-val">Electronics &amp; Communication Engineering</span>
            </div>
            <div className="dossier-datum">
              <span className="datum-label">PRIMARY HARDWARE FOCUS</span>
              <span className="datum-val">VLSI, RV32I Verilog RTL &amp; Embedded Robotics</span>
            </div>
            <div className="dossier-datum">
              <span className="datum-label">CREATIVE &amp; BRAND ASSOCIATION</span>
              <span className="datum-val">RYZEN DYNAMICS &amp; Campus TV</span>
            </div>
          </div>
        </aside>

        {/* Right Narrative & Architectural Ruled Principles */}
        <div className="about-narrative-col">
          <div className="about-prose-stack">
            <p className="about-paragraph highlight">
              I am Gantharuban S, an Electronics and Communication Engineering student at Chennai Institute of Technology. I approach engineering not merely as a degree syllabus, but as a discipline of continuous hands-on creation, hardware simulation, and structured problem solving.
            </p>

            <p className="about-paragraph">
              My technical focus centers on semiconductor and VLSI engineering, processor architecture, synthesizable RTL design, embedded systems, robotics, and applied artificial intelligence. I enjoy understanding how silicon executes logic from the ground up—from clock cycles and ALU instruction decoding to tracked rover control and sensor fail-safes.
            </p>

            <p className="about-paragraph">
              Crucially, my worldview is not confined within traditional engineering borders. I am deeply invested in cinematography, video editing, visual brand identity, and college event management. Whether verifying instruction suites in Verilator, coordinating media coverage for campus symposiums, or shaping brand concepts for a Physical AI startup, I thrive where technical logic meets creative expression.
            </p>
          </div>

          {/* Horizontal Ruled Principles (Editorial List, No Card Grid) */}
          <div className="about-principles-ledger reveal-stagger">
            <div className="ledger-row">
              <span className="ledger-num">01</span>
              <div className="ledger-copy">
                <h5>Learn by Building</h5>
                <p>Theoretical knowledge validated through hardware prototypes, Verilog RTL simulation, and real-world trials.</p>
              </div>
            </div>
            <div className="ledger-row">
              <span className="ledger-num">02</span>
              <div className="ledger-copy">
                <h5>Experiment Relentlessly</h5>
                <p>Testing instruction edge cases, exploring emerging ML pipelines, and refining visual composition.</p>
              </div>
            </div>
            <div className="ledger-row">
              <span className="ledger-num">03</span>
              <div className="ledger-copy">
                <h5>Collaborate &amp; Communicate</h5>
                <p>Coordinating student event domains, synchronizing media teams, and translating technology clearly.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
