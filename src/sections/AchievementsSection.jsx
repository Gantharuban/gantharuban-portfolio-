import SectionHeading from '../components/SectionHeading';
import { achievements } from '../data/portfolioData';

export default function AchievementsSection() {
  return (
    <section className="content-section reveal" id="achievements">
      <SectionHeading
        number="05"
        label="RECOGNITIONS & MILESTONES"
        title={
          <>
            Milestones earned through
            <br />
            <span>collaboration, competition, &amp; research.</span>
          </>
        }
        subtitle="Transparently demarcated between individual technical recognitions and startup milestones at RYZEN DYNAMICS."
      />

      {/* Asymmetric 2-Column Editorial Distinction Ledger */}
      <div className="achievements-ledger-layout">
        {/* Column A: Individual Technical & Academic Distinctions */}
        <div className="ledger-column individual-ledger">
          <div className="ledger-col-header">
            <span className="group-badge red">TECHNICAL &amp; ACADEMIC MILESTONES</span>
            <p className="group-description">
              Individual and team achievements earned through peer-reviewed IEEE publication, national robotics racing, and embedded certifications.
            </p>
          </div>

          <div className="distinction-entries reveal-stagger">
            {achievements.academicAchievements.map((item) => (
              <article key={item.number} className="distinction-entry reveal-card">
                <div className="distinction-index-col">
                  <span className="distinction-num">{item.number}</span>
                </div>
                <div className="distinction-body-col">
                  <span className="association-pill academic">{item.association}</span>
                  <h4 className="item-title">{item.title}</h4>
                  <p className="item-detail">{item.detail}</p>
                </div>
              </article>
            ))}
          </div>
        </div>

        {/* Column B: Demarcated Startup Milestones (RYZEN DYNAMICS) */}
        <div className="ledger-column startup-ledger">
          <div className="ledger-col-header">
            <span className="group-badge gold">RYZEN DYNAMICS · COMPANY MILESTONES</span>
            <p className="group-description">
              Organizational recognitions and funding vouchers achieved by <strong>RYZEN DYNAMICS</strong>, supported in my role as Digital Media &amp; Brand Development Associate.
            </p>
          </div>

          <div className="startup-ledger-rows reveal-stagger">
            {achievements.startupAchievements.map((item) => (
              <article key={item.number} className="startup-ledger-row reveal-card">
                <span className="ledger-row-num">{item.number}</span>
                <div className="ledger-row-content">
                  <h5>{item.title}</h5>
                  <p>{item.detail}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
