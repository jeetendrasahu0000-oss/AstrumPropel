'use client';

import { motion } from 'framer-motion';

interface Hub {
  name: string;
  x: number;
  y: number;
  primary?: boolean;
  label?: boolean;
}

// Accurate normalized continent polygons on a 1000x460 equirectangular world map
const CONTINENTS: string[] = [
  // North America
  'M 95,85 L 130,68 L 190,62 L 250,74 L 285,105 L 270,130 L 295,148 L 272,175 L 250,192 L 222,190 L 210,218 L 232,240 L 205,236 L 178,210 L 145,175 L 118,140 L 90,115 Z',
  // Greenland
  'M 315,42 L 368,36 L 385,68 L 352,92 L 320,76 Z',
  // South America
  'M 235,252 L 275,248 L 322,276 L 336,315 L 308,362 L 282,418 L 260,425 L 252,378 L 236,332 L 226,285 Z',
  // Europe
  'M 455,95 L 490,78 L 542,74 L 580,92 L 575,126 L 542,140 L 512,148 L 486,158 L 458,146 L 448,120 Z',
  // UK & Ireland
  'M 442,108 L 454,104 L 456,122 L 444,124 Z',
  // Africa
  'M 452,172 L 505,164 L 558,176 L 585,205 L 602,242 L 582,295 L 556,352 L 525,382 L 496,358 L 482,300 L 455,260 L 434,225 L 438,195 Z',
  // Madagascar
  'M 594,322 L 606,316 L 608,354 L 594,358 Z',
  // Asia (incl. Middle East & India)
  'M 575,92 L 640,66 L 730,62 L 825,74 L 900,98 L 910,136 L 860,158 L 835,195 L 800,228 L 775,255 L 748,268 L 725,252 L 706,294 L 688,302 L 672,262 L 645,252 L 615,244 L 592,220 L 576,184 L 568,148 Z',
  // Japan
  'M 862,162 L 876,152 L 882,174 L 866,188 Z',
  // Southeast Asia / Indonesia
  'M 762,286 L 792,292 L 818,308 L 788,314 L 760,302 Z',
  'M 822,302 L 856,306 L 848,318 L 818,312 Z',
  // Australia
  'M 790,342 L 848,332 L 892,356 L 900,398 L 864,418 L 812,408 L 782,378 Z',
  // New Zealand
  'M 922,408 L 936,396 L 934,422 L 920,428 Z',
];

const HUBS: Hub[] = [
  { name: 'Bengaluru', x: 694, y: 282, primary: true, label: true },
  { name: 'Indore', x: 682, y: 244, primary: true, label: true },
  { name: 'Noida', x: 690, y: 218, primary: true, label: true },
  { name: 'Bhopal', x: 692, y: 242 },
  { name: 'Chhatarpur', x: 702, y: 236 },
  { name: 'Dubai', x: 616, y: 234, label: true },
  { name: 'Singapore', x: 774, y: 298, label: true },
  { name: 'London', x: 454, y: 118, label: true },
  { name: 'New York', x: 262, y: 158, label: true },
  { name: 'San Francisco', x: 145, y: 168 },
  { name: 'Tokyo', x: 868, y: 170, label: true },
  { name: 'Sydney', x: 882, y: 394, label: true },
];

const ARCS: Array<{ from: [number, number]; to: [number, number]; delay: number }> = [
  { from: [694, 282], to: [454, 118], delay: 0 },
  { from: [694, 282], to: [774, 298], delay: 0.7 },
  { from: [690, 218], to: [616, 234], delay: 1.3 },
  { from: [690, 218], to: [868, 170], delay: 1.9 },
  { from: [682, 244], to: [262, 158], delay: 0.4 },
  { from: [694, 282], to: [882, 394], delay: 1.5 },
  { from: [454, 118], to: [262, 158], delay: 2.3 },
  { from: [774, 298], to: [868, 170], delay: 2.8 },
];

function buildArcPath([x1, y1]: [number, number], [x2, y2]: [number, number]) {
  const mx = (x1 + x2) / 2;
  const my = (y1 + y2) / 2;
  const dist = Math.hypot(x2 - x1, y2 - y1);
  const cy = Math.max(12, my - dist * 0.26);
  return `M ${x1} ${y1} Q ${mx} ${cy} ${x2} ${y2}`;
}

export function SignalMapBackground() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      <svg
        viewBox="0 0 1000 460"
        preserveAspectRatio="xMidYMid slice"
        className="h-full w-full"
      >
        <defs>
          {/* Crisp dotted fill inside every continent */}
          <pattern id="world-dot-pattern" width="10" height="10" patternUnits="userSpaceOnUse">
            <circle cx="3" cy="3" r="2.1" fill="#00A87E" fillOpacity="0.48" />
          </pattern>
          <clipPath id="world-continents-clip">
            {CONTINENTS.map((d, i) => (
              <path key={i} d={d} />
            ))}
          </clipPath>
          {/* Faint background ocean grid */}
          <pattern id="ocean-grid" width="40" height="40" patternUnits="userSpaceOnUse">
            <circle cx="1" cy="1" r="0.8" fill="#00A87E" fillOpacity="0.16" />
          </pattern>
        </defs>

        {/* Subtle ocean grid */}
        <rect width="1000" height="460" fill="url(#ocean-grid)" />

        {/* Subtle continent outline glow */}
        <g fill="rgba(0, 168, 126, 0.08)" stroke="rgba(0, 168, 126, 0.22)" strokeWidth="1">
          {CONTINENTS.map((d, i) => (
            <path key={i} d={d} />
          ))}
        </g>

        {/* Dotted World Map continents */}
        <rect
          width="1000"
          height="460"
          fill="url(#world-dot-pattern)"
          clipPath="url(#world-continents-clip)"
        />

        {/* Animated arcing signal beams */}
        {ARCS.map((arc, idx) => {
          const d = buildArcPath(arc.from, arc.to);
          return (
            <g key={idx}>
              <path
                d={d}
                fill="none"
                stroke="#00A87E"
                strokeOpacity="0.28"
                strokeWidth="1.25"
                strokeDasharray="4 6"
              />
              <motion.path
                d={d}
                fill="none"
                stroke="#00D6A0"
                strokeWidth="2.4"
                strokeLinecap="round"
                strokeDasharray="110 700"
                initial={{ strokeDashoffset: 810, opacity: 0 }}
                animate={{
                  strokeDashoffset: [810, 0],
                  opacity: [0, 1, 1, 0],
                }}
                transition={{
                  duration: 3.4,
                  delay: arc.delay,
                  repeat: Infinity,
                  repeatDelay: 1,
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
              r={hub.primary ? 13 : 8}
              fill="rgba(0, 214, 160, 0.28)"
              stroke="#00A87E"
              strokeWidth="1"
              initial={{ scale: 0.65, opacity: 0.85 }}
              animate={{ scale: [0.65, 1.9, 0.65], opacity: [0.85, 0, 0.85] }}
              transition={{
                duration: 2.6,
                delay: idx * 0.2,
                repeat: Infinity,
                ease: 'easeOut',
              }}
            />
            <circle
              r={hub.primary ? 4.4 : 3}
              fill={hub.primary ? '#007F6B' : '#00D6A0'}
              stroke="#ffffff"
              strokeWidth="1.2"
            />
            {hub.label && (
              <text
                x={hub.x > 840 ? -9 : 9}
                y={hub.name === 'Noida' ? -4 : hub.name === 'Bengaluru' ? 12 : 4}
                textAnchor={hub.x > 840 ? 'end' : 'start'}
                fontSize="10"
                fontWeight="700"
                fill="#047857"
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
