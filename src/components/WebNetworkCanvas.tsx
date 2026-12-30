import React, { useEffect, useRef } from 'react';
import { prefersReducedMotion } from '../utils/motion';

interface WebNode {
  x: number;
  y: number;
  vx: number;
  vy: number;
  depth: number;
  accent: '#315D9B' | '#E33B36';
}

interface WebNetworkCanvasProps {
  className?: string;
}

export const WebNetworkCanvas: React.FC<WebNetworkCanvasProps> = ({ className = '' }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || prefersReducedMotion()) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let rafId = 0;
    let width = window.innerWidth;
    let height = window.innerHeight;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();

    const mouse = { x: width * 0.6, y: height * 0.4, active: false };

    const handleMouseMove = (e: MouseEvent) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
      mouse.active = true;
    };

    const handleMouseLeave = () => {
      mouse.active = false;
    };

    const count = width < 768 ? 28 : 54;
    const nodes: WebNode[] = Array.from({ length: count }, (_, i) => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.45,
      vy: (Math.random() - 0.5) * 0.45,
      depth: 0.5 + Math.random() * 0.8,
      accent: i % 4 === 0 ? '#315D9B' : '#E33B36',
    }));

    let pulsePhase = 0;

    const draw = () => {
      ctx.clearRect(0, 0, width, height);
      pulsePhase = (pulsePhase + 0.004) % 1;

      for (let i = 0; i < nodes.length; i++) {
        const n = nodes[i];
        n.x += n.vx * n.depth;
        n.y += n.vy * n.depth;

        if (n.x < 0 || n.x > width) n.vx *= -1;
        if (n.y < 0 || n.y > height) n.vy *= -1;

        for (let j = i + 1; j < nodes.length; j++) {
          const m = nodes[j];
          const dx = n.x - m.x;
          const dy = n.y - m.y;
          const dist = Math.hypot(dx, dy);

          if (dist < 150) {
            ctx.beginPath();
            ctx.moveTo(n.x, n.y);
            ctx.lineTo(m.x, m.y);
            const alpha = (1 - dist / 150) * 0.28;
            ctx.strokeStyle =
              n.accent === '#315D9B'
                ? `rgba(49, 93, 155, ${alpha})`
                : `rgba(227, 59, 54, ${alpha})`;
            ctx.lineWidth = 0.8;
            ctx.stroke();

            // Minimal moving data signal tick on select close edges
            if ((i + j) % 11 === 0 && dist < 120) {
              const t = (pulsePhase + (i * 0.13)) % 1;
              const px = n.x + (m.x - n.x) * t;
              const py = n.y + (m.y - n.y) * t;
              ctx.beginPath();
              ctx.arc(px, py, 1.1, 0, Math.PI * 2);
              ctx.fillStyle =
                n.accent === '#315D9B'
                  ? `rgba(132, 172, 240, ${alpha * 1.9})`
                  : `rgba(255, 84, 75, ${alpha * 1.9})`;
              ctx.fill();
            }
          }
        }

        if (mouse.active) {
          const mdx = n.x - mouse.x;
          const mdy = n.y - mouse.y;
          const mdist = Math.hypot(mdx, mdy);

          if (mdist < 190) {
            ctx.beginPath();
            ctx.moveTo(n.x, n.y);
            ctx.lineTo(mouse.x, mouse.y);
            const alpha = (1 - mdist / 190) * 0.45;
            ctx.strokeStyle = `rgba(227, 59, 54, ${alpha})`;
            ctx.lineWidth = 1;
            ctx.stroke();
          }
        }

        ctx.beginPath();
        ctx.arc(n.x, n.y, 1.5 * n.depth, 0, Math.PI * 2);
        ctx.fillStyle =
          n.accent === '#315D9B'
            ? 'rgba(132, 172, 240, 0.5)'
            : 'rgba(227, 59, 54, 0.6)';
        ctx.fill();
      }

      rafId = window.requestAnimationFrame(draw);
    };

    window.addEventListener('resize', resize);
    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseleave', handleMouseLeave);
    rafId = window.requestAnimationFrame(draw);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      id="web-network"
      className={`fixed inset-0 w-full h-full pointer-events-none z-0 opacity-75 ${className}`.trim()}
      aria-hidden="true"
    />
  );
};
