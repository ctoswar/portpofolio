import { useEffect, useRef } from 'react';
import './Cursor.css';

export default function Cursor() {
  const dotRef  = useRef(null);
  const ringRef = useRef(null);
  const pos     = useRef({ x: 0, y: 0 });
  const ring    = useRef({ x: 0, y: 0 });
  const raf     = useRef(null);

  useEffect(() => {
    const onMove = (e) => {
      pos.current = { x: e.clientX, y: e.clientY };
      if (dotRef.current) {
        dotRef.current.style.transform = `translate(${e.clientX}px, ${e.clientY}px)`;
      }
    };

    const animate = () => {
      ring.current.x += (pos.current.x - ring.current.x) * 0.12;
      ring.current.y += (pos.current.y - ring.current.y) * 0.12;
      if (ringRef.current) {
        ringRef.current.style.transform = `translate(${ring.current.x}px, ${ring.current.y}px)`;
      }
      raf.current = requestAnimationFrame(animate);
    };

    // Only add hover effects to links and buttons — NOT inputs/textareas/selects
    const onEnter = () => {
      ringRef.current?.classList.add('hovered');
      dotRef.current?.classList.add('hovered');
    };
    const onLeave = () => {
      ringRef.current?.classList.remove('hovered');
      dotRef.current?.classList.remove('hovered');
    };

    document.addEventListener('mousemove', onMove);

    // Explicitly exclude form fields from hover effect
    const interactives = document.querySelectorAll('a, button, [role="button"]');
    interactives.forEach(el => {
      el.addEventListener('mouseenter', onEnter);
      el.addEventListener('mouseleave', onLeave);
    });

    // Hide custom cursor when hovering any form field, show it again on leave
    const formFields = document.querySelectorAll('input, textarea, select');
    formFields.forEach(el => {
      el.addEventListener('mouseenter', () => {
        dotRef.current?.classList.add('hidden');
        ringRef.current?.classList.add('hidden');
      });
      el.addEventListener('mouseleave', () => {
        dotRef.current?.classList.remove('hidden');
        ringRef.current?.classList.remove('hidden');
      });
    });

    raf.current = requestAnimationFrame(animate);
    return () => {
      document.removeEventListener('mousemove', onMove);
      cancelAnimationFrame(raf.current);
    };
  }, []);

  return (
    <>
      <div ref={dotRef}  className="cursor-dot"  />
      <div ref={ringRef} className="cursor-ring" />
    </>
  );
}
