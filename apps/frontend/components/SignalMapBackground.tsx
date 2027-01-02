'use client';

import { useEffect, useRef } from 'react';

interface Hub {
  name: string;
  x: number; // normalized 0..1
  y: number; // normalized 0..1
  primary?: boolean;
  label?: boolean;
}

// Accurate normalized world continent polygons (0..1 equirectangular space)
const CONTINENT_POLYS: Array<Array<[number, number]>> = [
  // North America
  [
    [0.09, 0.2], [0.14, 0.14], [0.22, 0.13], [0.28, 0.17], [0.3, 0.24],
    [0.27, 0.3], [0.3, 0.35], [0.26, 0.42], [0.23, 0.44], [0.21, 0.5],
    [0.24, 0.54], [0.2, 0.53], [0.17, 0.46], [0.13, 0.36], [0.09, 0.27],
  ],
  // Greenland
  [[0.32, 0.09], [0.38, 0.08], [0.4, 0.15], [0.35, 0.2], [0.32, 0.16]],
  // South America
  [
    [0.235, 0.56], [0.28, 0.55], [0.33, 0.62], [0.34, 0.72], [0.31, 0.82],
    [0.285, 0.92], [0.26, 0.93], [0.25, 0.82], [0.235, 0.72], [0.225, 0.63],
  ],
  // Europe
  [
    [0.445, 0.21], [0.49, 0.16], [0.55, 0.16], [0.585, 0.2], [0.58, 0.28],
    [0.545, 0.32], [0.5, 0.34], [0.465, 0.35], [0.445, 0.31], [0.438, 0.26],
  ],
  // Africa
  [
    [0.45, 0.38], [0.51, 0.36], [0.565, 0.39], [0.59, 0.46], [0.61, 0.54],
    [0.585, 0.66], [0.555, 0.78], [0.525, 0.84], [0.495, 0.79], [0.48, 0.66],
    [0.455, 0.56], [0.43, 0.48], [0.435, 0.42],
  ],
  // Asia + Middle East + India
  [
    [0.575, 0.2], [0.64, 0.14], [0.74, 0.13], [0.84, 0.16], [0.915, 0.22],
    [0.92, 0.31], [0.87, 0.36], [0.845, 0.44], [0.805, 0.51], [0.775, 0.58],
    [0.745, 0.59], [0.725, 0.55], [0.706, 0.66], [0.688, 0.68], [0.672, 0.58],
    [0.642, 0.56], [0.61, 0.54], [0.59, 0.48], [0.572, 0.39], [0.568, 0.31],
  ],
  // Japan
  [[0.865, 0.36], [0.882, 0.33], [0.89, 0.39], [0.87, 0.42]],
  // Indonesia / SE Asia islands
  [[0.76, 0.64], [0.80, 0.65], [0.825, 0.69], [0.79, 0.7], [0.76, 0.68]],
  // Australia
  [
    [0.79, 0.76], [0.85, 0.74], [0.9, 0.79], [0.905, 0.88], [0.865, 0.92],
    [0.81, 0.9], [0.78, 0.84],
  ],
];

const HUBS: Hub[] = [
  { name: 'Bengaluru', x: 0.694, y: 0.625, primary: true, label: true },
  { name: 'Indore', x: 0.682, y: 0.545, primary: true, label: true },
  { name: 'Noida', x: 0.69, y: 0.485, primary: true, label: true },
  { name: 'Bhopal', x: 0.692, y: 0.54 },
  { name: 'Chhatarpur', x: 0.702, y: 0.525 },
  { name: 'Dubai', x: 0.616, y: 0.515, label: true },
  { name: 'Singapore', x: 0.774, y: 0.66, label: true },
  { name: 'London', x: 0.456, y: 0.255, label: true },
  { name: 'New York', x: 0.262, y: 0.35, label: true },
  { name: 'Tokyo', x: 0.872, y: 0.375, label: true },
  { name: 'Sydney', x: 0.882, y: 0.865, label: true },
];

const ARC_LINKS: Array<[number, number]> = [
  [0, 7], // Bengaluru -> London
  [0, 6], // Bengaluru -> Singapore
  [2, 5], // Noida -> Dubai
  [2, 9], // Noida -> Tokyo
  [1, 8], // Indore -> New York
  [0, 10], // Bengaluru -> Sydney
  [7, 8], // London -> New York
  [6, 9], // Singapore -> Tokyo
];

function pointInPoly(px: number, py: number, poly: Array<[number, number]>) {
  let inside = false;
  for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
    const [xi, yi] = poly[i];
    const [xj, yj] = poly[j];
    const intersect =
      yi > py !== yj > py && px < ((xj - xi) * (py - yi)) / (yj - yi + 1e-9) + xi;
    if (intersect) inside = !inside;
  }
  return inside;
}

function isLand(px: number, py: number) {
  for (const poly of CONTINENT_POLYS) {
    if (pointInPoly(px, py, poly)) return true;
  }
  return false;
}

function quadPoint(
  t: number,
  x0: number,
  y0: number,
  cx: number,
  cy: number,
  x1: number,
  y1: number,
): [number, number] {
  const mt = 1 - t;
  return [
    mt * mt * x0 + 2 * mt * t * cx + t * t * x1,
    mt * mt * y0 + 2 * mt * t * cy + t * t * y1,
  ];
}

export function SignalMapBackground() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let width = 0;
    let height = 0;
    let rafId = 0;
    let dots: Array<[number, number]> = [];

    const buildDots = () => {
      dots = [];
      const cols = Math.max(58, Math.min(96, Math.round(width / 15)));
      const rows = Math.max(26, Math.min(44, Math.round(height / 14)));
      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const nx = (c + 0.5) / cols;
          const ny = (r + 0.5) / rows;
          if (isLand(nx, ny)) {
            dots.push([nx * width, ny * height]);
          }
        }
      }
    };

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      const rect = parent.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = Math.max(1, rect.width);
      height = Math.max(1, rect.height);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      buildDots();
    };

    const draw = (time: number) => {
      const isLight = document.documentElement.getAttribute('data-theme') === 'light';
      ctx.clearRect(0, 0, width, height);

      // 1. Sleek Black / Gray dotted continents (high elegance, zero conflict)
      ctx.fillStyle = isLight ? 'rgba(30, 41, 59, 0.28)' : 'rgba(148, 163, 184, 0.26)';
      const dotR = width < 640 ? 1.5 : 2;
      for (let i = 0; i < dots.length; i++) {
        const [dx, dy] = dots[i];
        ctx.beginPath();
        ctx.arc(dx, dy, dotR, 0, Math.PI * 2);
        ctx.fill();
      }

      // 2. Monochrome Charcoal/Gray signal arcs & travelling luminous pulses
      const tSec = time * 0.001;
      for (let i = 0; i < ARC_LINKS.length; i++) {
        const [fromIdx, toIdx] = ARC_LINKS[i];
        const a = HUBS[fromIdx];
        const b = HUBS[toIdx];
        const x0 = a.x * width;
        const y0 = a.y * height;
        const x1 = b.x * width;
        const y1 = b.y * height;
        const mx = (x0 + x1) / 2;
        const dist = Math.hypot(x1 - x0, y1 - y0);
        const cy = Math.max(14, (y0 + y1) / 2 - dist * 0.24);

        // Static dashed arc guide
        ctx.save();
        ctx.setLineDash([3, 6]);
        ctx.beginPath();
        ctx.moveTo(x0, y0);
        ctx.quadraticCurveTo(mx, cy, x1, y1);
        ctx.strokeStyle = isLight ? 'rgba(15, 23, 42, 0.22)' : 'rgba(148, 163, 184, 0.24)';
        ctx.lineWidth = 1.1;
        ctx.stroke();
        ctx.restore();

        // Moving signal comet
        if (!reduceMotion) {
          const progress = (tSec * 0.26 + i * 0.21) % 1;
          const tailStart = Math.max(0, progress - 0.16);

          ctx.beginPath();
          const steps = 16;
          for (let s = 0; s <= steps; s++) {
            const st = tailStart + (progress - tailStart) * (s / steps);
            const [px, py] = quadPoint(st, x0, y0, mx, cy, x1, y1);
            if (s === 0) ctx.moveTo(px, py);
            else ctx.lineTo(px, py);
          }
          ctx.strokeStyle = isLight ? '#1E293B' : '#E2E8F0';
          ctx.lineWidth = 2.1;
          ctx.lineCap = 'round';
          ctx.stroke();

          // Glowing head dot
          const [hx, hy] = quadPoint(progress, x0, y0, mx, cy, x1, y1);
          ctx.beginPath();
          ctx.arc(hx, hy, 3.2, 0, Math.PI * 2);
          ctx.fillStyle = isLight ? '#0F172A' : '#FFFFFF';
          ctx.fill();
        }
      }

      // 3. Pulsing black/gray city hub nodes & crisp labels
      for (let i = 0; i < HUBS.length; i++) {
        const hub = HUBS[i];
        const hx = hub.x * width;
        const hy = hub.y * height;

        if (!reduceMotion) {
          const pulse = (tSec * 0.62 + i * 0.17) % 1;
          const pr = (hub.primary ? 5.5 : 3.5) + pulse * (hub.primary ? 15 : 9);
          ctx.beginPath();
          ctx.arc(hx, hy, pr, 0, Math.PI * 2);
          ctx.strokeStyle = isLight
            ? `rgba(15, 23, 42, ${((1 - pulse) * 0.5).toFixed(3)})`
            : `rgba(226, 232, 240, ${((1 - pulse) * 0.5).toFixed(3)})`;
          ctx.lineWidth = 1.2;
          ctx.stroke();
        }

        ctx.beginPath();
        ctx.arc(hx, hy, hub.primary ? 4.2 : 2.8, 0, Math.PI * 2);
        ctx.fillStyle = isLight ? (hub.primary ? '#0F172A' : '#475569') : hub.primary ? '#FFFFFF' : '#94A3B8';
        ctx.fill();
        ctx.lineWidth = 1.3;
        ctx.strokeStyle = isLight ? '#FFFFFF' : '#020807';
        ctx.stroke();

        if (hub.label && width >= 460) {
          ctx.font = '600 9.5px Outfit, system-ui, sans-serif';
          ctx.fillStyle = isLight ? 'rgba(15, 23, 42, 0.72)' : 'rgba(203, 213, 225, 0.78)';
          const rightSide = hub.x > 0.8;
          ctx.textAlign = rightSide ? 'right' : 'left';
          const yOff = hub.name === 'Noida' ? -6 : hub.name === 'Bengaluru' ? 13 : 3;
          ctx.fillText(hub.name, hx + (rightSide ? -7 : 7), hy + yOff);
        }
      }

      if (!reduceMotion && !document.hidden) {
        rafId = window.requestAnimationFrame(draw);
      } else if (!reduceMotion) {
        rafId = window.requestAnimationFrame(draw);
      }
    };

    resize();
    window.addEventListener('resize', resize);
    draw(0);
    if (!reduceMotion) {
      rafId = window.requestAnimationFrame(draw);
    }

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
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
