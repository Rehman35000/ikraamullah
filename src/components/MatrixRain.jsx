import { useEffect, useRef } from 'react';

export default function MatrixRain() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const prefersReduced =
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');

    const FONT_SIZE = 20;
    const COL_WIDTH = 20;

    // Katakana + digits + symbols
    const CHARS =
      'アイウエオカキクケコサシスセソタチツテトナニヌネノハヒフヘホマミムメモヤユヨラリルレロワヲン' +
      '0123456789ABCDEF!@#$%^&*()_+-=[]{}|;:,.<>?/~`';

    let cols = Math.floor(canvas.width / COL_WIDTH);
    let drops = Array.from({ length: cols }, () => Math.random() * -50);

    function resize() {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      cols = Math.floor(canvas.width / COL_WIDTH);
      drops = Array.from({ length: cols }, () => Math.random() * -50);
    }

    resize();
    window.addEventListener('resize', resize);

    let animId;
    let lastTime = 0;
    const FPS = 20; // slower = more subtle
    const interval = 1000 / FPS;

    function draw(now) {
      animId = requestAnimationFrame(draw);
      if (document.hidden) return;
      if (now - lastTime < interval) return;
      lastTime = now;

      // Semi-transparent black fade — creates the trail effect
      ctx.fillStyle = 'rgba(0, 0, 0, 0.05)';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      ctx.font = `${FONT_SIZE}px 'JetBrains Mono', monospace`;

      for (let i = 0; i < drops.length; i++) {
        const char = CHARS[Math.floor(Math.random() * CHARS.length)];
        const x = i * COL_WIDTH;
        const y = drops[i] * FONT_SIZE;

        // Head character — bright
        const isHead = drops[i] > 0 && Math.random() > 0.6;
        ctx.fillStyle = isHead ? '#aaffaa' : '#00ff41';
        ctx.globalAlpha = isHead ? 0.9 : 0.4 + Math.random() * 0.3;
        ctx.fillText(char, x, y);

        ctx.globalAlpha = 1;

        // Reset drop when it falls off the bottom
        if (y > canvas.height && Math.random() > 0.975) {
          drops[i] = 0;
        }
        drops[i] += 0.5;
      }
    }

    animId = requestAnimationFrame(draw);

    const onVisChange = () => {
      if (document.hidden) cancelAnimationFrame(animId);
      else animId = requestAnimationFrame(draw);
    };
    document.addEventListener('visibilitychange', onVisChange);

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', resize);
      document.removeEventListener('visibilitychange', onVisChange);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        opacity: 0.08,
        pointerEvents: 'none',
        zIndex: -20,
      }}
      aria-hidden="true"
    />
  );
}
