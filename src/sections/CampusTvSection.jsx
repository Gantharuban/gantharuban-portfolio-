import SectionHeading from '../components/SectionHeading';
import { campusTvExperience } from '../data/portfolioData';

export default function CampusTvSection() {
  return (
    <section className="content-section reveal" id="campus-tv">
      <SectionHeading
        number="07"
        label="CAMPUS MEDIA & COORDINATION"
        title={
          <>
            Campus TV.
            <br />
            <span>Documenting the spirit of college life.</span>
          </>
        }
        subtitle="Event coordination, student interviews, and live media coverage across major institutional activities."
      />

      <div className="campus-tv-card">
        <div className="campus-tv-info">
          <div className="tv-badge-row">
            <span className="tv-role-badge">EVENT COORDINATOR</span>
            <span className="tv-org-badge">CAMPUS TV · CHENNAI INSTITUTE OF TECHNOLOGY</span>
            <span className="tv-period-badge">{campusTvExperience.period}</span>
          </div>

          <h3 className="tv-title">Showcasing Campus Life &amp; Student Activities</h3>

          <p className="tv-about">{campusTvExperience.aboutClub}</p>

          <div className="tv-activities-grid">
            {campusTvExperience.involvement.map((activity, idx) => (
              <div key={idx} className="tv-activity-card">
                <span className="activity-num">0{idx + 1}</span>
                <p className="activity-text">{activity}</p>
              </div>
            ))}
          </div>

          {/* Institutional Compliance Notice */}
          <div className="compliance-notice-box">
            <div className="notice-icon-wrapper">
              <span>⚖</span>
            </div>
            <div className="notice-content">
              <strong>Institutional Media Privacy Governance</strong>
              <p>{campusTvExperience.mediaNotice}</p>
            </div>
          </div>
        </div>

        {/* Clean Role & Governance Summary Panel (No Fake Film Props) */}
        <div className="campus-tv-visual-slate">
          <div className="slate-card">
            <div className="slate-top">
              <span className="slate-scene">INSTITUTIONAL MEDIA</span>
              <span className="slate-take">CIT CHENNAI</span>
            </div>
            <div className="slate-middle">
              <h4>CAMPUS TV</h4>
              <p>Role: Event Coordinator</p>
              <div className="slate-specs">
                <span>EVENT COORDINATION</span>
                <span>INTERVIEWS</span>
                <span>LIVE COVERAGE</span>
              </div>
            </div>
            <div className="slate-bottom">
              <span>{campusTvExperience.period}</span>
              <span>PERMISSION-FIRST MEDIA</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
