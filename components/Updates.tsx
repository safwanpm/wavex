'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const logs = [
  {
    id: '01',
    status: 'Operational',
    statusColor: 'text-emerald-400/80 border-emerald-500/25 bg-emerald-500/5',
    dotColor: 'bg-emerald-400',
    detail: 'Currently accepting freelance inquiries and booking design & engineering slots for Q4 2026.',
  },
  {
    id: '02',
    status: 'Shipped',
    statusColor: 'text-sky-400/80 border-sky-500/25 bg-sky-500/5',
    dotColor: 'bg-sky-400',
    detail: 'Deployed Vespera Collective, a custom editorial platform for the architectural ensemble.',
  },
  {
    id: '03',
    status: 'In Build',
    statusColor: 'text-amber-400/80 border-amber-500/25 bg-amber-500/5',
    dotColor: 'bg-amber-400',
    detail: 'Configuring headless Shopify API connections and fluid scroll triggers for Kinesis Athletics.',
  },
  {
    id: '04',
    status: 'Research',
    statusColor: 'text-fg-muted border-line bg-transparent',
    dotColor: 'bg-fg-muted/40',
    detail: 'Auditing core web performance metrics, SVG stroke dash manipulation, and React 19 canary hooks.',
  },
];

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.08, delayChildren: 0.1 } },
};

const cardVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] } },
};

export default function Updates() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);

  useEffect(() => {
    if (isHovered) return;
    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % logs.length);
    }, 4500);
    return () => clearInterval(interval);
  }, [isHovered]);

  return (
    <section
      id="updates"
      className="w-full py-20 md:py-24 bg-[#0f0f0f] border-t border-line"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header row */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-10%' }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="flex items-center justify-between mb-10"
        >
          <div className="flex items-center gap-3">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse shrink-0" />
            <span className="eyebrow">Live Status</span>
          </div>

          {/* Progress pill indicators */}
          <div className="flex items-center gap-2">
            {logs.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setActiveIndex(idx)}
                aria-label={`View status ${idx + 1}`}
                className="relative h-1.5 rounded-full overflow-hidden bg-white/10 transition-all duration-300"
                style={{ width: idx === activeIndex ? '2rem' : '0.375rem' }}
              >
                {idx === activeIndex && (
                  <motion.div
                    layoutId="status-pill"
                    className="absolute inset-0 bg-accent rounded-full"
                    transition={{ type: 'spring', stiffness: 400, damping: 35 }}
                  />
                )}
              </button>
            ))}
          </div>
        </motion.div>

        {/* Status Cards Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-8%' }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4"
        >
          {logs.map((log, idx) => (
            <motion.button
              key={log.id}
              variants={cardVariants}
              onClick={() => setActiveIndex(idx)}
              whileHover={{ y: -3, transition: { duration: 0.25, ease: [0.22, 1, 0.36, 1] } }}
              className={`relative text-left border rounded-[3px] p-6 cursor-pointer
                         transition-all duration-500 outline-none group ${
                idx === activeIndex
                  ? 'border-accent/25 bg-accent/[0.03] shadow-[0_0_0_1px_rgba(201,194,179,0.06)]'
                  : 'border-line bg-transparent hover:border-white/10 hover:bg-white/[0.015]'
              }`}
            >
              {/* Top accent line for active */}
              <AnimatePresence>
                {idx === activeIndex && (
                  <motion.div
                    layoutId="active-line"
                    className="absolute top-0 left-0 right-0 h-[1px] bg-accent/60 rounded-t-[3px]"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.3 }}
                  />
                )}
              </AnimatePresence>

              {/* Status badge */}
              <span
                className={`inline-flex items-center gap-1.5 text-[9px] font-semibold uppercase
                           tracking-[0.18em] px-2.5 py-1 border rounded-[2px] mb-5 ${log.statusColor}`}
              >
                <span className={`w-1.5 h-1.5 rounded-full shrink-0 ${log.dotColor}`} />
                {log.status}
              </span>

              {/* Log detail */}
              <p
                className={`text-[0.875rem] leading-[1.78] transition-colors duration-300 ${
                  idx === activeIndex ? 'text-fg/85' : 'text-fg-muted group-hover:text-fg/60'
                }`}
              >
                {log.detail}
              </p>

              {/* ID marker */}
              <p className="section-label mt-5 text-fg-muted/30">#{log.id}</p>
            </motion.button>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
