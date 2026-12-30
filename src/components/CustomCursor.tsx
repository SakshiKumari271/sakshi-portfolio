import React, { useEffect, useRef, useState } from 'react';
import { isFinePointer, prefersReducedMotion } from '../utils/motion';

export const CustomCursor: React.FC = () => {
  const dotRef = useRef<HTMLDivElement | null>(null);
  const ringRef = useRef<HTMLDivElement | null>(null);
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    if (!isFinePointer() || prefersReducedMotion()) {
      setEnabled(false);
      document.body.classList.remove('has-custom-cursor');
      return;
    }

    setEnabled(true);
    document.body.classList.add('has-custom-cursor');

    let targetX = window.innerWidth / 2;
    let targetY = window.innerHeight / 2;
    let ringX = targetX;
    let ringY = targetY;
    let isHovering = false;
    let isVisible = false;
    let rafId = 0;

    const updateHover = (target: EventTarget | null) => {
      if (!(target instanceof HTMLElement)) {
        isHovering = false;
        return;
      }
      isHovering = Boolean(
        target.closest('a, button, [role="tab"], [role="button"], input, textarea, select')
      );
    };

    const onMouseMove = (e: MouseEvent) => {
      targetX = e.clientX;
      targetY = e.clientY;
      isVisible = true;
      updateHover(e.target);
    };

    const onMouseDown = () => {
      if (ringRef.current) {
        ringRef.current.dataset.pressed = 'true';
      }
    };

    const onMouseUp = () => {
      if (ringRef.current) {
        ringRef.current.dataset.pressed = 'false';
      }
    };

    const onMouseLeave = () => {
      isVisible = false;
    };

    const tick = () => {
      ringX += (targetX - ringX) * 0.16;
      ringY += (targetY - ringY) * 0.16;

      if (dotRef.current) {
        dotRef.current.style.opacity = isVisible ? '1' : '0';
        dotRef.current.style.transform = `translate3d(${targetX}px, ${targetY}px, 0) translate(-50%, -50%) scale(${isHovering ? 0.6 : 1})`;
      }

      if (ringRef.current) {
        const pressed = ringRef.current.dataset.pressed === 'true';
        const scale = pressed ? 0.85 : isHovering ? 1.55 : 1;
        ringRef.current.style.opacity = isVisible ? '1' : '0';
        ringRef.current.style.borderColor = isHovering ? '#E33B36' : 'rgba(242, 239, 233, 0.45)';
        ringRef.current.style.transform = `translate3d(${ringX}px, ${ringY}px, 0) translate(-50%, -50%) scale(${scale})`;
      }

      rafId = window.requestAnimationFrame(tick);
    };

    window.addEventListener('mousemove', onMouseMove);
    window.addEventListener('mousedown', onMouseDown);
    window.addEventListener('mouseup', onMouseUp);
    document.addEventListener('mouseleave', onMouseLeave);
    rafId = window.requestAnimationFrame(tick);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mousedown', onMouseDown);
      window.removeEventListener('mouseup', onMouseUp);
      document.removeEventListener('mouseleave', onMouseLeave);
      document.body.classList.remove('has-custom-cursor');
    };
  }, []);

  if (!enabled) return null;

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-[100] hidden md:block">
      <div
        ref={dotRef}
        className="fixed top-0 left-0 w-1.5 h-1.5 rounded-full bg-primary transition-opacity duration-150 will-change-transform"
        style={{ opacity: 0 }}
      />
      <div
        ref={ringRef}
        className="fixed top-0 left-0 w-7 h-7 rounded-full border transition-[border-color,opacity] duration-150 will-change-transform"
        style={{ opacity: 0, borderColor: 'rgba(242, 239, 233, 0.45)' }}
      />
    </div>
  );
};
