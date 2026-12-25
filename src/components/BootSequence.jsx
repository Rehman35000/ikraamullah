import { useEffect, useState } from 'react';

const LINES = [
  { text: 'IKRAM ULLAH BIOS v2.6.0 (Build 20261224)', color: '#00ff41', bold: true },
  { text: 'CPU: Intel Core Ultra 9 285K @ 5.7GHz', color: '#7fff7f' },
  { text: 'RAM: 32768MB DDR5-6400', color: '#7fff7f' },
  { text: 'Storage: 2TB NVMe SSD (Primary)', color: '#7fff7f' },
  { text: 'GPU: NVIDIA RTX 5090 24GB VRAM', color: '#7fff7f' },
  { text: '', color: '#7fff7f' },
  { text: '[  OK  ] Initializing kernel modules...', color: '#00ff41' },
  { text: '[  OK  ] Loading neural network drivers...', color: '#00ff41' },
  { text: '[  OK  ] Mounting portfolio filesystem...', color: '#00ff41' },
  { text: '[  OK  ] Starting AI subsystems...', color: '#00ff41' },
  { text: '[  OK  ] Establishing secure connection...', color: '#00ff41' },
  { text: '[  OK  ] Authenticating developer credentials...', color: '#00ff41' },
  { text: '', color: '#7fff7f' },
  { text: 'Welcome to IKRAM-OS v2.6', color: '#00d9ff', bold: true },
  { text: '========================', color: '#00d9ff' },
  { text: 'Logged in as: root@ikram', color: '#7fff7f' },
  { text: '', color: '#7fff7f' },
  { text: 'Loading portfolio... ', color: '#00ff41', isProgress: true },
];

function ProgressBar() {
  const [pct, setPct] = useState(0);

  useEffect(() => {
    const start = Date.now();
    const duration = 1200;
    const tick = () => {
      const elapsed = Date.now() - start;
      const p = Math.min(100, Math.round((elapsed / duration) * 100));
      setPct(p);
      if (p < 100) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }, []);

  const filled = Math.round((pct / 100) * 20);
  const empty = 20 - filled;
  const bar = '█'.repeat(filled) + '░'.repeat(empty);

  return (
    <span style={{ color: '#00ff41' }}>
      [{bar}] {pct}%
    </span>
  );
}

export default function BootSequence({ onComplete }) {
  const [visibleCount, setVisibleCount] = useState(0);
  const [fading, setFading] = useState(false);

  useEffect(() => {
    // Reveal lines one by one
    const timers = [];
    let cumulativeDelay = 100;

    LINES.forEach((_, i) => {
      const delay = cumulativeDelay + Math.floor(80 + Math.random() * 40);
      timers.push(
        setTimeout(() => setVisibleCount(i + 1), cumulativeDelay),
      );
      cumulativeDelay = delay;
    });

    // After all lines visible, wait then fade out
    const totalDelay = cumulativeDelay + 800;
    timers.push(
      setTimeout(() => setFading(true), totalDelay),
    );
    timers.push(
      setTimeout(() => {
        sessionStorage.setItem('booted', 'true');
        onComplete();
      }, totalDelay + 600),
    );

    return () => timers.forEach(clearTimeout);
  }, [onComplete]);

  return (
    <div
      className="boot-screen"
      style={{
        position: 'fixed',
        inset: 0,
        background: '#000000',
        zIndex: 9998,
        display: 'flex',
        alignItems: 'flex-start',
        justifyContent: 'flex-start',
        padding: '60px 48px',
        fontFamily: "'JetBrains Mono', monospace",
        fontSize: 'clamp(10px, 1.5vw, 14px)',
        lineHeight: '2',
        opacity: fading ? 0 : 1,
        transition: 'opacity 0.6s ease',
        overflowY: 'auto',
      }}
      aria-live="polite"
      aria-label="System boot sequence"
    >
      <div style={{ maxWidth: '700px', width: '100%' }}>
        {LINES.slice(0, visibleCount).map((line, i) => (
          <div key={i} style={{ color: line.color, fontWeight: line.bold ? 'bold' : 'normal', minHeight: '1.2em' }}>
            {line.isProgress ? (
              <>
                <span>{line.text}</span>
                {visibleCount > i && <ProgressBar />}
              </>
            ) : (
              line.text
            )}
          </div>
        ))}
        {/* Blinking cursor at end */}
        {visibleCount < LINES.length && (
          <span
            style={{
              display: 'inline-block',
              width: '10px',
              height: '16px',
              background: '#00ff41',
              animation: 'blink 1s step-end infinite',
              verticalAlign: 'middle',
            }}
          />
        )}
      </div>
    </div>
  );
}
