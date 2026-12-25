import { Reveal, Section, SectionHeading } from './Section';
import { certifications } from '../data/content';

export default function Certifications() {
  return (
    <Section id="certifications">
      <SectionHeading
        eyebrow="CREDENTIALS"
        title="Certificates & Licences"
        subtitle="Credentials I've earned to sharpen and validate my skills."
      />

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(clamp(260px, 24vw, 360px), 1fr))',
          gap: 'var(--gap)',
        }}
      >
        {certifications.map((cert, i) => (
          <Reveal key={cert.title} delay={(i % 3) * 0.07}>
            <div
              className="glass"
              style={{
                overflow: 'hidden',
                borderRadius: 'var(--radius)',
                height: '100%',
                display: 'flex',
                flexDirection: 'column',
              }}
            >
              {/* Image preview */}
              {cert.image && (
                <div style={{ height: 130, overflow: 'hidden', background: '#0a110e', flexShrink: 0 }}>
                  <img
                    src={cert.image}
                    alt={`${cert.title} certificate`}
                    loading="lazy"
                    style={{
                      width: '100%',
                      height: '100%',
                      objectFit: 'cover',
                      opacity: 0.7,
                      filter: 'saturate(0.4)',
                      transition: 'all 0.3s',
                    }}
                    onMouseEnter={(e) => {
                      e.target.style.opacity = '0.95';
                      e.target.style.filter = 'saturate(0.8)';
                    }}
                    onMouseLeave={(e) => {
                      e.target.style.opacity = '0.7';
                      e.target.style.filter = 'saturate(0.4)';
                    }}
                  />
                </div>
              )}

              <div style={{ padding: '16px 18px', flex: 1, display: 'flex', flexDirection: 'column' }}>
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    marginBottom: 6,
                  }}
                >
                  <span
                    style={{
                      color: '#00ff87',
                      fontSize: 9,
                      letterSpacing: '0.1em',
                      fontFamily: 'JetBrains Mono, monospace',
                    }}
                  >
                    [✓ VERIFIED]
                  </span>
                  <span
                    style={{
                      color: '#3a5a42',
                      fontSize: 9,
                      fontFamily: 'JetBrains Mono, monospace',
                    }}
                  >
                    {cert.year}
                  </span>
                </div>
                <div
                  style={{
                    color: '#f0fff4',
                    fontSize: 'var(--fs-sm)',
                    fontWeight: 700,
                    lineHeight: 1.4,
                    marginBottom: 4,
                    fontFamily: 'JetBrains Mono, monospace',
                    flex: 1,
                  }}
                >
                  {cert.title}
                </div>
                <div
                  style={{
                    color: '#3a5a42',
                    fontSize: 9,
                    marginBottom: 12,
                    fontFamily: 'JetBrains Mono, monospace',
                  }}
                >
                  {cert.issuer}
                </div>
                {cert.url && (
                  <a
                    href={cert.url}
                    target="_blank"
                    rel="noreferrer"
                    style={{
                      color: '#00ff87',
                      fontSize: 10,
                      textDecoration: 'none',
                      border: '1px solid rgba(0, 255, 135, 0.2)',
                      padding: '4px 10px',
                      borderRadius: 4,
                      transition: 'all 0.2s',
                      fontFamily: 'JetBrains Mono, monospace',
                      display: 'inline-block',
                      letterSpacing: '0.04em',
                      alignSelf: 'flex-start',
                    }}
                    onMouseEnter={(e) => {
                      e.target.style.borderColor = '#00ff87';
                      e.target.style.background = 'rgba(0, 255, 135, 0.06)';
                    }}
                    onMouseLeave={(e) => {
                      e.target.style.borderColor = 'rgba(0, 255, 135, 0.2)';
                      e.target.style.background = 'transparent';
                    }}
                  >
                    Verify ↗
                  </a>
                )}
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
