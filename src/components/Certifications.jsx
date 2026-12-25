import { motion } from 'framer-motion';
import { certifications } from '../data/content';

export default function Certifications() {
  return (
    <section
      id="certifications"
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
            ┌──(root㉿ikram)-[~/certifications]
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <span style={{ color: '#00ff41' }}>└─$</span>
            <span style={{ color: '#7fff7f', fontSize: '14px' }}>
              ls -la certs/ | grep VERIFIED
            </span>
          </div>
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns:
              'repeat(auto-fill, minmax(min(100%, 340px), 1fr))',
            gap: '16px',
          }}
        >
          {certifications.map((cert, i) => (
            <motion.div
              key={cert.title}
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
              {cert.image && (
                <div
                  style={{
                    height: '140px',
                    overflow: 'hidden',
                    background: '#080808',
                  }}
                >
                  <img
                    src={cert.image}
                    alt={cert.title}
                    loading="lazy"
                    style={{
                      width: '100%',
                      height: '100%',
                      objectFit: 'cover',
                      opacity: 0.6,
                      filter: 'saturate(0.3) brightness(0.9)',
                      transition: 'all 0.4s',
                    }}
                    onMouseEnter={(e) => {
                      e.target.style.opacity = '0.9';
                      e.target.style.filter = 'saturate(0.7) brightness(1)';
                    }}
                    onMouseLeave={(e) => {
                      e.target.style.opacity = '0.6';
                      e.target.style.filter = 'saturate(0.3) brightness(0.9)';
                    }}
                  />
                </div>
              )}
              <div style={{ padding: '16px', fontFamily: 'JetBrains Mono, monospace' }}>
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    marginBottom: '8px',
                  }}
                >
                  <span
                    style={{
                      color: '#00ff41',
                      fontSize: '10px',
                      textShadow: '0 0 8px #00ff4155',
                    }}
                  >
                    [✓] VERIFIED
                  </span>
                  <span style={{ color: '#3d7d3d', fontSize: '10px' }}>{cert.year}</span>
                </div>
                <div
                  style={{
                    color: '#00d9ff',
                    fontSize: '12px',
                    fontWeight: 'bold',
                    marginBottom: '4px',
                    lineHeight: '1.4',
                  }}
                >
                  {cert.title}
                </div>
                <div style={{ color: '#3d7d3d', fontSize: '11px', marginBottom: '12px' }}>
                  {cert.issuer}
                </div>
                {cert.url && (
                  <a
                    href={cert.url}
                    target="_blank"
                    rel="noreferrer"
                    style={{
                      color: '#00ff41',
                      fontSize: '11px',
                      textDecoration: 'none',
                      border: '1px solid #00ff4133',
                      padding: '4px 10px',
                      borderRadius: '3px',
                      transition: 'all 0.2s',
                      fontFamily: 'JetBrains Mono, monospace',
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
                    ./verify --cert
                  </a>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
