import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { profile, socials } from '../data/content';

export default function Hero() {
  const [phase, setPhase] = useState(0);

  useEffect(() => {
    const timers = [
      setTimeout(() => setPhase(1), 400),
      setTimeout(() => setPhase(2), 1200),
      setTimeout(() => setPhase(3), 2000),
      setTimeout(() => setPhase(4), 2800),
      setTimeout(() => setPhase(5), 3400),
    ];
    return () => timers.forEach(clearTimeout);
  }, []);

  return (
    <section
      id="home"
      className="hero-section"
      style={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        padding: '100px 24px 60px',
        maxWidth: '1200px',
        margin: '0 auto',
      }}
    >
      <div style={{ width: '100%' }}>
        {/* Terminal window */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="terminal"
          style={{ maxWidth: '860px', width: '100%', minWidth: 0 }}
        >
          {/* Terminal header */}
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
              root@ikram: ~/portfolio
            </span>
          </div>

          {/* Terminal body */}
          <div
            className="hero-terminal-body"
            style={{
              padding: '24px 28px',
              fontFamily: 'JetBrains Mono, monospace',
              fontSize: '14px',
              lineHeight: '1.8',
            }}
          >
            {/* Command 1 */}
            <div className="kali-prompt kali-prompt-full" style={{ display: 'flex', gap: '10px', marginBottom: '8px' }}>
              <span style={{ color: '#00ff41' }}>┌──(root㉿ikram)-[~]</span>
            </div>
            <div className="kali-prompt-short" style={{ display: 'none', gap: '10px', marginBottom: '8px' }}>
              <span style={{ color: '#00ff41' }}>┌─[~]</span>
            </div>
            <div style={{ display: 'flex', gap: '10px', marginBottom: '20px' }}>
              <span style={{ color: '#00ff41' }}>└─$</span>
              <span style={{ color: '#7fff7f' }}>whoami</span>
            </div>

            {phase >= 1 && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.3 }}
                style={{ marginBottom: '24px' }}
              >
                {/* Name */}
                <div style={{ marginBottom: '4px' }}>
                  <span
                    style={{
                      color: '#00ff41',
                      fontSize: 'clamp(28px, 5vw, 48px)',
                      fontWeight: 'bold',
                      letterSpacing: '-0.02em',
                      textShadow: '0 0 20px #00ff4188, 0 0 40px #00ff4144',
                    }}
                  >
                    {profile.firstName}{' '}
                    <span
                      style={{
                        color: '#00d9ff',
                        textShadow: '0 0 20px #00d9ff88',
                      }}
                    >
                      {profile.lastName}
                    </span>
                  </span>
                </div>
                <div style={{ color: '#00cc33', fontSize: '14px', marginBottom: '8px' }}>
                  # {profile.title}
                </div>
                <div style={{ color: '#3d7d3d', fontSize: '12px', wordBreak: 'break-word' }}>
                  <span style={{ color: '#00ff4166' }}>@</span> {profile.location}
                  <span style={{ color: '#00ff4133', margin: '0 8px' }}>|</span>
                  <span style={{ color: '#00ff4166' }}>✉</span>{' '}
                  <span style={{ wordBreak: 'break-all' }}>{profile.email}</span>
                </div>
              </motion.div>
            )}

            {phase >= 2 && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.3 }}
              >
                <div style={{ display: 'flex', gap: '10px', marginBottom: '8px' }}>
                  <span style={{ color: '#00ff41' }}>└─$</span>
                  <span style={{ color: '#7fff7f' }}>cat bio.txt</span>
                </div>
                <div
                  style={{
                    color: '#7fff7f',
                    fontSize: '13px',
                    lineHeight: '1.7',
                    marginBottom: '20px',
                    paddingLeft: '16px',
                    borderLeft: '2px solid #0a2a0a',
                  }}
                >
                  {profile.bioSegments.map((seg, i) => (
                    <span key={i} style={{ color: seg.highlight ? '#00d9ff' : '#7fff7f' }}>
                      {seg.text}
                    </span>
                  ))}
                </div>
              </motion.div>
            )}

            {phase >= 3 && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.3 }}
              >
                <div style={{ display: 'flex', gap: '10px', marginBottom: '8px' }}>
                  <span style={{ color: '#00ff41' }}>└─$</span>
                  <span style={{ color: '#7fff7f' }}>echo $STATUS</span>
                </div>
                <div style={{ marginBottom: '20px', paddingLeft: '4px' }}>
                  <span
                    style={{
                      display: 'inline-block',
                      background: '#001a00',
                      border: '1px solid #00ff4133',
                      color: '#00ff41',
                      fontSize: '11px',
                      padding: '4px 12px',
                      borderRadius: '3px',
                      letterSpacing: '0.08em',
                    }}
                  >
                    <span style={{ color: '#00ff41', marginRight: '8px' }}>●</span>
                    {profile.badge}
                  </span>
                </div>
              </motion.div>
            )}

            {phase >= 4 && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.3 }}
              >
                <div style={{ display: 'flex', gap: '10px', marginBottom: '8px' }}>
                  <span style={{ color: '#00ff41' }}>└─$</span>
                  <span style={{ color: '#7fff7f' }}>ls commands/</span>
                </div>
                <div
                  className="hero-ctas"
                  style={{ display: 'flex', flexWrap: 'wrap', gap: '10px', marginBottom: '20px' }}
                >
                  <a
                    href="#projects"
                    onClick={(e) => {
                      e.preventDefault();
                      document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
                    }}
                    style={{
                      background: '#00ff41',
                      color: '#000000',
                      fontFamily: 'JetBrains Mono, monospace',
                      fontSize: '13px',
                      padding: '8px 20px',
                      borderRadius: '3px',
                      textDecoration: 'none',
                      fontWeight: 'bold',
                      letterSpacing: '0.05em',
                      boxShadow: '0 0 15px #00ff4166',
                      transition: 'all 0.2s',
                    }}
                    onMouseEnter={(e) =>
                      (e.target.style.boxShadow = '0 0 25px #00ff41, 0 0 50px #00ff4166')
                    }
                    onMouseLeave={(e) => (e.target.style.boxShadow = '0 0 15px #00ff4166')}
                  >
                    ./view_projects
                  </a>
                  <a
                    href={profile.resume}
                    target="_blank"
                    rel="noreferrer"
                    style={{
                      background: 'transparent',
                      color: '#00ff41',
                      fontFamily: 'JetBrains Mono, monospace',
                      fontSize: '13px',
                      padding: '8px 20px',
                      borderRadius: '3px',
                      textDecoration: 'none',
                      border: '1px solid #00ff4133',
                      letterSpacing: '0.05em',
                      transition: 'all 0.2s',
                    }}
                    onMouseEnter={(e) => {
                      e.target.style.borderColor = '#00ff41';
                      e.target.style.boxShadow = '0 0 10px #00ff4133';
                    }}
                    onMouseLeave={(e) => {
                      e.target.style.borderColor = '#00ff4133';
                      e.target.style.boxShadow = 'none';
                    }}
                  >
                    ./download_cv
                  </a>
                  <a
                    href="#contact"
                    onClick={(e) => {
                      e.preventDefault();
                      document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
                    }}
                    style={{
                      background: 'transparent',
                      color: '#00d9ff',
                      fontFamily: 'JetBrains Mono, monospace',
                      fontSize: '13px',
                      padding: '8px 20px',
                      borderRadius: '3px',
                      textDecoration: 'none',
                      border: '1px solid #00d9ff33',
                      letterSpacing: '0.05em',
                      transition: 'all 0.2s',
                    }}
                    onMouseEnter={(e) => {
                      e.target.style.borderColor = '#00d9ff';
                      e.target.style.boxShadow = '0 0 10px #00d9ff33';
                    }}
                    onMouseLeave={(e) => {
                      e.target.style.borderColor = '#00d9ff33';
                      e.target.style.boxShadow = 'none';
                    }}
                  >
                    ./contact
                  </a>
                </div>
              </motion.div>
            )}

            {phase >= 5 && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.3 }}
              >
                <div style={{ display: 'flex', gap: '10px', marginBottom: '8px' }}>
                  <span style={{ color: '#00ff41' }}>└─$</span>
                  <span style={{ color: '#7fff7f' }}>social --list</span>
                </div>
                <div className="hero-socials" style={{ display: 'flex', gap: '16px', marginBottom: '16px' }}>
                  {socials.map((s) => (
                    <a
                      key={s.label}
                      href={s.href}
                      target="_blank"
                      rel="noreferrer"
                      style={{
                        color: '#3d7d3d',
                        fontSize: '12px',
                        textDecoration: 'none',
                        fontFamily: 'JetBrains Mono, monospace',
                        transition: 'color 0.2s',
                      }}
                      onMouseEnter={(e) => (e.target.style.color = '#00ff41')}
                      onMouseLeave={(e) => (e.target.style.color = '#3d7d3d')}
                    >
                      [{s.label}]
                    </a>
                  ))}
                </div>
                {/* Blinking prompt */}
                <div style={{ display: 'flex', gap: '10px' }}>
                  <span style={{ color: '#00ff41' }}>└─$</span>
                  <span
                    style={{
                      color: '#00ff41',
                      animation: 'blink 1s step-end infinite',
                    }}
                  >
                    ▮
                  </span>
                </div>
              </motion.div>
            )}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
