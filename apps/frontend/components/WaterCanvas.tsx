'use client';

import { useEffect, useRef } from 'react';

interface Ripple {
  x: number;
  y: number;
  radius: number;
  maxRadius: number;
  alpha: number;
}

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  alpha: number;
  pulseOffset: number;
}

export function WaterCanvas({ className = '' }: { className?: string }) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let width = 0;
    let height = 0;
    let animationId = 0;
    let time = 0;
    const ripples: Ripple[] = [];
    const particles: Particle[] = [];
    let lastMouseRipple = 0;

    const resize = () => {
      const parent = canvas.parentElement;
      const dpr = Math.min(window.devicePixelRatio || 1, 1.75);
      width = parent ? parent.clientWidth : window.innerWidth;
      height = parent ? parent.clientHeight : window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      particles.length = 0;
      const count = Math.min(Math.floor((width * height) / 26000), 48);
      for (let i = 0; i < count; i += 1) {
        particles.push({
          x: Math.random() * width,
          y: Math.random() * height,
          vx: (Math.random() - 0.5) * 0.18,
          vy: -0.08 - Math.random() * 0.22,
          size: 0.9 + Math.random() * 1.9,
          alpha: 0.18 + Math.random() * 0.42,
          pulseOffset: Math.random() * Math.PI * 2,
        });
      }
    };

    const spawnRipple = (x: number, y: number, maxRadius = 190, alpha = 0.26) => {
      if (ripples.length > 14) ripples.shift();
      ripples.push({ x, y, radius: 6, maxRadius, alpha });
    };

    const handlePointerMove = (e: PointerEvent) => {
      if (prefersReducedMotion) return;
      const now = performance.now();
      if (now - lastMouseRipple < 110) return;
      const rect = canvas.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      if (x >= 0 && x <= rect.width && y >= 0 && y <= rect.height) {
        spawnRipple(x, y, 130, 0.22);
        lastMouseRipple = now;
      }
    };

    const drawStaticFrame = () => {
      ctx.clearRect(0, 0, width, height);
      const grad = ctx.createRadialGradient(
        width * 0.65,
        height * 0.42,
        20,
        width * 0.65,
        height * 0.42,
        Math.max(width, height) * 0.6,
      );
      grad.addColorStop(0, 'rgba(0, 127, 107, 0.16)');
      grad.addColorStop(0.45, 'rgba(0, 63, 53, 0.1)');
      grad.addColorStop(1, 'rgba(2, 8, 7, 0)');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, width, height);
    };

    const render = () => {
      time += 0.008;
      ctx.clearRect(0, 0, width, height);

      // Subtle drifting emerald water light pools
      const gx = width * (0.58 + Math.sin(time * 0.7) * 0.08);
      const gy = height * (0.44 + Math.cos(time * 0.55) * 0.06);
      const glow = ctx.createRadialGradient(gx, gy, 10, gx, gy, Math.max(width, height) * 0.55);
      glow.addColorStop(0, 'rgba(0, 214, 160, 0.09)');
      glow.addColorStop(0.35, 'rgba(0, 127, 107, 0.08)');
      glow.addColorStop(0.7, 'rgba(0, 63, 53, 0.04)');
      glow.addColorStop(1, 'rgba(2, 8, 7, 0)');
      ctx.fillStyle = glow;
      ctx.fillRect(0, 0, width, height);

      // Soft horizontal liquid shimmer lines near bottom
      ctx.save();
      for (let i = 0; i < 4; i += 1) {
        const yBase = height * (0.72 + i * 0.065);
        ctx.beginPath();
        for (let x = 0; x <= width; x += 28) {
          const wave =
            Math.sin(x * 0.007 + time * (1.2 + i * 0.25) + i) * (5 + i * 2) +
            Math.cos(x * 0.014 - time * 0.9) * 3;
          if (x === 0) ctx.moveTo(x, yBase + wave);
          else ctx.lineTo(x, yBase + wave);
        }
        ctx.strokeStyle = `rgba(0, 214, 160, ${0.075 - i * 0.013})`;
        ctx.lineWidth = 1;
        ctx.stroke();
      }
      ctx.restore();

      // Occasional ambient water ripple
      if (Math.random() < 0.012) {
        spawnRipple(
          width * (0.2 + Math.random() * 0.65),
          height * (0.25 + Math.random() * 0.6),
          140 + Math.random() * 140,
          0.16,
        );
      }

      // Draw expanding water ripples
      for (let i = ripples.length - 1; i >= 0; i -= 1) {
        const r = ripples[i];
        r.radius += 1.35;
        const progress = r.radius / r.maxRadius;
        const currentAlpha = r.alpha * (1 - progress);
        if (progress >= 1 || currentAlpha <= 0.005) {
          ripples.splice(i, 1);
          continue;
        }
        ctx.beginPath();
        ctx.ellipse(r.x, r.y, r.radius, r.radius * 0.62, 0, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(0, 214, 160, ${currentAlpha})`;
        ctx.lineWidth = 1.25;
        ctx.stroke();
      }

      // Draw floating emerald particles
      for (const p of particles) {
        p.x += p.vx;
        p.y += p.vy;
        if (p.y < -10) {
          p.y = height + 10;
          p.x = Math.random() * width;
        }
        if (p.x < -10) p.x = width + 10;
        if (p.x > width + 10) p.x = -10;

        const twinkle = 0.65 + 0.35 * Math.sin(time * 3.5 + p.pulseOffset);
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(0, 214, 160, ${p.alpha * twinkle})`;
        ctx.fill();
      }

      animationId = window.requestAnimationFrame(render);
    };

    resize();
    window.addEventListener('resize', resize);
    window.addEventListener('pointermove', handlePointerMove, { passive: true });

    if (prefersReducedMotion) {
      drawStaticFrame();
    } else {
      spawnRipple(width * 0.62, height * 0.5, 240, 0.18);
      render();
    }

    return () => {
      window.cancelAnimationFrame(animationId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', handlePointerMove);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={`pointer-events-none block h-full w-full ${className}`}
    />
  );
}
