import { useState, useEffect } from 'react';
import { profile, socials } from '../data/content';

const ROLES = [
  'Full-Stack Developer',
  'AI Engineer',
  'AI Automation Expert',
  'Cybersecurity Explorer',
];

const TERMINAL_LINES = [
  { prompt: '$ whoami', output: 'Ikram Ullah — Full Stack AI Developer' },
  { prompt: '$ cat location.txt', output: 'Islamabad, Pakistan' },
  { prompt: '$ node --version', output: 'v19.x.x (Full-Stack)' },
  { prompt: '$ python3 -c "print(\'AI + Automation\')"', output: 'AI + Automation' },
  { prompt: '$ nmap --expertise', output: 'Full-Stack | AI | Cybersecurity' },
  { prompt: '$ uptime', output: '3+ years | 25+ projects | 10+ clients' },
];

function useTypewriter(roles) {
  const [roleIdx, setRoleIdx] = useState(0);
  const [displayed, setDisplayed] = useState('');
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const current = roles[roleIdx];
    let timeout;

    if (!deleting && displayed.length < current.length) {
      timeout = setTimeout(() => setDisplayed(current.slice(0, displayed.length + 1)), 60);
    } else if (!deleting && displayed.length === current.length) {
      timeout = setTimeout(() => setDeleting(true), 1800);
    } else if (deleting && displayed.length > 0) {
      timeout = setTimeout(() => setDisplayed(current.slice(0, displayed.length - 1)), 35);
    } else if (deleting && displayed.length === 0) {
      timeout = setTimeout(() => {
        setDeleting(false);
        setRoleIdx((i) => (i + 1) % roles.length);
      }, 0);
    }

    return () => clearTimeout(timeout);
  }, [displayed, deleting, roleIdx, roles]);

  return displayed;
}

function TerminalWindow() {
  const [phase, setPhase] = useState(0);

  useEffect(() => {
    if (phase >= TERMINAL_LINES.length) return;
    const t = setTimeout(() => setPhase((p) => p + 1), 500 + phase * 200);
    return () => clearTimeout(t);
  }, [phase]);

  return (
    <div className="terminal-window" style={{ maxWidth: 480, width: '100%' }}>
      <div className="terminal-bar">
        <span className="dot dot-r" />
        <span className="dot dot-y" />
        <span className="dot dot-g" />
        <span style={{ marginLeft: 12, color: '#3a5a42', fontSize: 'var(--fs-sm)' }}>
          ikram@dev:~ $
        </span>
      </div>
      <div
        style={{
          padding: '20px 24px',
          fontFamily: 'JetBrains Mono, monospace',
          fontSize: 'var(--fs-sm)',
          lineHeight: 2.0,
          minHeight: 240,
        }}
      >
        {TERMINAL_LINES.slice(0, phase).map((line, i) => (
          <div key={i}>
            <span style={{ color: '#00ff87' }}>{line.prompt}</span>
            <br />
            <span style={{ color: '#8aab90' }}>{line.output}</span>
          </div>
        ))}
        {phase <= TERMINAL_LINES.length && (
          <span style={{ color: '#00ff87' }}>
            {'$ '}
            <span
              style={{
                display: 'inline-block',
                width: 8,
                height: 14,
                background: '#00ff87',
                verticalAlign: 'text-bottom',
                animation: 'blink 1s step-end infinite',
              }}
            />
          </span>
        )}
      </div>
    </div>
  );
}

export default function Hero() {
  const currentRole = useTypewriter(ROLES);

  return (
    <section id="home">
      <div className="hero-section">
        <div className="hero-grid" style={{ width: '100%' }}>
          {/* Left column — content */}
          <div>
            {/* Status badge */}
            <div
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 8,
                background: 'rgba(0, 255, 135, 0.07)',
                border: '1px solid rgba(0, 255, 135, 0.2)',
                borderRadius: 20,
                padding: '5px 14px',
                marginBottom: 24,
              }}
            >
              <span
                style={{
                  width: 7,
                  height: 7,
                  borderRadius: '50%',
                  background: '#00ff87',
                  boxShadow: '0 0 8px #00ff87',
                  animation: 'glowPulse 2s infinite',
                  flexShrink: 0,
                }}
              />
              <span
                style={{
                  color: '#00ff87',
                  fontSize: 'var(--fs-sm)',
                  letterSpacing: '0.08em',
                  fontFamily: 'JetBrains Mono, monospace',
                }}
              >
                AVAILABLE FOR HIRE
              </span>
            </div>

            {/* Name */}
            <h1
              style={{
                fontSize: 'var(--fs-hero)',
                fontWeight: 800,
                color: '#f0fff4',
                lineHeight: 1.1,
                marginBottom: 12,
                letterSpacing: '-0.02em',
              }}
            >
              {profile.firstName}
              <br />
              <span style={{ color: '#00ff87' }}>{profile.lastName}</span>
            </h1>

            {/* Animated role line */}
            <div
              style={{
                fontFamily: 'JetBrains Mono, monospace',
                fontSize: 'var(--fs-md)',
                color: '#8aab90',
                marginBottom: 20,
                minHeight: '1.6em',
                display: 'flex',
                alignItems: 'center',
                gap: 4,
              }}
            >
              <span style={{ color: '#00ff87' }}>{'> '}</span>
              <span style={{ color: '#f0fff4' }}>{currentRole}</span>
              <span
                style={{
                  display: 'inline-block',
                  width: 2,
                  height: '1em',
                  background: '#00ff87',
                  marginLeft: 2,
                  animation: 'blink 1s step-end infinite',
                  verticalAlign: 'middle',
                }}
              />
            </div>

            {/* Bio */}
            <p
              style={{
                color: '#8aab90',
                fontSize: 'var(--fs-md)',
                lineHeight: 1.75,
                maxWidth: 480,
                marginBottom: 32,
              }}
            >
              {profile.bioSegments.map((seg, i) =>
                seg.highlight ? (
                  <span key={i} style={{ color: '#00d9ff' }}>
                    {seg.text}
                  </span>
                ) : (
                  <span key={i}>{seg.text}</span>
                ),
              )}
            </p>

            {/* CTA buttons */}
            <div
              style={{
                display: 'flex',
                gap: 12,
                flexWrap: 'wrap',
                marginBottom: 36,
                alignItems: 'center',
              }}
            >
              <a href="#projects" className="btn-primary">
                View Projects
              </a>
              <a href={profile.resume} className="btn-ghost" target="_blank" rel="noreferrer">
                Download CV
              </a>
              <a href="#contact" className="btn-ghost">
                Get in Touch
              </a>
            </div>

            {/* Social links */}
            <div style={{ display: 'flex', gap: 20, flexWrap: 'wrap' }}>
              {socials.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target={s.href.startsWith('http') ? '_blank' : undefined}
                  rel="noreferrer"
                  style={{
                    color: '#3a5a42',
                    fontSize: 'var(--fs-sm)',
                    textDecoration: 'none',
                    fontFamily: 'JetBrains Mono, monospace',
                    transition: 'color 0.2s',
                    letterSpacing: '0.04em',
                  }}
                  onMouseEnter={(e) => { e.currentTarget.style.color = '#00ff87'; }}
                  onMouseLeave={(e) => { e.currentTarget.style.color = '#3a5a42'; }}
                >
                  [{s.label}]
                </a>
              ))}
            </div>
          </div>

          {/* Right column — terminal */}
          <div style={{ display: 'flex', justifyContent: 'center' }}>
            <TerminalWindow />
          </div>
        </div>
      </div>
    </section>
  );
}
