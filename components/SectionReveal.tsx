'use client';

import React from 'react';
import { motion } from 'framer-motion';

interface SectionRevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  direction?: 'up' | 'down' | 'left' | 'right' | 'none';
  duration?: number;
}

export default function SectionReveal({
  children,
  className = '',
  delay = 0,
  direction = 'up',
  duration = 0.8,
}: SectionRevealProps) {
  const directionOffset = 30;

  const offsets = {
    up: { y: directionOffset },
    down: { y: -directionOffset },
    left: { x: directionOffset },
    right: { x: -directionOffset },
    none: {},
  };

  const initialOffset = offsets[direction];

  return (
    <motion.div
      initial={{
        opacity: 0,
        ...initialOffset,
      }}
      whileInView={{
        opacity: 1,
        x: 0,
        y: 0,
      }}
      viewport={{ once: true, margin: '-8%' }}
      transition={{
        duration: duration,
        delay: delay,
        ease: [0.22, 1, 0.36, 1], // Custom cinematic bezier matching --ease
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
