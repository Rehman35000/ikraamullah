import { navLinks, profile, socials } from '../data/content';

const YEAR = new Date().getFullYear();

export default function Footer() {
  return (
    <footer
      style={{
        background: '#040807',
        borderTop: '1px solid rgba(0, 255, 135, 0.08)',
        fontFamily: 'JetBrains Mono, monospace',
      }}
    >
      <div
        style={{
          maxWidth: 'var(--mw-xl)',
          margin: '0 auto',
          padding: 'var(--pad-y) var(--pad-x) calc(var(--pad-y) * 0.4)',
        }}
      >
        {/* Three-column grid */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(clamp(160px, 14vw, 240px), 1fr))',
            gap: 'var(--gap)',
            marginBottom: 'calc(var(--pad-y) * 0.6)',
          }}
        >
          {/* Brand */}
          <div>
            <a
              href="#home"
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 8,
                marginBottom: 12,
                textDecoration: 'none',
              }}
            >
              <span
                style={{
                  color: '#00ff87',
                  fontSize: 'var(--fs-lg)',
                  fontWeight: 700,
                  lineHeight: 1,
                }}
              >
                {'</>'}
              </span>
              <span
                style={{
                  color: '#f0fff4',
                  fontSize: 'var(--fs-md)',
                  fontFamily: 'JetBrains Mono, monospace',
                }}
              >
                ikram.dev
              </span>
            </a>
            <p
              style={{
                color: '#3a5a42',
                fontSize: 'var(--fs-xs)',
                lineHeight: 1.7,
              }}
            >
              Full-Stack Developer &amp; AI Engineer
              <br />
              <span style={{ color: '#00d9ff' }}>{profile.location}</span>
            </p>
            <div
              style={{
                marginTop: 12,
                fontSize: 'var(--fs-xs)',
                color: '#3a5a42',
              }}
            >
              <span style={{ color: '#00ff87' }}>status: </span>
              <span style={{ color: '#00ff87' }}>available</span>
            </div>
          </div>

          {/* Navigation */}
          <div>
            <div
              style={{
                color: '#3a5a42',
                fontSize: 'var(--fs-xs)',
                letterSpacing: '0.12em',
                textTransform: 'uppercase',
                marginBottom: 14,
              }}
            >
              // Navigation
            </div>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
              {navLinks.map((link) => (
                <li key={link.id} style={{ marginBottom: 8 }}>
                  <a
                    href={`#${link.id}`}
                    style={{
                      color: '#3a5a42',
                      fontSize: 'var(--fs-sm)',
                      textDecoration: 'none',
                      transition: 'color 0.2s',
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: 6,
                    }}
                    onMouseEnter={(e) => { e.currentTarget.style.color = '#00ff87'; }}
                    onMouseLeave={(e) => { e.currentTarget.style.color = '#3a5a42'; }}
                  >
                    <span style={{ color: 'rgba(0, 255, 135, 0.3)', fontSize: 10 }}>→</span>
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Connect */}
          <div>
            <div
              style={{
                color: '#3a5a42',
                fontSize: 'var(--fs-xs)',
                letterSpacing: '0.12em',
                textTransform: 'uppercase',
                marginBottom: 14,
              }}
            >
              // Connect
            </div>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
              {socials.map((s) => (
                <li key={s.label} style={{ marginBottom: 8 }}>
                  <a
                    href={s.href}
                    target={s.href.startsWith('http') ? '_blank' : undefined}
                    rel="noreferrer"
                    style={{
                      color: '#3a5a42',
                      fontSize: 'var(--fs-sm)',
                      textDecoration: 'none',
                      transition: 'color 0.2s',
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: 6,
                    }}
                    onMouseEnter={(e) => { e.currentTarget.style.color = '#00ff87'; }}
                    onMouseLeave={(e) => { e.currentTarget.style.color = '#3a5a42'; }}
                  >
                    <span style={{ color: 'rgba(0, 255, 135, 0.3)', fontSize: 10 }}>→</span>
                    {s.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div
          style={{
            borderTop: '1px solid rgba(0, 255, 135, 0.06)',
            paddingTop: 20,
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: 8,
          }}
        >
          <span
            style={{
              color: '#3a5a42',
              fontSize: 'var(--fs-xs)',
            }}
          >
            © {YEAR} {profile.name}. All rights reserved.
          </span>
          <span
            style={{
              color: '#3a5a42',
              fontSize: 'var(--fs-xs)',
            }}
          >
            uptime: <span style={{ color: '#00ff87' }}>3+ years</span> |{' '}
            projects: <span style={{ color: '#00ff87' }}>25+</span>
          </span>
        </div>
      </div>
    </footer>
  );
}
