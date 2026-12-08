import SectionHeading from '../components/SectionHeading';
import { eventLeadership } from '../data/portfolioData';

export default function EventsSection() {
  return (
    <section className="content-section reveal" id="events">
      <SectionHeading
        number="08"
        label="EVENT LEADERSHIP & MEDIA COVERAGE"
        title={
          <>
            Organising teams.
            <br />
            <span>Coordinating execution across domains.</span>
          </>
        }
        subtitle="Chronological record of specific roles, domain responsibilities, and combined institutional media coordination."
      />

      {/* Prominent 100+ Events Highlight Banner (Accurate Combined Attribution) */}
      <div className="events-aggregate-banner">
        <div className="aggregate-stat-box">
          <span className="agg-num">100+</span>
          <span className="agg-label">EVENTS</span>
        </div>
        <div className="aggregate-copy">
          <h4>100+ EVENTS ACROSS COORDINATION AND MEDIA</h4>
          <p>
            Represents combined contribution across institutional event coordination, Campus TV live media coverage, promotional support, and domain operations alongside team organizers—distinct from individual leadership roles listed below.
          </p>
        </div>
      </div>

      <div className="events-timeline-container">
        <div className="timeline-spine" />

        <div className="timeline-events-list reveal-stagger">
          {eventLeadership.map((ev, index) => {
            const isEventsHead = ev.role === 'Events Head';
            const isDomainLead = ev.role === 'Domain Lead';

            return (
              <div
                key={`${ev.title}-${index}`}
                className={`timeline-event-item reveal-card ${isEventsHead ? 'head-role' : ''} ${
                  isDomainLead ? 'lead-role' : ''
                }`}
              >
                <div className="timeline-node">
                  <span className="node-dot" />
                  <span className="node-year">{ev.year}</span>
                </div>

                <div className="timeline-content-card">
                  <div className="event-card-top-row">
                    <span className="event-cat-badge">{ev.category}</span>
                    <span
                      className={`event-role-pill ${
                        isEventsHead
                          ? 'role-head'
                          : isDomainLead
                          ? 'role-lead'
                          : 'role-member'
                      }`}
                    >
                      {ev.role}
                    </span>
                  </div>

                  <h3 className="event-title">{ev.title}</h3>

                  <p className="event-contribution">{ev.contribution}</p>

                  <div className="event-tags-row">
                    {isEventsHead && (
                      <span className="event-tag highlight">Primary Domain Coordination</span>
                    )}
                    {isDomainLead && (
                      <span className="event-tag highlight">Domain Leadership</span>
                    )}
                    <span className="event-tag">Team Synchronization</span>
                    <span className="event-tag">Operational Execution</span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
