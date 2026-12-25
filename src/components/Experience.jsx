import { Reveal, Section, SectionHeading } from './Section';
import { timeline } from '../data/content';

function TimelineEntry({ entry, delay }) {
  const isEdu = entry.type === 'education';
  const dotColor = isEdu ? '#00d9ff' : '#00ff87';

  return (
    <Reveal delay={delay}>
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'clamp(100px, 14vw, 180px) 1fr',
          gap: 24,
          padding: '24px 0',
          borderBottom: '1px solid rgba(0, 255, 135, 0.07)',
        }}
        className="timeline-entry"
      >
        {/* Left: date + org */}
        <div
          style={{
            textAlign: 'right',
            paddingRight: 24,
            borderRight: '2px solid rgba(0, 255, 135, 0.15)',
          }}
        >
          <div
            style={{
              color: isEdu ? '#00d9ff' : '#00ff87',
              fontSize: 'var(--fs-sm)',
              marginBottom: 4,
              fontFamily: 'JetBrains Mono, monospace',
            }}
          >
            {entry.period}
          </div>
          <div
            style={{
              color: '#3a5a42',
              fontSize: 'var(--fs-xs)',
              fontFamily: 'JetBrains Mono, monospace',
            }}
          >
            {entry.org}
          </div>
        </div>

        {/* Right: role + description */}
        <div style={{ position: 'relative', paddingLeft: 24 }}>
          {/* Dot on the timeline line */}
          <div
            style={{
              position: 'absolute',
              left: -6,
              top: 4,
              width: 12,
              height: 12,
              borderRadius: '50%',
              background: dotColor,
              boxShadow: `0 0 10px ${dotColor}66`,
              flexShrink: 0,
            }}
          />

          <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 6, flexWrap: 'wrap' }}>
            <div
              style={{
                color: '#f0fff4',
                fontSize: 'var(--fs-md)',
                fontWeight: 700,
                fontFamily: 'JetBrains Mono, monospace',
              }}
            >
              {entry.title}
            </div>
            {isEdu && (
              <span
                style={{
                  background: 'rgba(0, 217, 255, 0.1)',
                  color: '#00d9ff',
                  fontSize: 9,
                  padding: '2px 8px',
                  borderRadius: 3,
                  border: '1px solid rgba(0, 217, 255, 0.3)',
                  fontFamily: 'JetBrains Mono, monospace',
                  letterSpacing: '0.06em',
                  flexShrink: 0,
                }}
              >
                EDU
              </span>
            )}
          </div>

          <p
            style={{
              color: '#8aab90',
              fontSize: 'var(--fs-sm)',
              lineHeight: 1.65,
              fontFamily: 'JetBrains Mono, monospace',
            }}
          >
            {entry.description}
          </p>
        </div>
      </div>
    </Reveal>
  );
}

export default function Experience() {
  return (
    <Section id="experience">
      <SectionHeading
        eyebrow="TIMELINE"
        title="Experience & Education"
        subtitle="My journey so far — where I've worked and what I've studied."
      />

      <div style={{ maxWidth: 800, margin: '0 auto' }}>
        {timeline.map((entry, i) => (
          <TimelineEntry
            key={`${entry.title}-${entry.period}`}
            entry={entry}
            delay={(i % 4) * 0.06}
          />
        ))}
      </div>

      <style>{`
        @media (max-width: 600px) {
          .timeline-entry {
            grid-template-columns: 1fr !important;
          }
          .timeline-entry > div:first-child {
            text-align: left !important;
            padding-right: 0 !important;
            border-right: none !important;
            border-bottom: 1px solid rgba(0, 255, 135, 0.1);
            padding-bottom: 8px;
            margin-bottom: 4px;
          }
        }
      `}</style>
    </Section>
  );
}
