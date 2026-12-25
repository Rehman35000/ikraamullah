import { useEffect, useRef, useState } from 'react';

/**
 * Scroll-reveal wrapper (no Framer Motion dependency).
 * Fades + slides in when scrolled into view. Respects prefers-reduced-motion.
 */
export function Reveal({ children, delay = 0, y = 24 }) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);
  const prefersReduced =
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  useEffect(() => {
    if (prefersReduced) {
      setVisible(true);
      return;
    }
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          obs.disconnect();
        }
      },
      { rootMargin: '-60px 0px' },
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, [prefersReduced]);

  return (
    <div
      ref={ref}
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? 'none' : `translateY(${y}px)`,
        transition: `opacity 0.6s ease ${delay}ms, transform 0.6s ease ${delay}ms`,
      }}
    >
      {children}
    </div>
  );
}

export function Section({ id, children, className = '' }) {
  return (
    <section id={id} style={{ scrollMarginTop: '5rem' }} className={className}>
      {children}
    </section>
  );
}

export function SectionHeading({ eyebrow, title, subtitle }) {
  return (
    <div style={{ marginBottom: '48px', fontFamily: 'JetBrains Mono, monospace' }}>
      {eyebrow && (
        <div style={{ color: '#3d7d3d', fontSize: '12px', marginBottom: '8px' }}>
          # {eyebrow}
        </div>
      )}
      <h2
        style={{
          color: '#00ff41',
          fontSize: 'clamp(24px, 4vw, 40px)',
          fontWeight: 'bold',
          marginBottom: '8px',
          textShadow: '0 0 20px #00ff4166',
        }}
      >
        {title}
      </h2>
      {subtitle && (
        <p style={{ color: '#7fff7f', fontSize: '14px' }}>{subtitle}</p>
      )}
    </div>
  );
}
