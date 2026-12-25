import { motion } from 'framer-motion';
import { timeline } from '../data/content';

export default function Experience() {
  return (
    <section
      id="experience"
      className="section-outer"
      style={{ padding: '80px 24px', maxWidth: '900px', margin: '0 auto' }}
    >
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
      >
        <div style={{ marginBottom: '40px', fontFamily: 'JetBrains Mono, monospace' }}>
          <div style={{ color: '#3d7d3d', fontSize: '12px', marginBottom: '4px' }}>
            ┌──(root㉿ikram)-[~/experience]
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
            <span style={{ color: '#7fff7f', fontSize: '14px' }}>
              cat history.log | sort -r
            </span>
          </div>
          <div style={{ color: '#3d7d3d', fontSize: '11px' }}>
            {timeline.length} entries found | Experience &amp; Education Timeline
          </div>
        </div>

        <div className="terminal">
          <div className="terminal-header">
            <span className="terminal-dot terminal-dot-red" />
            <span className="terminal-dot terminal-dot-yellow" />
            <span className="terminal-dot terminal-dot-green" />
            <span
              style={{
                marginLeft: '12px',
                color: '#3d7d3d',
                fontSize: '12px',
                fontFamily: 'JetBrains Mono, monospace',
              }}
            >
              history.log
            </span>
          </div>
          <div
            style={{
              padding: '20px',
              fontFamily: 'JetBrains Mono, monospace',
              fontSize: '13px',
            }}
          >
            {timeline.map((entry, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -10 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08, duration: 0.4 }}
                style={{
                  borderBottom:
                    i < timeline.length - 1 ? '1px solid #0a2a0a' : 'none',
                  padding: '16px 0',
                  display: 'grid',
                  gridTemplateColumns: '24px 1fr',
                  gap: '16px',
                  alignItems: 'start',
                }}
              >
                {/* Icon */}
                <div
                  style={{
                    color: '#3d7d3d',
                    fontSize: '11px',
                    paddingTop: '2px',
                    textAlign: 'right',
                  }}
                >
                  {entry.type === 'education' ? '🎓' : '●'}
                </div>
                <div>
                  <div
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'flex-start',
                      flexWrap: 'wrap',
                      gap: '4px',
                      marginBottom: '4px',
                    }}
                  >
                    <span
                      style={{
                        color: '#00ff41',
                        fontSize: '13px',
                        textShadow: '0 0 8px #00ff4155',
                      }}
                    >
                      {entry.title}
                    </span>
                    <span style={{ color: '#00d9ff', fontSize: '11px' }}>
                      [{entry.period}]
                    </span>
                  </div>
                  <div style={{ color: '#00cc33', fontSize: '12px', marginBottom: '6px' }}>
                    <span style={{ color: '#3d7d3d' }}>@</span> {entry.org}
                    {entry.type === 'education' && (
                      <span
                        style={{ color: '#ffff00', marginLeft: '8px', fontSize: '10px' }}
                      >
                        [EDUCATION]
                      </span>
                    )}
                  </div>
                  <div
                    style={{
                      color: '#7fff7f',
                      fontSize: '12px',
                      lineHeight: '1.6',
                      paddingLeft: '8px',
                      borderLeft: '2px solid #0a2a0a',
                    }}
                  >
                    {entry.description}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.div>
    </section>
  );
}
