import { motion, useReducedMotion } from 'framer-motion';

/**
 * Reusable scroll-reveal wrapper.
 * Fades + slides its children into view once, when scrolled into the viewport.
 * Respects the user's "reduce motion" preference.
 */
export function Reveal({ children, className = '', delay = 0, y = 24 }) {
  const reduce = useReducedMotion();

  return (
    <motion.div
      className={className}
      initial={reduce ? false : { opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

/**
 * Standard <section> wrapper — uses .section-outer CSS class for spacing/max-width.
 */
export function Section({ id, className = '', children }) {
  return (
    <section id={id} className={`section-outer ${className}`}>
      {children}
    </section>
  );
}

/**
 * Section heading with eyebrow comment label, main title, and optional subtitle.
 */
export function SectionHeading({ eyebrow, title, subtitle }) {
  return (
    <Reveal>
      <div style={{ marginBottom: 'clamp(32px, 4vw, 56px)' }}>
        {eyebrow && (
          <div
            style={{
              color: '#00ff87',
              fontSize: 'var(--fs-sm)',
              letterSpacing: '0.12em',
              textTransform: 'uppercase',
              marginBottom: 10,
              fontFamily: 'JetBrains Mono, monospace',
            }}
          >
            // {eyebrow}
          </div>
        )}
        <h2
          style={{
            color: '#f0fff4',
            fontSize: 'var(--fs-2xl)',
            fontWeight: 700,
            lineHeight: 1.2,
            marginBottom: subtitle ? 12 : 0,
          }}
        >
          {title}
        </h2>
        {subtitle && (
          <p style={{ color: '#8aab90', fontSize: 'var(--fs-md)' }}>{subtitle}</p>
        )}
      </div>
    </Reveal>
  );
}
