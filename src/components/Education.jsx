import { education } from '../data/portfolioData';
import Reveal from './Reveal';
import SectionHeading from './SectionHeading';

export default function Education() {
  return (
    <section id="education" className="section">
      <SectionHeading
        index="04 — Education"
        title="Academic background"
        subtitle="Where the foundations were laid."
      />

      <div className="timeline">
        {education.map((item, i) => (
          <Reveal key={item.title} delay={i * 100}>
            <article className="tl-item">
              <div className="tl-marker" />
              <span className="tl-period">{item.period}</span>
              <h3 className="tl-title">{item.title}</h3>
              <p className="tl-org">{item.org}</p>
              {item.detail && <p className="tl-detail">{item.detail}</p>}

              {/* NEW: Render Academic Highlights (Transcript Grades) */}
              {item.academicHighlights && item.academicHighlights.length > 0 && (
                <div style={{ marginTop: '1.5rem', marginBottom: '1.5rem' }}>
                  <h4 style={{ fontSize: '0.9rem', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '0.75rem', opacity: 0.8 }}>
                    Academic Highlights
                  </h4>
                  <ul style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', listStyle: 'none', padding: 0, margin: 0 }}>
                    {item.academicHighlights.map((highlight, idx) => (
                      <li key={idx} style={{ display: 'flex', gap: '0.5rem', alignItems: 'flex-start', fontSize: '0.95rem', color: 'var(--text-secondary, #a1a1aa)' }}>
                        <span style={{ color: 'var(--accent, #2ee6a8)' }}>▸</span> 
                        <span>{highlight}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {item.coursework.length > 0 && (
                <div className="tl-coursework">
                  <h4>Relevant Coursework</h4>
                  <div className="chips">
                    {item.coursework.map((c) => (
                      <span key={c} className="chip chip--sm">
                        {c}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}