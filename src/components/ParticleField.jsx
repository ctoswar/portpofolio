import { useEffect, useRef } from 'react';
import './ParticleField.css';

const COLORS = [
  'var(--green-deep)', 'var(--green-mid)', 'var(--green-bright)',
  'var(--green-neon)', 'var(--green-light)', '#1fc67a', '#0aad6a',
];

function randomBetween(a, b) {
  return a + Math.random() * (b - a);
}

export default function ParticleField({ density = 60 }) {
  const containerRef = useRef(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;
    container.innerHTML = '';

    for (let i = 0; i < density; i++) {
      const dot = document.createElement('span');
      dot.className = 'particle-dot';
      const size = randomBetween(4, 22);
      dot.style.cssText = `
        width: ${size}px;
        height: ${size}px;
        left: ${randomBetween(0, 100)}%;
        top: ${randomBetween(0, 100)}%;
        background: ${COLORS[Math.floor(Math.random() * COLORS.length)]};
        animation-delay: ${randomBetween(0, 6)}s;
        animation-duration: ${randomBetween(4, 9)}s;
        opacity: ${randomBetween(0.3, 0.9)};
      `;
      container.appendChild(dot);
    }
  }, [density]);

  return <div ref={containerRef} className="particle-field" aria-hidden="true" />;
}
