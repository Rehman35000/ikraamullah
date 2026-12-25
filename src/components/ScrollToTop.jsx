import { useEffect, useState } from 'react';

export default function ScrollToTop() {
  const [visible, setVisible] = useState(false);
  const [hovered, setHovered] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 500);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  if (!visible) return null;

  return (
    <button
      type="button"
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      aria-label="Scroll to top"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        position: 'fixed',
        bottom: 24,
        left: 24,
        zIndex: 40,
        background: hovered ? 'rgba(0, 255, 135, 0.14)' : 'rgba(0, 255, 135, 0.08)',
        border: hovered
          ? '1px solid rgba(0, 255, 135, 0.6)'
          : '1px solid rgba(0, 255, 135, 0.25)',
        color: '#00ff87',
        fontFamily: 'JetBrains Mono, monospace',
        fontSize: 11,
        padding: '8px 12px',
        borderRadius: 6,
        cursor: 'pointer',
        transition: 'all 0.2s',
        boxShadow: hovered ? '0 0 12px rgba(0, 255, 135, 0.2)' : 'none',
        letterSpacing: '0.04em',
      }}
    >
      ↑ top
    </button>
  );
}
