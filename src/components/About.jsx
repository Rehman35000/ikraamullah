import { Reveal, Section } from './Section';
import { aboutStory, profile, stats } from '../data/content';

export default function About() {
  return (
    <Section id="about">
      <div className="about-grid">
        {/* Left: photo + system info */}
        <Reveal>
          <div style={{ position: 'relative', maxWidth: 320, margin: '0 auto' }}>
            {/* Photo with gradient border */}
            <div
              style={{
                position: 'relative',
                padding: 3,
                background: 'linear-gradient(135deg, rgba(0,255,135,0.4), rgba(0,217,255,0.4))',
                borderRadius: 12,
              }}
            >
              <img
                src={profile.photo}
                alt={profile.name}
                loading="lazy"
                style={{
                  width: '100%',
                  borderRadius: 10,
                  display: 'block',
                  filter: 'saturate(0.7) brightness(0.95)',
                }}
              />
            </div>
            {/* System info card */}
            <div
              className="glass"
              style={{
                marginTop: 12,
                padding: '12px 16px',
                fontSize: 'var(--fs-xs)',
                fontFamily: 'JetBrains Mono, monospace',
              }}
            >
              <div style={{ color: '#00ff87' }}>root@ikram ~ $</div>
              <div style={{ color: '#8aab90', marginTop: 4 }}>
                status:{' '}
                <span style={{ color: '#00ff87' }}>available</span>
              </div>
              <div style={{ color: '#8aab90' }}>
                location:{' '}
                <span style={{ color: '#00d9ff' }}>{profile.location}</span>
              </div>
              <div style={{ color: '#8aab90' }}>
                edu:{' '}
                <span style={{ color: '#f0fff4', fontSize: 10 }}>Air Uni, CS</span>
              </div>
              <div style={{ color: '#8aab90' }}>
                exp:{' '}
                <span style={{ color: '#00ff87' }}>3+ years</span>
              </div>
            </div>
          </div>
        </Reveal>

        {/* Right: bio + stats */}
        <Reveal delay={0.1}>
          <div>
            {/* Eyebrow + title */}
            <div
              style={{
                color: '#00ff87',
                fontSize: 'var(--fs-sm)',
                letterSpacing: '0.1em',
                marginBottom: 8,
                fontFamily: 'JetBrains Mono, monospace',
                textTransform: 'uppercase',
              }}
            >
              // ABOUT ME
            </div>
            <h2
              style={{
                color: '#f0fff4',
                fontSize: 'var(--fs-2xl)',
                fontWeight: 700,
                marginBottom: 20,
                lineHeight: 1.2,
              }}
            >
              Building systems that
              <br />
              <span style={{ color: '#00ff87' }}>actually matter</span>
            </h2>

            {/* Bio paragraphs */}
            {aboutStory.map((para, i) => (
              <p
                key={i}
                style={{
                  color: '#8aab90',
                  fontSize: 'var(--fs-md)',
                  lineHeight: 1.75,
                  marginBottom: 16,
                  fontFamily: 'JetBrains Mono, monospace',
                }}
              >
                {para}
              </p>
            ))}

            {/* Stats grid */}
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(2, 1fr)',
                gap: 'var(--gap-sm)',
                margin: '28px 0',
              }}
            >
              {stats.map((stat) => (
                <div
                  key={stat.label}
                  className="glass"
                  style={{ padding: '14px 18px', textAlign: 'center' }}
                >
                  <div
                    style={{
                      color: '#00ff87',
                      fontSize: 'var(--fs-xl)',
                      fontWeight: 800,
                      lineHeight: 1,
                      fontFamily: 'JetBrains Mono, monospace',
                    }}
                  >
                    {stat.value}
                  </div>
                  <div
                    style={{
                      color: '#3a5a42',
                      fontSize: 'var(--fs-xs)',
                      marginTop: 4,
                      fontFamily: 'JetBrains Mono, monospace',
                      letterSpacing: '0.04em',
                    }}
                  >
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>

            {/* Download CV */}
            <a
              href={profile.resume}
              target="_blank"
              rel="noreferrer"
              className="btn-primary"
            >
              {'./download_cv.sh'}
            </a>
          </div>
        </Reveal>
      </div>
    </Section>
  );
}
