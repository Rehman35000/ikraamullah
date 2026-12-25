import { useState, useEffect } from 'react';
import { navLinks } from '../data/content';
import useActiveSection from '../hooks/useActiveSection';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const activeSection = useActiveSection(navLinks.map((l) => l.id));

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    setMenuOpen(false);
  };

  return (
    <header
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        zIndex: 50,
        background: scrolled ? 'rgba(0,0,0,0.95)' : '#000000',
        borderBottom: '1px solid #0a2a0a',
        backdropFilter: scrolled ? 'blur(10px)' : 'none',
        transition: 'all 0.3s ease',
        boxShadow: scrolled ? '0 0 20px #00ff4111' : 'none',
      }}
    >
      <nav
        style={{
          maxWidth: 'var(--mw-nav)',
          margin: '0 auto',
          padding: '0 var(--pad-x)',
          height: 'clamp(52px, 4vw, 100px)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
        }}
      >
        {/* Logo */}
        <button
          onClick={() => scrollTo('home')}
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            background: 'none',
            border: 'none',
            cursor: 'pointer',
            fontFamily: 'JetBrains Mono, monospace',
          }}
        >
          <span className="nav-logo-text" style={{ color: '#00ff41', fontSize: '14px', whiteSpace: 'nowrap' }}>[root@ikram ~]$</span>
          <span
            style={{
              color: '#00ff41',
              fontSize: '14px',
              animation: 'blink 1s step-end infinite',
              flexShrink: 0,
            }}
          >
            ▮
          </span>
        </button>

        {/* Desktop nav */}
        <div
          style={{ display: 'flex', alignItems: 'center', gap: '4px' }}
          className="hidden md:flex"
        >
          {navLinks.map((link) => (
            <button
              key={link.id}
              onClick={() => scrollTo(link.id)}
              style={{
                background: activeSection === link.id ? '#001a00' : 'transparent',
                border:
                  activeSection === link.id
                    ? '1px solid #00ff4133'
                    : '1px solid transparent',
                color: activeSection === link.id ? '#00ff41' : '#3d7d3d',
                fontFamily: 'JetBrains Mono, monospace',
                fontSize: '12px',
                padding: '6px 12px',
                borderRadius: '3px',
                cursor: 'pointer',
                transition: 'all 0.2s',
                textShadow: activeSection === link.id ? '0 0 10px #00ff41' : 'none',
              }}
              onMouseEnter={(e) => {
                if (activeSection !== link.id) {
                  e.target.style.color = '#00cc33';
                  e.target.style.borderColor = '#00ff4122';
                }
              }}
              onMouseLeave={(e) => {
                if (activeSection !== link.id) {
                  e.target.style.color = '#3d7d3d';
                  e.target.style.borderColor = 'transparent';
                }
              }}
            >
              ./{link.label.toLowerCase()}
            </button>
          ))}
        </div>

        {/* Mobile hamburger */}
        <button
          className="md:hidden"
          onClick={() => setMenuOpen(!menuOpen)}
          style={{
            background: 'none',
            border: '1px solid #0a2a0a',
            color: '#00ff41',
            padding: '6px 10px',
            borderRadius: '3px',
            cursor: 'pointer',
            fontFamily: 'monospace',
            fontSize: '16px',
          }}
          aria-label="Toggle menu"
        >
          {menuOpen ? '✕' : '☰'}
        </button>
      </nav>

      {/* Mobile menu */}
      {menuOpen && (
        <div
          style={{
            background: '#080808',
            borderTop: '1px solid #0a2a0a',
            padding: '8px 24px 16px',
          }}
          className="md:hidden"
        >
          {navLinks.map((link) => (
            <button
              key={link.id}
              onClick={() => scrollTo(link.id)}
              style={{
                display: 'block',
                width: '100%',
                textAlign: 'left',
                background: 'none',
                border: 'none',
                color: activeSection === link.id ? '#00ff41' : '#3d7d3d',
                fontFamily: 'JetBrains Mono, monospace',
                fontSize: '13px',
                padding: '10px 0',
                cursor: 'pointer',
                borderBottom: '1px solid #0a2a0a',
              }}
            >
              <span style={{ color: '#00ff4166' }}>$</span> ./{link.label.toLowerCase()}
            </button>
          ))}
        </div>
      )}
    </header>
  );
}
