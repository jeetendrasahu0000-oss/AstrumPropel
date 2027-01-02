import type { HTMLAttributes } from 'react';

export interface ThreadsProps extends Omit<HTMLAttributes<HTMLDivElement>, 'color'> {
  color?: string | number[];
  accentColor?: string | number[];
  amplitude?: number;
  distance?: number;
  enableMouseInteraction?: boolean;
  lineCount?: number;
  thickness?: number;
  softness?: number;
  speed?: number;
  waves?: number;
  split?: number;
  fray?: number;
  angle?: number;
  seed?: number;
  parting?: number;
  taper?: number;
  brightness?: number;
  fade?: number;
  opacity?: number;
  paused?: boolean;
  className?: string;
}

export default function Threads(props: ThreadsProps): JSX.Element;
