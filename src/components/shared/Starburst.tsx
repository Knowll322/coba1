import React from 'react';
import { motion } from 'framer-motion';

interface StarburstProps {
  className?: string;
  size?: number;
  points?: number;
  color?: string;
  speed?: number;
  reverse?: boolean;
}

export const Starburst: React.FC<StarburstProps> = ({
  className = '',
  size = 120,
  points = 16,
  color = 'currentColor',
  speed = 35,
  reverse = false
}) => {
  // Generate starburst polygon points
  const innerRadius = size * 0.28;
  const outerRadius = size * 0.48;
  const center = size / 2;

  const pathPoints: string[] = [];
  const total = points * 2;

  for (let i = 0; i < total; i++) {
    const radius = i % 2 === 0 ? outerRadius : innerRadius;
    const angle = (i * Math.PI) / points - Math.PI / 2;
    const x = center + radius * Math.cos(angle);
    const y = center + radius * Math.sin(angle);
    pathPoints.push(`${x},${y}`);
  }

  return (
    <motion.svg
      width={size}
      height={size}
      viewBox={`0 0 ${size} ${size}`}
      className={`inline-block ${className}`}
      animate={{ rotate: reverse ? -360 : 360 }}
      transition={{ duration: speed, repeat: Infinity, ease: 'linear' }}
    >
      <polygon
        points={pathPoints.join(' ')}
        fill={color}
        className="opacity-90 transition-colors"
      />
      {/* Central ring */}
      <circle
        cx={center}
        cy={center}
        r={innerRadius * 0.55}
        fill="none"
        stroke={color}
        strokeWidth="1.5"
      />
      <circle
        cx={center}
        cy={center}
        r={innerRadius * 0.2}
        fill={color}
      />
    </motion.svg>
  );
};

export const OrbitalRing: React.FC<{ size?: number; className?: string; color?: string }> = ({
  size = 200,
  className = '',
  color = 'currentColor'
}) => {
  const center = size / 2;
  return (
    <motion.svg
      width={size}
      height={size}
      viewBox={`0 0 ${size} ${size}`}
      className={`pointer-events-none ${className}`}
      animate={{ rotate: 360 }}
      transition={{ duration: 60, repeat: Infinity, ease: 'linear' }}
    >
      <circle
        cx={center}
        cy={center}
        r={size * 0.44}
        fill="none"
        stroke={color}
        strokeWidth="1"
        strokeDasharray="4 6"
        opacity="0.5"
      />
      <circle
        cx={center}
        cy={center}
        r={size * 0.36}
        fill="none"
        stroke={color}
        strokeWidth="0.75"
        opacity="0.3"
      />
      <line x1={center} y1={0} x2={center} y2={size} stroke={color} strokeWidth="0.5" opacity="0.25" />
      <line x1={0} y1={center} x2={size} y2={center} stroke={color} strokeWidth="0.5" opacity="0.25" />
    </motion.svg>
  );
};
