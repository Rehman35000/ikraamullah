import { useState } from 'react';
import { motion } from 'framer-motion';
import { Reveal, Section, SectionHeading } from './Section';
import { projects } from '../data/content';

function thumbFallback(title) {
  const initials = title
    .split(' ')
    .slice(0, 2)
    .map((w) => w[0])
    .join('')
    .toUpperCase();
  const svg = `<svg xmlns='http://www.w3.org/2000/svg' width='1200' height='675'>
    <defs><linearGradient id='g' x1='0' y1='0' x2='1' y2='1'>
      <stop offset='0' stop-color='#00ff87'/><stop offset='1' stop-color='#00d9ff'/>
    </linearGradient></defs>
    <rect width='1200' height='675' fill='#060a08'/>
    <rect width='1200' height='675' fill='url(#g)' opacity='0.08'/>
    <text x='600' y='372' font-family='JetBrains Mono, monospace' font-size='120'
      font-weight='700' fill='#00ff87' fill-opacity='0.3' text-anchor='middle'>${initials}</text>
  </svg>`;
  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
}

function ProjectCard({ project, delay }) {
  const [hovered, setHovered] = useState(false);

  return (
    <Reveal delay={delay} className="h-full">
      <motion.div
        className="glass border-glow"
        style={{
          overflow: 'hidden',
          borderRadius: 'var(--radius)',
          cursor: 'default',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
        }}
        whileHover={{ y: -4 }}
        transition={{ duration: 0.2 }}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
      >
        {/* Image */}
        <div
          style={{
            position: 'relative',
            height: 220,
            overflow: 'hidden',
            background: '#0a110e',
            flexShrink: 0,
          }}
        >
          <img
            src={project.image}
            alt={project.title}
            loading="lazy"
            onError={(e) => {
              e.currentTarget.onerror = null;
              e.currentTarget.src = thumbFallback(project.title);
            }}
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              opacity: hovered ? 0.85 : 0.65,
              filter: hovered ? 'saturate(0.7) brightness(0.95)' : 'saturate(0.4) brightness(0.9)',
              transition: 'all 0.4s',
            }}
          />
          {/* Bottom gradient overlay */}
          <div
            style={{
              position: 'absolute',
              bottom: 0,
              left: 0,
              right: 0,
              height: '50%',
              background: 'linear-gradient(to bottom, transparent, #0a110e)',
            }}
          />
          {/* Hover action buttons */}
          <div
            style={{
              position: 'absolute',
              inset: 0,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 10,
              opacity: hovered ? 1 : 0,
              transition: 'opacity 0.3s',
            }}
          >
            {project.demo && (
              <a
                href={project.demo}
                target="_blank"
                rel="noreferrer"
                onClick={(e) => e.stopPropagation()}
                style={{
                  background: 'rgba(0, 255, 135, 0.9)',
                  color: '#000',
                  fontSize: 'var(--fs-xs)',
                  fontWeight: 700,
                  padding: '7px 14px',
                  borderRadius: 4,
                  textDecoration: 'none',
                  fontFamily: 'JetBrains Mono, monospace',
                  letterSpacing: '0.06em',
                }}
              >
                ↗ LIVE
              </a>
            )}
            {project.repo && (
              <a
                href={project.repo}
                target="_blank"
                rel="noreferrer"
                onClick={(e) => e.stopPropagation()}
                style={{
                  background: 'rgba(0, 0, 0, 0.8)',
                  color: '#00ff87',
                  fontSize: 'var(--fs-xs)',
                  fontWeight: 700,
                  padding: '7px 14px',
                  borderRadius: 4,
                  textDecoration: 'none',
                  border: '1px solid rgba(0,255,135,0.3)',
                  fontFamily: 'JetBrains Mono, monospace',
                  letterSpacing: '0.06em',
                }}
              >
                {'{ }'} CODE
              </a>
            )}
          </div>
        </div>

        {/* Card content */}
        <div style={{ padding: '20px 24px', flex: 1, display: 'flex', flexDirection: 'column' }}>
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'flex-start',
              marginBottom: 10,
            }}
          >
            <h3 style={{ color: '#f0fff4', fontSize: 'var(--fs-lg)', fontWeight: 700, flex: 1, marginRight: 12 }}>
              {project.title}
            </h3>
            <div style={{ display: 'flex', gap: 8, flexShrink: 0 }}>
              {project.demo && (
                <a
                  href={project.demo}
                  target="_blank"
                  rel="noreferrer"
                  style={{
                    color: '#00ff87',
                    fontSize: 10,
                    textDecoration: 'none',
                    fontFamily: 'JetBrains Mono, monospace',
                    letterSpacing: '0.06em',
                    whiteSpace: 'nowrap',
                  }}
                >
                  [↗ LIVE]
                </a>
              )}
            </div>
          </div>
          <p
            style={{
              color: '#8aab90',
              fontSize: 'var(--fs-sm)',
              lineHeight: 1.65,
              marginBottom: 16,
              flex: 1,
            }}
          >
            {project.description}
          </p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
            {project.tags.map((tag) => (
              <span key={tag} className="skill-tag">
                {tag}
              </span>
            ))}
          </div>
        </div>
      </motion.div>
    </Reveal>
  );
}

export default function Projects() {
  return (
    <Section id="projects">
      <SectionHeading
        eyebrow="FEATURED WORK"
        title="Things I've Built"
        subtitle="A selection of projects that showcase how I design, engineer and automate."
      />

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(clamp(280px, 44%, 560px), 1fr))',
          gap: 'var(--gap)',
        }}
      >
        {projects.map((project, i) => (
          <ProjectCard key={project.title} project={project} delay={(i % 2) * 0.08} />
        ))}
      </div>
    </Section>
  );
}
