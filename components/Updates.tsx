'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import SectionReveal from './SectionReveal';

const logs = [
  {
    id: '01',
    status: 'Operational',
    detail: 'Currently accepting freelance inquiries and booking design & engineering slots for Q4 2026.'
  },
  {
    id: '02',
    status: 'Shipped',
    detail: 'Deployed Vespera Collective, a custom editorial platform for the architectural ensemble.'
  },
  {
    id: '03',
    status: 'In Build',
    detail: 'Configuring headless Shopify API connections and fluid scroll triggers for Kinesis Athletics.'
  },
  {
    id: '04',
    status: 'Research',
    detail: 'Auditing core web performance metrics, SVG stroke dash manipulation, and React 19 canary hooks.'
  }
];

export default function Updates() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);

  useEffect(() => {
    if (isHovered) return;
    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % logs.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [isHovered]);

  return (
    <section 
      id="updates" 
      className="w-full py-16 md:py-24 px-6 md:px-12 bg-bg-alt border-y border-line"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="max-w-7xl mx-auto flex flex-col md:grid md:grid-cols-[1fr_2fr_1fr] md:gap-8 items-center">
        
        {/* Title/Label Left */}
        <div className="mb-6 md:mb-0 flex items-center space-x-3 justify-self-start">
          <span className="w-2 h-2 rounded-full bg-accent animate-pulse" />
          <span className="eyebrow">Status Log</span>
        </div>

        {/* Dynamic Log Text Area */}
        <div className="w-full min-h-[80px] flex items-center justify-center text-center md:text-left py-4 md:py-0 overflow-hidden">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeIndex}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              className="w-full flex flex-col sm:flex-row items-center sm:items-start space-y-2 sm:space-y-0 sm:space-x-4"
            >
              <span className="text-[10px] font-sans font-bold uppercase tracking-wider px-2 py-0.5 border border-accent/20 text-accent rounded-sm shrink-0">
                {logs[activeIndex].status}
              </span>
              <p className="text-sm md:text-base text-fg font-sans leading-relaxed">
                {logs[activeIndex].detail}
              </p>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Numbered Pagination dots Right */}
        <div className="flex justify-center md:justify-end items-center space-x-4 mt-6 md:mt-0 select-none">
          {logs.map((log, idx) => (
            <button
              key={log.id}
              onClick={() => setActiveIndex(idx)}
              className={`font-serif text-xs transition-all duration-300 border-b pb-0.5 ${
                idx === activeIndex 
                  ? 'text-accent border-accent' 
                  : 'text-fg-muted border-transparent hover:text-fg'
              }`}
            >
              {log.id}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
