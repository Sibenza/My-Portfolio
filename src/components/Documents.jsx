import { documents } from '../data/portfolioData';
import Reveal from './Reveal';
import SectionHeading from './SectionHeading';

export default function Documents() {
  return (
    <section id="documents" className="section">
      <SectionHeading
        index="05 — Documents"
        title="Resume & Qualifications"
        subtitle="View or download my official documents."
      />

      <div className="about__grid"> {/* Reusing your existing grid class */}
        {documents.map((doc, i) => (
          <Reveal key={doc.title} delay={i * 100}>
            <article className="softcard" style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <div>
                <h4 style={{ marginBottom: '0.5rem' }}>{doc.title}</h4>
                <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary, #a1a1aa)', marginBottom: '0.5rem' }}>
                  {doc.description}
                </p>
                <span className="tag" style={{ fontSize: '0.75rem' }}>{doc.type}</span>
              </div>
              
              <div style={{ display: 'flex', gap: '0.75rem', marginTop: 'auto' }}>
                {/* View Button - Opens in a new tab */}
                <a 
                  href={doc.fileUrl} 
                  target="_blank" 
                  rel="noreferrer" 
                  className="btn btn--primary"
                  style={{ padding: '0.5rem 1rem', fontSize: '0.85rem', flex: 1, textAlign: 'center' }}
                >
                  View
                </a>
                
                {/* Download Button - Forces download */}
                <a 
                  href={doc.fileUrl} 
                  download 
                  className="btn btn--ghost"
                  style={{ padding: '0.5rem 1rem', fontSize: '0.85rem', flex: 1, textAlign: 'center' }}
                >
                  Download
                </a>
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}