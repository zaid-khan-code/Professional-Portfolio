import { B } from "./Build";
import { defaults as d } from "../data/content";
import { credentialGroups } from "../data/timeline";
export function Credentials() {
  return (
    <section id="awards" className="section credentials-timeline">
      <div className="section-label">
        <B>02 / CREDENTIALS & TRAINING</B>
        <B>LEARNING, YEAR BY YEAR</B>
      </div>
      <B>
        <h2 className="display">
          THE LEARNING.
          <br />
          <em>THE FOUNDATION.</em>
        </h2>
      </B>
      <div className="chronology" data-live-timeline>
        {credentialGroups.map((group) => (
          <div className="year-group" key={group.year}>
            <B className="timeline-year">
              <span className="display">{group.year}</span>
              <small>{group.entries.length} RECORDS</small>
            </B>
            <div className="timeline-track">
              <B type="LINE_DRAW" className="timeline-spine" />
              {group.entries.map((c) => (
                <article
                  className="timeline-entry"
                  data-timeline-entry
                  key={c.name}
                >
                  <B type="LINE_DRAW" className="timeline-connector" />
                  <B type="RECTANGLE_DRAW" className="timeline-node" />
                  <B className="micro accent">
                    {c.kind.toUpperCase()} ·{" "}
                    <time dateTime={c.issueDate}>{c.period}</time>
                  </B>
                  <B>
                    <h3 className="display">{c.name}</h3>
                  </B>
                  <B className="issuer">{c.organization}</B>
                  {c.credentialId && (
                    <B className="micro muted">
                      CREDENTIAL ID · {c.credentialId}
                    </B>
                  )}
                  {c.description && (
                    <B className="micro muted">{c.description}</B>
                  )}
                  {c.url && (
                    <B>
                      <a
                        className="outline-link"
                        href={c.url}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        VIEW CREDENTIAL ↗
                      </a>
                    </B>
                  )}
                </article>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
export function Career() {
  return (
    <section id="experience" className="section journey">
      <div className="section-label">
        <B>04 / PROFESSIONAL JOURNEY</B>
        <B>EXPERIENCE & COLLABORATION</B>
      </div>
      <div className="journey-title">
        <B>
          <h2 className="display">
            KEEP MOVING.
            <br />
            <em>KEEP BUILDING.</em>
          </h2>
        </B>
      </div>
      <div className="career-timeline chronology" data-live-timeline>
        <B type="LINE_DRAW" className="timeline-spine" />
        {d.experience.entries.map((e) => (
          <article
            className="career-entry timeline-entry"
            data-timeline-entry
            key={e.name}
          >
            <B type="RECTANGLE_DRAW" className="timeline-node" />
            <B type="LINE_DRAW" className="timeline-connector" />
            <B className="career-date">
              <time>{e.period}</time>
            </B>
            <div className="career-content">
              <B>
                <h3 className="display">{e.name}</h3>
              </B>
              <B className="issuer">{e.organization}</B>
              <B className="career-copy muted">{e.description}</B>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
