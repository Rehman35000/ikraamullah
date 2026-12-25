import { motion } from 'framer-motion';
import { profile, stats, aboutStory, socials } from '../data/content';

const sysInfo = [
  ['OS', 'IKRAM-OS v2.6 (Kali-flavored)'],
  ['Kernel', 'React 19.x + Vite 8.x'],
  ['Shell', 'TypeScript/JSX'],
  ['Resolution', 'Full-Stack × Infinite'],
  ['DE', 'AI Automation'],
  ['WM', 'Framer Motion'],
  ['Terminal', 'JetBrains Mono'],
  ['CPU', 'Human Brain @ Max GHz'],
  ['Memory', '3+ Years Experience'],
  ['Disk', '25+ Projects Built'],
  ['GPU', '15+ Technologies'],
  ['Network', 'Islamabad, Pakistan'],
];

export default function About() {
  return (
    <section
      id="about"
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
            ┌──(root㉿ikram)-[~/about]
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <span style={{ color: '#00ff41' }}>└─$</span>
            <span style={{ color: '#7fff7f', fontSize: '14px' }}>neofetch --verbose</span>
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
              neofetch
            </span>
          </div>
          <div style={{ padding: '24px 28px' }}>
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'minmax(0, 240px) 1fr',
                gap: '32px',
              }}
              className="about-grid"
            >
              {/* Left: Profile */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                <div
                  style={{
                    width: '200px',
                    height: '200px',
                    maxWidth: '100%',
                    border: '2px solid #00ff4133',
                    boxShadow: '0 0 20px #00ff4111',
                    borderRadius: '4px',
                    overflow: 'hidden',
                    background: '#0a0a0a',
                  }}
                >
                  <img
                    src={profile.photo}
                    alt={profile.name}
                    style={{
                      width: '100%',
                      height: '100%',
                      objectFit: 'cover',
                      filter: 'saturate(0.5)',
                    }}
                  />
                </div>
                {/* Color blocks (neofetch style) */}
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '2px' }}>
                  {[
                    '#000000',
                    '#003300',
                    '#006600',
                    '#00cc33',
                    '#00ff41',
                    '#00d9ff',
                    '#0066ff',
                    '#ffffff',
                  ].map((c) => (
                    <div
                      key={c}
                      style={{
                        width: '22px',
                        height: '22px',
                        background: c,
                        borderRadius: '2px',
                      }}
                    />
                  ))}
                </div>
              </div>

              {/* Right: System info */}
              <div style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: '13px' }}>
                <div
                  style={{
                    color: '#00ff41',
                    fontSize: '16px',
                    fontWeight: 'bold',
                    marginBottom: '4px',
                    textShadow: '0 0 10px #00ff4166',
                  }}
                >
                  root@ikram
                </div>
                <div style={{ color: '#3d7d3d', marginBottom: '12px' }}>
                  {'─'.repeat(20)}
                </div>

                {sysInfo.map(([key, val]) => (
                  <div
                    key={key}
                    style={{ display: 'flex', gap: '8px', marginBottom: '4px' }}
                  >
                    <span
                      style={{ color: '#00ff41', minWidth: '90px', textAlign: 'right' }}
                    >
                      {key}:
                    </span>
                    <span style={{ color: '#7fff7f' }}>{val}</span>
                  </div>
                ))}

                <div style={{ color: '#3d7d3d', margin: '12px 0' }}>
                  {'─'.repeat(20)}
                </div>

                {/* Stats */}
                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(2, 1fr)',
                    gap: '8px',
                    marginBottom: '16px',
                  }}
                >
                  {stats.map((stat) => (
                    <div
                      key={stat.label}
                      style={{
                        background: '#080808',
                        border: '1px solid #0a2a0a',
                        borderRadius: '4px',
                        padding: '10px 14px',
                      }}
                    >
                      <div
                        style={{
                          color: '#00ff41',
                          fontSize: '20px',
                          fontWeight: 'bold',
                          textShadow: '0 0 10px #00ff4166',
                        }}
                      >
                        {stat.value}
                      </div>
                      <div style={{ color: '#3d7d3d', fontSize: '11px' }}>
                        {stat.label}
                      </div>
                    </div>
                  ))}
                </div>

                {/* Bio */}
                {aboutStory.map((para, i) => (
                  <div
                    key={i}
                    style={{
                      color: '#7fff7f',
                      fontSize: '12px',
                      lineHeight: '1.7',
                      marginBottom: '10px',
                      paddingLeft: '8px',
                      borderLeft: '2px solid #0a2a0a',
                    }}
                  >
                    {para}
                  </div>
                ))}

                {/* CV download */}
                <a
                  href={profile.resume}
                  target="_blank"
                  rel="noreferrer"
                  style={{
                    display: 'inline-block',
                    marginTop: '12px',
                    background: 'transparent',
                    color: '#00ff41',
                    fontFamily: 'JetBrains Mono, monospace',
                    fontSize: '12px',
                    padding: '8px 16px',
                    border: '1px solid #00ff4133',
                    borderRadius: '3px',
                    textDecoration: 'none',
                    transition: 'all 0.2s',
                    letterSpacing: '0.05em',
                  }}
                  onMouseEnter={(e) => {
                    e.target.style.background = '#001a00';
                    e.target.style.boxShadow = '0 0 10px #00ff4133';
                  }}
                  onMouseLeave={(e) => {
                    e.target.style.background = 'transparent';
                    e.target.style.boxShadow = 'none';
                  }}
                >
                  ./download_cv.sh
                </a>
              </div>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Responsive override */}
      <style>{`
        @media (max-width: 640px) {
          .about-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </section>
  );
}
