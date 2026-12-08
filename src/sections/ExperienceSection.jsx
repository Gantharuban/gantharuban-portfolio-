import SectionHeading from '../components/SectionHeading';
import RyzenShowcase from '../components/RyzenShowcase';
import { professionalExperience } from '../data/portfolioData';

export default function ExperienceSection() {
  const internships = professionalExperience.filter(
    (exp) => exp.organization !== 'RYZEN DYNAMICS'
  );

  return (
    <section className="content-section reveal" id="experience">
      <SectionHeading
        number="04"
        label="PROFESSIONAL EXPERIENCE & BRAND DEVELOPMENT"
        title={
          <>
            Startup media strategy.
            <br />
            <span>Semiconductor & systems exposure.</span>
          </>
        }
        subtitle="Contributing to physical AI brand communication alongside intensive technical internships."
      />

      {/* RYZEN DYNAMICS IN-DEPTH BRAND & STARTUP SHOWCASE */}
      <div className="experience-featured-block">
        <RyzenShowcase />
      </div>

      {/* TECHNICAL INTERNSHIPS LIST */}
      <div className="internships-wrapper">
        <h4 className="internships-heading">TECHNICAL INTERNSHIPS & PROFESSIONAL TRAINING</h4>
        <div className="internships-grid">
          {internships.map((internship) => (
            <article key={internship.organization} className="internship-card">
              <div className="internship-head">
                <span className="internship-period">{internship.period}</span>
                <span className="internship-cat">{internship.category}</span>
              </div>

              <h4 className="internship-position">{internship.position}</h4>
              <h5 className="internship-org">
                {internship.organization} · <span>{internship.location}</span>
              </h5>

              <p className="internship-overview">{internship.overview}</p>

              <div className="internship-bullets">
                <span className="bullets-title">Key Responsibilities & Highlights:</span>
                <ul>
                  {internship.myResponsibilities.map((resp, idx) => (
                    <li key={idx}>
                      <span className="bullet-dash">―</span>
                      <span>{resp}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
