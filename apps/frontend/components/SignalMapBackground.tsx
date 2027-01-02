'use client';

import { motion } from 'framer-motion';

interface Hub {
  name: string;
  x: number;
  y: number;
  primary?: boolean;
}

// Normalized coordinates on a 1000x480 world grid
const HUBS: Hub[] = [
  { name: 'Bengaluru', x: 695, y: 292, primary: true },
  { name: 'Indore', x: 682, y: 256, primary: true },
  { name: 'Noida', x: 688, y: 230, primary: true },
  { name: 'Bhopal', x: 692, y: 254 },
  { name: 'Chhatarpur', x: 702, y: 248 },
  { name: 'Dubai', x: 618, y: 246 },
  { name: 'Singapore', x: 775, y: 318 },
  { name: 'London', x: 472, y: 146 },
  { name: 'San Francisco', x: 168, y: 194 },
  { name: 'Tokyo', x: 858, y: 196 },
  { name: 'Sydney', x: 868, y: 382 },
];

// Signals arcing outward from AstrumPropel's Indian engineering hubs
const ARCS: Array<{ from: [number, number]; to: [number, number]; delay: number }> = [
  { from: [695, 292], to: [472, 146], delay: 0 },
  { from: [695, 292], to: [775, 318], delay: 0.9 },
  { from: [688, 230], to: [618, 246], delay: 1.5 },
  { from: [688, 230], to: [858, 196], delay: 2.2 },
  { from: [682, 256], to: [168, 194], delay: 0.5 },
  { from: [695, 292], to: [868, 382], delay: 1.8 },
];

function buildArcPath([x1, y1]: [number, number], [x2, y2]: [number, number]) {
  const mx = (x1 + x2) / 2;
  const my = (y1 + y2) / 2;
  const dist = Math.hypot(x2 - x1, y2 - y1);
  const cy = Math.max(20, my - dist * 0.28);
  return `M ${x1} ${y1} Q ${mx} ${cy} ${x2} ${y2}`;
}

export function SignalMapBackground() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden opacity-85"
    >
      <svg
        viewBox="0 0 1000 480"
        preserveAspectRatio="xMidYMid slice"
        className="h-full w-full"
      >
        <defs>
          <pattern id="signal-dot-grid" width="22" height="22" patternUnits="userSpaceOnUse">
            <circle cx="2" cy="2" r="1.35" fill="rgba(0, 214, 160, 0.24)" />
          </pattern>
          <radialGradient id="signal-map-mask" cx="62%" cy="52%" r="62%">
            <stop offset="0%" stopColor="white" stopOpacity="1" />
            <stop offset="68%" stopColor="white" stopOpacity="0.45" />
            <stop offset="100%" stopColor="white" stopOpacity="0" />
          </radialGradient>
          <mask id="signal-fade-mask">
            <rect width="1000" height="480" fill="url(#signal-map-mask)" />
          </mask>
        </defs>

        {/* Subtle dotted world coordinate field */}
        <rect
          width="1000"
          height="480"
          fill="url(#signal-dot-grid)"
          mask="url(#signal-fade-mask)"
        />

        {/* Subtle faint latitude/longitude arcs */}
        <g stroke="rgba(0, 214, 160, 0.08)" strokeWidth="1" fill="none">
          <ellipse cx="500" cy="240" rx="460" ry="180" />
          <line x1="40" y1="240" x2="960" y2="240" />
          <line x1="692" y1="30" x2="692" y2="450" />
        </g>

        {/* Animated arcing signal beams */}
        {ARCS.map((arc, idx) => {
          const d = buildArcPath(arc.from, arc.to);
          return (
            <g key={idx}>
              <path
                d={d}
                fill="none"
                stroke="rgba(0, 214, 160, 0.14)"
                strokeWidth="1.2"
                strokeDasharray="4 6"
              />
              <motion.path
                d={d}
                fill="none"
                stroke="#00D6A0"
                strokeWidth="2"
                strokeLinecap="round"
                strokeDasharray="110 700"
                initial={{ strokeDashoffset: 810, opacity: 0 }}
                animate={{
                  strokeDashoffset: [810, 0],
                  opacity: [0, 0.95, 0.95, 0],
                }}
                transition={{
                  duration: 3.8,
                  delay: arc.delay,
                  repeat: Infinity,
                  repeatDelay: 1.2,
                  ease: 'easeInOut',
                }}
              />
            </g>
          );
        })}

        {/* Pulsing city hub nodes */}
        {HUBS.map((hub, idx) => (
          <g key={hub.name} transform={`translate(${hub.x}, ${hub.y})`}>
            <motion.circle
              r={hub.primary ? 14 : 9}
              fill="rgba(0, 214, 160, 0.18)"
              initial={{ scale: 0.7, opacity: 0.8 }}
              animate={{ scale: [0.7, 1.85, 0.7], opacity: [0.75, 0, 0.75] }}
              transition={{
                duration: 2.8,
                delay: idx * 0.22,
                repeat: Infinity,
                ease: 'easeOut',
              }}
            />
            <circle
              r={hub.primary ? 4.2 : 2.8}
              fill={hub.primary ? '#00D6A0' : '#4EEAC0'}
            />
            {(hub.primary || hub.name === 'London' || hub.name === 'Singapore' || hub.name === 'Dubai') && (
              <text
                x={hub.x > 800 ? -8 : 8}
                y="4"
                textAnchor={hub.x > 800 ? 'end' : 'start'}
                fontSize="10"
                fontWeight="600"
                fill="rgba(165, 184, 177, 0.75)"
              >
                {hub.name}
              </text>
            )}
          </g>
        ))}
      </svg>
    </div>
  );
}
