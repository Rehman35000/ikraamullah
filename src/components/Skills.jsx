import { motion } from 'framer-motion';
import { skillGroups } from '../data/content';

export default function Skills() {
  return (
    <section
      id="skills"
      className="section-outer"
      style={{ padding: '80px 24px', maxWidth: '1200px', margin: '0 auto' }}
    >
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
      >
        <div style={{ marginBottom: '40px', fontFamily: 'JetBrains Mono, monospace' }}>
          <div style={{ color: '#3d7d3d', fontSize: '12px', marginBottom: '4px' }}>
            ┌──(root㉿ikram)-[~/skills]
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <span style={{ color: '#00ff41' }}>└─$</span>
            <span style={{ color: '#7fff7f', fontSize: '14px' }}>
              tree ./tech-stack --depth 2
            </span>
          </div>
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns:
              'repeat(auto-fill, minmax(min(100%, 320px), 1fr))',
            gap: '16px',
          }}
        >
          {skillGroups.map((group, i) => (
            <motion.div
              key={group.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08, duration: 0.4 }}
              className="terminal"
              style={{ transition: 'border-color 0.3s, box-shadow 0.3s' }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = '#00ff4133';
                e.currentTarget.style.boxShadow = '0 0 15px #00ff4111';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = '#0a2a0a';
                e.currentTarget.style.boxShadow = 'none';
              }}
            >
              <div className="terminal-header">
                <span className="terminal-dot terminal-dot-red" />
                <span className="terminal-dot terminal-dot-yellow" />
                <span className="terminal-dot terminal-dot-green" />
                <span
                  style={{
                    marginLeft: '12px',
                    color: '#3d7d3d',
                    fontSize: '11px',
                    fontFamily: 'JetBrains Mono, monospace',
                  }}
                >
                  {group.title
                    .toLowerCase()
                    .replace(/\s+/g, '-')
                    .replace(/[/]/g, '-')}
                  /
                </span>
              </div>
              <div style={{ padding: '16px', fontFamily: 'JetBrains Mono, monospace' }}>
                <div
                  style={{
                    color: '#00ff41',
                    fontSize: '13px',
                    marginBottom: '12px',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '8px',
                  }}
                >
                  <span>├──</span>
                  <span style={{ color: '#00d9ff' }}>{group.title}</span>
                </div>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                  {group.skills.map((skill, j) => (
                    <span key={skill} className="tag" style={{ fontSize: '10px' }}>
                      {j === group.skills.length - 1 ? '└' : '├'} {skill}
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
