'use client';

import React from 'react';

export default function GrainOverlay() {
  return (
    <div 
      className="grain-overlay fixed inset-0 w-[300%] h-[300%] -left-[100%] -top-[100%] pointer-events-none z-[999] opacity-[0.05] mix-blend-overlay"
      aria-hidden="true"
    />
  );
}
