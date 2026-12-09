import React, { useEffect, useRef } from 'react';

interface SnowfallCanvasProps {
  enabled: boolean;
}

interface Flake {
  x: number;
  y: number;
  radius: number;
  speedY: number;
  speedX: number;
  opacity: number;
  wobble: number;
  wobbleSpeed: number;
  isCrystal: boolean;
  rotation: number;
  rotationSpeed: number;
  depth: number;
}

export const SnowfallCanvas: React.FC<SnowfallCanvasProps> = ({ enabled }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    if (!enabled) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationId = 0;
    let width = window.innerWidth;
    let height = window.innerHeight;
    let mouseWind = 0;
    let targetWind = 0;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();

    const flakeCount = width < 768 ? 55 : 105;
    const flakes: Flake[] = Array.from({ length: flakeCount }, () => {
      const depth = 0.35 + Math.random() * 0.9;
      return {
        x: Math.random() * width,
        y: Math.random() * height,
        radius: (1.8 + Math.random() * 3.8) * depth,
        speedY: (0.45 + Math.random() * 1.15) * depth,
        speedX: (Math.random() - 0.5) * 0.5,
        opacity: 0.35 + Math.random() * 0.55,
        wobble: Math.random() * Math.PI * 2,
        wobbleSpeed: 0.01 + Math.random() * 0.02,
        isCrystal: Math.random() > 0.72,
        rotation: Math.random() * Math.PI * 2,
        rotationSpeed: (Math.random() - 0.5) * 0.02,
        depth,
      };
    });

    const onMouseMove = (e: MouseEvent) => {
      const normalized = (e.clientX / Math.max(width, 1) - 0.5) * 2;
      targetWind = normalized * 0.85;
    };

    const drawCrystal = (f: Flake) => {
      ctx.save();
      ctx.translate(f.x, f.y);
      ctx.rotate(f.rotation);
      ctx.strokeStyle = `rgba(255, 255, 255, ${f.opacity})`;
      ctx.lineWidth = Math.max(1, f.radius * 0.22);
      ctx.lineCap = 'round';
      const r = f.radius * 1.45;
      for (let i = 0; i < 6; i++) {
        ctx.rotate(Math.PI / 3);
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.lineTo(0, -r);
        ctx.stroke();
      }
      ctx.restore();
    };

    const render = () => {
      ctx.clearRect(0, 0, width, height);
      mouseWind += (targetWind - mouseWind) * 0.04;

      for (const f of flakes) {
        f.wobble += f.wobbleSpeed;
        f.rotation += f.rotationSpeed;
        f.y += f.speedY;
        f.x += f.speedX + Math.sin(f.wobble) * 0.45 * f.depth + mouseWind * f.depth;

        if (f.y > height + 16) {
          f.y = -16;
          f.x = Math.random() * width;
        }
        if (f.x > width + 16) f.x = -16;
        if (f.x < -16) f.x = width + 16;

        if (f.isCrystal) {
          drawCrystal(f);
        } else {
          const grad = ctx.createRadialGradient(f.x, f.y, 0, f.x, f.y, f.radius);
          grad.addColorStop(0, `rgba(255, 255, 255, ${f.opacity})`);
          grad.addColorStop(0.65, `rgba(229, 245, 250, ${f.opacity * 0.65})`);
          grad.addColorStop(1, 'rgba(255, 255, 255, 0)');
          ctx.fillStyle = grad;
          ctx.beginPath();
          ctx.arc(f.x, f.y, f.radius, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      animationId = requestAnimationFrame(render);
    };

    window.addEventListener('resize', resize);
    window.addEventListener('mousemove', onMouseMove, { passive: true });
    animationId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', onMouseMove);
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="fixed inset-0 z-40 pointer-events-none"
    />
  );
};
