import { useEffect, useRef } from 'react';
import './ParticleField.css';

const COLORS = [
  'var(--green-deep)', 'var(--green-mid)', 'var(--green-bright)',
  'var(--green-neon)', 'var(--green-light)', '#1fc67a', '#0aad6a',
];

function randomBetween(a, b) {
  return a + Math.random() * (b - a);
}

export default function ParticleField({ density = 16 }) {
  const containerRef = useRef(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;
    container.innerHTML = '';

    for (let i = 0; i < density; i++) {
      const dot = document.createElement('span');
      dot.className = 'particle-dot';
      const size = randomBetween(2, 7);
      dot.style.cssText = `
        width: ${size}px;
        height: ${size}px;
        left: ${randomBetween(0, 100)}%;
        top: ${randomBetween(0, 100)}%;
        background: ${COLORS[Math.floor(Math.random() * COLORS.length)]};
        opacity: ${randomBetween(0.12, 0.26)};
      `;
      container.appendChild(dot);
    }
  }, [density]);

  return <div ref={containerRef} className="particle-field" aria-hidden="true" />;
}
