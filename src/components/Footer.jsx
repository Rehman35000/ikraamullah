import { profile, navLinks, socials } from '../data/content';

const YEAR = new Date().getFullYear();

export default function Footer() {
  return (
    <footer
      style={{
        background: '#080808',
        borderTop: '1px solid #0a2a0a',
        padding: 'var(--pad-y) var(--pad-x) calc(var(--pad-y) * 0.4)',
        fontFamily: 'JetBrains Mono, monospace',
        fontSize: 'var(--fs-base)',
      }}
    >
      <div style={{ maxWidth: 'var(--mw-xl)', margin: '0 auto' }}>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(clamp(160px,14vw,280px), 1fr))',
            gap: 'var(--gap)',
            marginBottom: 'var(--gap)',
          }}
        >
          {/* Brand */}
          <div>
            <div
              style={{
                color: '#00ff41',
                fontSize: '14px',
                marginBottom: '8px',
                textShadow: '0 0 8px #00ff4155',
              }}
            >
              [root@ikram ~]$
            </div>
            <div style={{ color: '#3d7d3d', fontSize: '11px', lineHeight: '1.7' }}>
              Full Stack Developer
              <br />
              &amp; AI Automation Expert
              <br />
              <span style={{ color: '#00d9ff' }}>{profile.location}</span>
            </div>
          </div>

          {/* Quick links */}
          <div>
            <div style={{ color: '#00ff41', fontSize: '12px', marginBottom: '12px' }}>
              ./navigation
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
              {navLinks.map((link) => (
                <button
                  key={link.id}
                  onClick={() =>
                    document
                      .getElementById(link.id)
                      ?.scrollIntoView({ behavior: 'smooth' })
                  }
                  style={{
                    background: 'none',
                    border: 'none',
                    color: '#3d7d3d',
                    fontSize: '12px',
                    textAlign: 'left',
                    cursor: 'pointer',
                    fontFamily: 'JetBrains Mono, monospace',
                    padding: 0,
                    transition: 'color 0.2s',
                  }}
                  onMouseEnter={(e) => (e.target.style.color = '#00ff41')}
                  onMouseLeave={(e) => (e.target.style.color = '#3d7d3d')}
                >
                  → ./{link.label.toLowerCase()}
                </button>
              ))}
            </div>
          </div>

          {/* Connect */}
          <div>
            <div style={{ color: '#00ff41', fontSize: '12px', marginBottom: '12px' }}>
              ./connect
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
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
                    transition: 'color 0.2s',
                  }}
                  onMouseEnter={(e) => (e.target.style.color = '#00ff41')}
                  onMouseLeave={(e) => (e.target.style.color = '#3d7d3d')}
                >
                  → {s.label}
                </a>
              ))}
            </div>
          </div>
        </div>

        <div
          style={{
            borderTop: '1px solid #0a2a0a',
            paddingTop: '20px',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: '8px',
          }}
        >
          <span style={{ color: '#1a4a1a', fontSize: '11px' }}>
            © {YEAR} {profile.name}. Built with React + Vite + TailwindCSS.
          </span>
          <span style={{ color: '#1a4a1a', fontSize: '11px' }}>
            <span style={{ color: '#00ff4133' }}>$</span> uptime: {YEAR - 2023}+ years
            coding
          </span>
        </div>
      </div>
    </footer>
  );
}
