'use client';

import { useEffect, useRef } from 'react';

interface Particle {
  x: number;
  y: number;
  sx: number; // start scattered X
  sy: number; // start scattered Y
  ox: number; // target origin X
  oy: number; // target origin Y
  vx: number;
  vy: number;
  size: number;
  alpha: number;
  phase: number;
  delay: number; // staggered 0..0.38 of 3s intro
  tint: boolean;
}

interface BgParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  alpha: number;
}

interface Ripple {
  x: number;
  y: number;
  radius: number;
  maxRadius: number;
  alpha: number;
}

export interface ParticleWordmarkProps {
  text?: string;
  className?: string;
}

const INTRO_DURATION_MS = 3000;

function easeOutExpo(t: number) {
  return t >= 1 ? 1 : 1 - Math.pow(2, -10 * t);
}

export function ParticleWordmark({
  text = 'ASTRUMPROPEL',
  className = '',
}: ParticleWordmarkProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let width = 0;
    let height = 0;
    let dpr = 1;
    let rafId = 0;
    let frame = 0;
    let isVisible = true;
    let introStart = performance.now();
    let introComplete = prefersReducedMotion;

    const particles: Particle[] = [];
    const bgParticles: BgParticle[] = [];
    const ripples: Ripple[] = [];

    const pointer = {
      x: -9999,
      y: -9999,
      vx: 0,
      vy: 0,
      active: false,
      lastRipple: 0,
    };

    const buildParticles = () => {
      particles.length = 0;
      bgParticles.length = 0;

      const offscreen = document.createElement('canvas');
      offscreen.width = width;
      offscreen.height = height;
      const octx = offscreen.getContext('2d');
      if (!octx) return;

      const targetWidth = width * (width < 640 ? 0.92 : 0.88);
      let fontSize = Math.min(Math.floor(width * 0.135), 175);
      octx.textAlign = 'center';
      octx.textBaseline = 'middle';

      const setFont = (size: number) => {
        octx.font = `700 ${size}px Outfit, "Plus Jakarta Sans", system-ui, -apple-system, sans-serif`;
      };

      setFont(fontSize);
      const measured = octx.measureText(text).width;
      if (measured > 0) {
        fontSize = Math.floor(fontSize * (targetWidth / measured));
        fontSize = Math.max(28, Math.min(fontSize, 185));
        setFont(fontSize);
      }

      octx.clearRect(0, 0, width, height);
      octx.fillStyle = '#FFFFFF';
      octx.fillText(text, width / 2, height / 2);

      const imageData = octx.getImageData(0, 0, width, height).data;
      const step = 4;

      for (let y = 0; y < height; y += step) {
        for (let x = 0; x < width; x += step) {
          const idx = (y * width + x) * 4 + 3;
          if (imageData[idx] > 125) {
            // Wide scattered starting positions flying in from all directions over 3 seconds
            const angle = Math.random() * Math.PI * 2;
            const radius = Math.max(width, height) * (0.45 + Math.random() * 0.65);
            const sx = prefersReducedMotion ? x : width / 2 + Math.cos(angle) * radius;
            const sy = prefersReducedMotion ? y : height / 2 + Math.sin(angle) * radius;

            // Gentle left-to-right + random stagger so letters feel alive as they fly together
            const xNorm = x / Math.max(1, width);
            const delay = prefersReducedMotion ? 0 : Math.min(0.36, xNorm * 0.18 + Math.random() * 0.18);

            particles.push({
              x: sx,
              y: sy,
              sx,
              sy,
              ox: x,
              oy: y,
              vx: 0,
              vy: 0,
              size: width < 640 ? 1.1 + Math.random() * 0.7 : 1.15 + Math.random() * 0.85,
              alpha: 0.72 + Math.random() * 0.28,
              phase: Math.random() * Math.PI * 2,
              delay,
              tint: Math.random() < 0.15,
            });
          }
        }
      }

      introStart = performance.now();
      introComplete = prefersReducedMotion;

      const bgCount = width < 640 ? 28 : 56;
      for (let i = 0; i < bgCount; i += 1) {
        bgParticles.push({
          x: Math.random() * width,
          y: Math.random() * height,
          vx: (Math.random() - 0.5) * 0.22,
          vy: (Math.random() - 0.5) * 0.22,
          size: 0.8 + Math.random() * 1.4,
          alpha: 0.12 + Math.random() * 0.26,
        });
      }
    };

    const resize = () => {
      const parent = canvas.parentElement;
      width = parent ? parent.clientWidth : window.innerWidth;
      height = parent ? parent.clientHeight : 320;
      dpr = Math.min(window.devicePixelRatio || 1, 2);

      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      buildParticles();
    };

    const spawnRipple = (x: number, y: number, strength = 1) => {
      if (ripples.length > 8) ripples.shift();
      ripples.push({
        x,
        y,
        radius: 8,
        maxRadius: 110 + Math.min(strength * 28, 120),
        alpha: 0.24,
      });
    };

    const updatePointer = (clientX: number, clientY: number) => {
      const rect = canvas.getBoundingClientRect();
      const nx = clientX - rect.left;
      const ny = clientY - rect.top;

      if (pointer.active) {
        pointer.vx = (nx - pointer.x) * 0.65;
        pointer.vy = (ny - pointer.y) * 0.65;
      } else {
        pointer.vx = 0;
        pointer.vy = 0;
      }

      pointer.x = nx;
      pointer.y = ny;
      pointer.active = true;

      const speed = Math.hypot(pointer.vx, pointer.vy);
      const now = performance.now();
      if (speed > 4 && now - pointer.lastRipple > 85) {
        spawnRipple(nx, ny, speed * 0.2);
        pointer.lastRipple = now;
      }
    };

    const onPointerMove = (e: PointerEvent) => updatePointer(e.clientX, e.clientY);
    const onPointerLeave = () => {
      pointer.active = false;
      pointer.vx = 0;
      pointer.vy = 0;
      pointer.x = -9999;
      pointer.y = -9999;
    };
    const onTouchMove = (e: TouchEvent) => {
      if (e.touches.length > 0) updatePointer(e.touches[0].clientX, e.touches[0].clientY);
    };
    const onVisibility = () => {
      isVisible = !document.hidden;
    };

    const drawStatic = () => {
      ctx.clearRect(0, 0, width, height);
      for (const p of particles) {
        ctx.fillStyle = p.tint
          ? `rgba(0, 214, 160, ${p.alpha * 0.85})`
          : `rgba(255, 255, 255, ${p.alpha})`;
        ctx.beginPath();
        ctx.arc(p.ox, p.oy, p.size, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    const animate = () => {
      rafId = window.requestAnimationFrame(animate);
      if (!isVisible) return;

      const isLight = document.documentElement.getAttribute('data-theme') === 'light';
      frame += 1;
      const t = frame * 0.018;
      const elapsed = performance.now() - introStart;
      const globalProgress = Math.min(1, elapsed / INTRO_DURATION_MS);

      if (!introComplete && globalProgress >= 1) {
        introComplete = true;
      }

      ctx.clearRect(0, 0, width, height);

      // Ambient drifting background dust particles
      for (const b of bgParticles) {
        b.x += b.vx;
        b.y += b.vy;
        if (b.x < -10) b.x = width + 10;
        if (b.x > width + 10) b.x = -10;
        if (b.y < -10) b.y = height + 10;
        if (b.y > height + 10) b.y = -10;
        ctx.fillStyle = `rgba(165, 224, 210, ${b.alpha})`;
        ctx.beginPath();
        ctx.arc(b.x, b.y, b.size, 0, Math.PI * 2);
        ctx.fill();
      }

      // Liquid ripple rings
      for (let i = ripples.length - 1; i >= 0; i -= 1) {
        const r = ripples[i];
        r.radius += 3.2;
        const progress = r.radius / r.maxRadius;
        if (progress >= 1) {
          ripples.splice(i, 1);
          continue;
        }
        const a = r.alpha * (1 - progress);
        ctx.beginPath();
        ctx.arc(r.x, r.y, r.radius, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(0, 214, 160, ${a})`;
        ctx.lineWidth = 1;
        ctx.stroke();
      }

      pointer.vx *= 0.88;
      pointer.vy *= 0.88;

      const radius = width < 640 ? 85 : 135;
      const radiusSq = radius * radius;
      const stiffness = 0.062;
      const damping = 0.82;

      for (let i = 0; i < particles.length; i += 1) {
        const p = particles[i];

        if (!introComplete) {
          // Smooth 3-second swirling fly-in assembly
          const localRaw = (globalProgress - p.delay) / Math.max(0.01, 1 - p.delay);
          const local = Math.max(0, Math.min(1, localRaw));
          const eased = easeOutExpo(local);
          const swirl = (1 - eased) * 26 * Math.sin(p.phase + local * Math.PI * 2);

          p.x = p.sx + (p.ox - p.sx) * eased + swirl;
          p.y = p.sy + (p.oy - p.sy) * eased + (1 - eased) * 18 * Math.cos(p.phase + local * Math.PI);

          const flyGlow = 1 - eased;
          if (flyGlow > 0.25 || p.tint) {
            ctx.fillStyle = isLight
              ? `rgba(0, 127, 107, ${0.45 + (1 - flyGlow * 0.4) * 0.5})`
              : `rgba(0, 214, 160, ${0.35 + (1 - flyGlow * 0.4) * 0.6})`;
          } else {
            ctx.fillStyle = isLight
              ? `rgba(7, 22, 18, ${0.45 + eased * (p.alpha - 0.4)})`
              : `rgba(255, 255, 255, ${0.4 + eased * (p.alpha - 0.4)})`;
          }

          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size + flyGlow * 0.65, 0, Math.PI * 2);
          ctx.fill();
          continue;
        }

        // Idle organic breathing once assembled
        const idleX = Math.sin(t + p.phase) * 0.6;
        const idleY = Math.cos(t * 0.9 + p.phase) * 0.6;

        let ax = (p.ox + idleX - p.x) * stiffness;
        let ay = (p.oy + idleY - p.y) * stiffness;

        if (pointer.active) {
          const dx = p.x - pointer.x;
          const dy = p.y - pointer.y;
          const distSq = dx * dx + dy * dy;

          if (distSq < radiusSq && distSq > 0.01) {
            const dist = Math.sqrt(distSq);
            const influence = 1 - dist / radius;
            const eased = influence * influence;

            const repulse = eased * 7.8;
            ax += (dx / dist) * repulse;
            ay += (dy / dist) * repulse;

            ax += pointer.vx * eased * 0.36;
            ay += pointer.vy * eased * 0.36;
          }
        }

        for (let rIdx = 0; rIdx < ripples.length; rIdx += 1) {
          const r = ripples[rIdx];
          const rdx = p.x - r.x;
          const rdy = p.y - r.y;
          const rDist = Math.sqrt(rdx * rdx + rdy * rdy);
          const band = Math.abs(rDist - r.radius);
          if (band < 18 && rDist > 0.1) {
            const wavePush = (1 - band / 18) * (1 - r.radius / r.maxRadius) * 1.4;
            ax += (rdx / rDist) * wavePush;
            ay += (rdy / rDist) * wavePush;
          }
        }

        p.vx = (p.vx + ax) * damping;
        p.vy = (p.vy + ay) * damping;
        p.x += p.vx;
        p.y += p.vy;

        const disp = Math.abs(p.x - p.ox) + Math.abs(p.y - p.oy);
        const energy = Math.min(disp / 24, 1);

        if (energy > 0.25) {
          ctx.fillStyle = isLight
            ? `rgba(0, 127, 107, ${0.55 + energy * 0.45})`
            : `rgba(0, 214, 160, ${0.45 + energy * 0.5})`;
        } else if (p.tint) {
          ctx.fillStyle = isLight
            ? `rgba(0, 168, 126, ${p.alpha * 0.85})`
            : `rgba(120, 255, 224, ${p.alpha * 0.85})`;
        } else {
          ctx.fillStyle = isLight
            ? `rgba(7, 22, 18, ${p.alpha})`
            : `rgba(255, 255, 255, ${p.alpha})`;
        }

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size + energy * 0.7, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    resize();

    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(() => {
        resize();
        if (prefersReducedMotion) drawStatic();
      });
    }

    window.addEventListener('resize', resize);
    canvas.addEventListener('pointermove', onPointerMove, { passive: true });
    canvas.addEventListener('pointerleave', onPointerLeave, { passive: true });
    canvas.addEventListener('touchmove', onTouchMove, { passive: true });
    canvas.addEventListener('touchend', onPointerLeave, { passive: true });
    document.addEventListener('visibilitychange', onVisibility);

    if (prefersReducedMotion) {
      drawStatic();
    } else {
      animate();
    }

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      canvas.removeEventListener('pointermove', onPointerMove);
      canvas.removeEventListener('pointerleave', onPointerLeave);
      canvas.removeEventListener('touchmove', onTouchMove);
      canvas.removeEventListener('touchend', onPointerLeave);
      document.removeEventListener('visibilitychange', onVisibility);
    };
  }, [text]);

  return (
    <canvas
      ref={canvasRef}
      role="img"
      aria-label={`${text} interactive particle wordmark`}
      className={`block h-full w-full cursor-crosshair touch-none select-none ${className}`}
    />
  );
}
