import { useEffect, useMemo, useState } from 'react';
import { navLinks, profile } from '../data/content';
import useActiveSection from '../hooks/useActiveSection';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  const ids = useMemo(() => navLinks.map((l) => l.id), []);
  const active = useActiveSection(ids);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [open]);

  const navbarStyle = {
    position: 'fixed',
    top: 0,
    left: 0,
    right: 0,
    zIndex: 50,
    height: 64,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    transition: 'background 0.3s, border-color 0.3s',
    background: scrolled ? 'rgba(0, 8, 4, 0.92)' : 'transparent',
    backdropFilter: scrolled ? 'blur(16px)' : 'none',
    borderBottom: scrolled ? '1px solid rgba(0, 255, 135, 0.08)' : '1px solid transparent',
  };

  const innerStyle = {
    width: '100%',
    maxWidth: 'var(--mw-nav)',
    padding: '0 var(--pad-x)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 20,
  };

  const logoStyle = {
    display: 'flex',
    alignItems: 'center',
    gap: 8,
    textDecoration: 'none',
    flexShrink: 0,
  };

  const linkBaseStyle = {
    color: '#3a5a42',
    fontSize: 'var(--fs-sm)',
    textDecoration: 'none',
    letterSpacing: '0.04em',
    padding: '4px 0',
    transition: 'color 0.2s',
    fontFamily: 'JetBrains Mono, monospace',
    background: 'none',
    border: 'none',
    cursor: 'pointer',
  };

  return (
    <>
      <header style={navbarStyle}>
        <div style={innerStyle}>
          {/* Logo */}
          <a href="#home" style={logoStyle}>
            <span style={{ color: '#00ff87', fontSize: 'var(--fs-lg)', fontWeight: 700, lineHeight: 1 }}>
              {'</>'}
            </span>
            <span style={{ color: '#f0fff4', fontSize: 'var(--fs-md)', fontFamily: 'JetBrains Mono, monospace' }}>
              ikram.dev
            </span>
          </a>

          {/* Desktop nav links */}
          <nav style={{ display: 'flex', alignItems: 'center', gap: 28 }} className="desktop-nav">
            {navLinks.map((link) => {
              const isActive = active === link.id;
              return (
                <a
                  key={link.id}
                  href={`#${link.id}`}
                  style={{
                    ...linkBaseStyle,
                    color: isActive ? '#00ff87' : '#3a5a42',
                    borderBottom: isActive ? '2px solid #00ff87' : '2px solid transparent',
                  }}
                  onMouseEnter={(e) => { if (!isActive) e.currentTarget.style.color = '#00ff87'; }}
                  onMouseLeave={(e) => { if (!isActive) e.currentTarget.style.color = '#3a5a42'; }}
                >
                  {link.label}
                </a>
              );
            })}
          </nav>

          {/* Right: Hire Me + hamburger */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 16, flexShrink: 0 }}>
            <a
              href={`mailto:${profile.email}`}
              className="btn-primary"
              style={{ padding: '8px 18px', fontSize: 'var(--fs-xs)' }}
            >
              [Hire Me]
            </a>

            {/* Hamburger button */}
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-label={open ? 'Close menu' : 'Open menu'}
              style={{
                display: 'none',
                flexDirection: 'column',
                gap: 5,
                background: 'none',
                border: 'none',
                cursor: 'pointer',
                padding: '4px',
                width: 30,
                height: 30,
                justifyContent: 'center',
                alignItems: 'center',
              }}
              className="hamburger-btn"
            >
              <span style={{
                display: 'block',
                width: 22,
                height: 2,
                background: '#00ff87',
                borderRadius: 1,
                transition: 'transform 0.3s, opacity 0.3s',
                transform: open ? 'translateY(7px) rotate(45deg)' : 'none',
              }} />
              <span style={{
                display: 'block',
                width: 22,
                height: 2,
                background: '#00ff87',
                borderRadius: 1,
                transition: 'opacity 0.3s',
                opacity: open ? 0 : 1,
              }} />
              <span style={{
                display: 'block',
                width: 22,
                height: 2,
                background: '#00ff87',
                borderRadius: 1,
                transition: 'transform 0.3s, opacity 0.3s',
                transform: open ? 'translateY(-7px) rotate(-45deg)' : 'none',
              }} />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile drawer */}
      <div
        style={{
          position: 'fixed',
          top: 64,
          left: 0,
          right: 0,
          bottom: 0,
          background: 'rgba(0, 0, 0, 0.98)',
          backdropFilter: 'blur(20px)',
          zIndex: 48,
          padding: '32px 24px',
          display: 'flex',
          flexDirection: 'column',
          gap: 0,
          transition: 'opacity 0.25s, transform 0.25s',
          opacity: open ? 1 : 0,
          transform: open ? 'translateY(0)' : 'translateY(-8px)',
          pointerEvents: open ? 'all' : 'none',
        }}
        className="mobile-drawer"
      >
        {navLinks.map((link) => (
          <a
            key={link.id}
            href={`#${link.id}`}
            onClick={() => setOpen(false)}
            style={{
              display: 'block',
              color: active === link.id ? '#00ff87' : '#8aab90',
              fontSize: 20,
              lineHeight: '50px',
              textDecoration: 'none',
              borderBottom: '1px solid rgba(0, 255, 135, 0.08)',
              fontFamily: 'JetBrains Mono, monospace',
              transition: 'color 0.2s',
            }}
          >
            {active === link.id ? '> ' : '  '}{link.label}
          </a>
        ))}
        <div style={{ marginTop: 32 }}>
          <a
            href={`mailto:${profile.email}`}
            className="btn-primary"
            style={{ display: 'inline-block' }}
            onClick={() => setOpen(false)}
          >
            [Hire Me]
          </a>
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .desktop-nav { display: none !important; }
          .hamburger-btn { display: flex !important; }
        }
      `}</style>
    </>
  );
}
