import { motion } from 'framer-motion';
import { projects } from '../data/content';

export default function Projects() {
  return (
    <section
      id="projects"
      className="section-outer"
      style={{ padding: '80px 24px', maxWidth: '1200px', margin: '0 auto' }}
    >
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
      >
        {/* Section header */}
        <div style={{ marginBottom: '40px', fontFamily: 'JetBrains Mono, monospace' }}>
          <div style={{ color: '#3d7d3d', fontSize: '12px', marginBottom: '4px' }}>
            ┌──(root㉿ikram)-[~/projects]
          </div>
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '10px',
              marginBottom: '8px',
            }}
          >
            <span style={{ color: '#00ff41' }}>└─$</span>
            <span style={{ color: '#7fff7f', fontSize: '14px' }}>ls -la ./projects</span>
          </div>
          <div style={{ color: '#3d7d3d', fontSize: '11px' }}>
            total {projects.length} | drwxr-xr-x root root | Last modified: 2026
          </div>
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 500px), 1fr))',
            gap: '20px',
          }}
        >
          {projects.map((project, i) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.4 }}
              className="terminal"
              style={{ transition: 'border-color 0.3s, box-shadow 0.3s' }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = '#00ff4133';
                e.currentTarget.style.boxShadow = '0 0 20px #00ff4111';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = '#0a2a0a';
                e.currentTarget.style.boxShadow = 'none';
              }}
            >
              {/* Terminal header */}
              <div className="terminal-header" style={{ justifyContent: 'space-between' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <span className="terminal-dot terminal-dot-red" />
                  <span className="terminal-dot terminal-dot-yellow" />
                  <span className="terminal-dot terminal-dot-green" />
                </div>
                <span
                  style={{
                    color: '#3d7d3d',
                    fontSize: '11px',
                    fontFamily: 'JetBrains Mono, monospace',
                  }}
                >
                  project-{String(i + 1).padStart(2, '0')}.config
                </span>
                <div style={{ display: 'flex', gap: '10px' }}>
                  {project.demo && (
                    <a
                      href={project.demo}
                      target="_blank"
                      rel="noreferrer"
                      style={{
                        color: '#00ff41',
                        fontSize: '11px',
                        textDecoration: 'none',
                        fontFamily: 'JetBrains Mono, monospace',
                        border: '1px solid #00ff4133',
                        padding: '3px 10px',
                        borderRadius: '3px',
                        transition: 'all 0.2s',
                      }}
                      onMouseEnter={(e) => {
                        e.target.style.background = '#001a00';
                        e.target.style.boxShadow = '0 0 8px #00ff4133';
                      }}
                      onMouseLeave={(e) => {
                        e.target.style.background = 'transparent';
                        e.target.style.boxShadow = 'none';
                      }}
                    >
                      [LIVE]
                    </a>
                  )}
                  {project.repo && (
                    <a
                      href={project.repo}
                      target="_blank"
                      rel="noreferrer"
                      style={{
                        color: '#00d9ff',
                        fontSize: '11px',
                        textDecoration: 'none',
                        fontFamily: 'JetBrains Mono, monospace',
                        border: '1px solid #00d9ff33',
                        padding: '3px 10px',
                        borderRadius: '3px',
                        transition: 'all 0.2s',
                      }}
                    >
                      [REPO]
                    </a>
                  )}
                </div>
              </div>

              {/* Project image */}
              {project.image && (
                <div
                  style={{
                    position: 'relative',
                    overflow: 'hidden',
                    height: '200px',
                    background: '#0a0a0a',
                  }}
                >
                  <img
                    src={project.image}
                    alt={project.title}
                    loading="lazy"
                    style={{
                      width: '100%',
                      height: '100%',
                      objectFit: 'cover',
                      opacity: 0.7,
                      filter: 'saturate(0.3) brightness(0.8)',
                      transition: 'all 0.4s',
                    }}
                    onMouseEnter={(e) => {
                      e.target.style.opacity = '1';
                      e.target.style.filter = 'saturate(0.8) brightness(1)';
                    }}
                    onMouseLeave={(e) => {
                      e.target.style.opacity = '0.7';
                      e.target.style.filter = 'saturate(0.3) brightness(0.8)';
                    }}
                    onError={(e) => {
                      e.target.style.display = 'none';
                    }}
                  />
                  <div
                    style={{
                      position: 'absolute',
                      inset: 0,
                      background: 'linear-gradient(to bottom, transparent 50%, #0d0d0d)',
                      pointerEvents: 'none',
                    }}
                  />
                </div>
              )}

              {/* Content */}
              <div
                style={{ padding: '20px', fontFamily: 'JetBrains Mono, monospace' }}
              >
                <div
                  style={{
                    color: '#00ff41',
                    fontSize: '13px',
                    marginBottom: '4px',
                    textShadow: '0 0 10px #00ff4155',
                  }}
                >
                  <span style={{ color: '#3d7d3d' }}>drwxr-xr-x</span>{' '}
                  <span style={{ color: '#00d9ff' }}>{project.title}</span>
                </div>
                <div
                  style={{
                    color: '#7fff7f',
                    fontSize: '12px',
                    lineHeight: '1.6',
                    marginBottom: '16px',
                  }}
                >
                  {project.description}
                </div>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                  {project.tags.map((tag) => (
                    <span key={tag} className="tag" style={{ fontSize: '10px' }}>
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
