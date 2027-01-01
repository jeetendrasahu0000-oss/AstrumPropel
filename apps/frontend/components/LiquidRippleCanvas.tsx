'use client';

import { useEffect, useRef } from 'react';

interface Ripple {
  x: number;
  y: number;
  radius: number;
  maxRadius: number;
  alpha: number;
  speed: number;
}

/**
 * Free, zero-dependency interactive liquid ripple canvas inspired by fluid shaders.
 * Reacts smoothly to mouse/touch movement and adapts automatically to light/dark themes.
 */
export function LiquidRippleCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const ripples: Ripple[] = [];
    let rafId = 0;
    let width = 0;
    let height = 0;
    let lastMoveSpawn = 0;
    let lastAmbientSpawn = 0;
    let cursorX = -999;
    let cursorY = -999;

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      const rect = parent.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = rect.width;
      height = rect.height;
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const spawnRipple = (x: number, y: number, maxRadius = 150, alpha = 0.24, speed = 2.1) => {
      if (ripples.length > 26) ripples.shift();
      ripples.push({ x, y, radius: 6, maxRadius, alpha, speed });
    };

    const onPointerMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      cursorX = x;
      cursorY = y;

      const now = performance.now();
      if (x >= 0 && y >= 0 && x <= width && y <= height && now - lastMoveSpawn > 65) {
        lastMoveSpawn = now;
        spawnRipple(x, y, 130 + Math.random() * 65, 0.22, 1.9 + Math.random() * 0.8);
      }
    };

    const onPointerLeave = () => {
      cursorX = -999;
      cursorY = -999;
    };

    const onPointerDown = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      if (x >= 0 && y >= 0 && x <= width && y <= height) {
        spawnRipple(x, y, 220, 0.32, 2.7);
      }
    };

    const draw = (now: number) => {
      if (document.hidden) {
        rafId = window.requestAnimationFrame(draw);
        return;
      }

      const isLight = document.documentElement.getAttribute('data-theme') === 'light';
      ctx.clearRect(0, 0, width, height);

      // Gentle ambient droplet every ~2.4s so the surface always feels alive
      if (now - lastAmbientSpawn > 2400 && width > 0 && height > 0) {
        lastAmbientSpawn = now;
        spawnRipple(
          width * (0.18 + Math.random() * 0.64),
          height * (0.2 + Math.random() * 0.6),
          140 + Math.random() * 90,
          isLight ? 0.14 : 0.18,
          1.25,
        );
      }

      // Soft liquid sheen following cursor
      if (cursorX >= 0 && cursorY >= 0) {
        const grad = ctx.createRadialGradient(cursorX, cursorY, 0, cursorX, cursorY, 190);
        if (isLight) {
          grad.addColorStop(0, 'rgba(0, 168, 126, 0.11)');
          grad.addColorStop(0.55, 'rgba(0, 214, 160, 0.04)');
          grad.addColorStop(1, 'rgba(0, 214, 160, 0)');
        } else {
          grad.addColorStop(0, 'rgba(0, 214, 160, 0.13)');
          grad.addColorStop(0.55, 'rgba(0, 127, 107, 0.05)');
          grad.addColorStop(1, 'rgba(0, 127, 107, 0)');
        }
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(cursorX, cursorY, 190, 0, Math.PI * 2);
        ctx.fill();
      }

      // Expanding concentric fluid ripple rings
      for (let i = ripples.length - 1; i >= 0; i -= 1) {
        const r = ripples[i];
        r.radius += r.speed;
        const progress = r.radius / r.maxRadius;
        if (progress >= 1) {
          ripples.splice(i, 1);
          continue;
        }
        const fade = (1 - progress) * (1 - progress) * r.alpha;

        // Outer translucent wave
        ctx.beginPath();
        ctx.arc(r.x, r.y, r.radius, 0, Math.PI * 2);
        ctx.strokeStyle = isLight
          ? `rgba(0, 127, 107, ${fade.toFixed(3)})`
          : `rgba(0, 214, 160, ${fade.toFixed(3)})`;
        ctx.lineWidth = Math.max(0.8, 2.2 * (1 - progress));
        ctx.stroke();

        // Inner harmonic echo ring
        if (r.radius > 16) {
          ctx.beginPath();
          ctx.arc(r.x, r.y, r.radius * 0.72, 0, Math.PI * 2);
          ctx.strokeStyle = isLight
            ? `rgba(0, 214, 160, ${(fade * 0.5).toFixed(3)})`
            : `rgba(165, 243, 224, ${(fade * 0.42).toFixed(3)})`;
          ctx.lineWidth = 0.9;
          ctx.stroke();
        }
      }

      rafId = window.requestAnimationFrame(draw);
    };

    resize();
    window.addEventListener('resize', resize);
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('pointerdown', onPointerDown, { passive: true });
    document.addEventListener('pointerleave', onPointerLeave);
    rafId = window.requestAnimationFrame(draw);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerdown', onPointerDown);
      document.removeEventListener('pointerleave', onPointerLeave);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-0 h-full w-full"
    />
  );
}
