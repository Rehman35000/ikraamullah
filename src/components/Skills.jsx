import { Reveal, Section, SectionHeading } from './Section';
import { skillGroups } from '../data/content';

export default function Skills() {
  return (
    <Section id="skills">
      <SectionHeading
        eyebrow="TOOLKIT"
        title="Tech I Work With"
        subtitle="A toolkit I use to design, build, ship and automate modern products."
      />

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(clamp(260px, 22vw, 360px), 1fr))',
          gap: 'var(--gap)',
        }}
      >
        {skillGroups.map((group, i) => (
          <Reveal key={group.title} delay={(i % 3) * 0.07}>
            <div
              className="glass"
              style={{
                padding: '20px 22px',
                borderRadius: 'var(--radius)',
                transition: 'border-color 0.3s, box-shadow 0.3s',
                height: '100%',
              }}
            >
              {/* Category header */}
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 10,
                  marginBottom: 14,
                }}
              >
                <span style={{ color: '#00ff87', fontSize: 'var(--fs-sm)' }}>▸</span>
                <span
                  style={{
                    color: '#f0fff4',
                    fontSize: 'var(--fs-md)',
                    fontWeight: 700,
                    fontFamily: 'JetBrains Mono, monospace',
                  }}
                >
                  {group.title}
                </span>
              </div>
              {/* Skill tags */}
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                {group.skills.map((skill) => (
                  <span key={skill} className="skill-tag">
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
