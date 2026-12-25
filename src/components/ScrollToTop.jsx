import { useState, useEffect } from 'react';

export default function ScrollToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 500);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  if (!visible) return null;

  return (
    <button
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      aria-label="Scroll to top"
      style={{
        position: 'fixed',
        bottom: '24px',
        left: '24px',
        zIndex: 40,
        background: '#0d0d0d',
        border: '1px solid #00ff4133',
        color: '#00ff41',
        fontFamily: 'JetBrains Mono, monospace',
        fontSize: '11px',
        padding: '8px 12px',
        borderRadius: '3px',
        cursor: 'pointer',
        transition: 'all 0.2s',
        boxShadow: '0 0 10px #00ff4111',
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.borderColor = '#00ff41';
        e.currentTarget.style.boxShadow = '0 0 15px #00ff4133';
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.borderColor = '#00ff4133';
        e.currentTarget.style.boxShadow = '0 0 10px #00ff4111';
      }}
    >
      ↑ top
    </button>
  );
}
