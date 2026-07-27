'use client';

import React, { useRef } from 'react';
import { motion, useScroll } from 'framer-motion';

const steps = [
  {
    num: '01',
    phase: 'Discover',
    title: 'Audit & Alignment',
    desc: 'Deep discovery sessions to map visual goals, brand positioning, and exact content schemas before writing a single line of code.',
  },
  {
    num: '02',
    phase: 'Design',
    title: 'Art-Direction & Prototyping',
    desc: 'Creating custom typographic scales, design tokens, and fluid layout motion prototypes that define the unique cinematic mood.',
  },
  {
    num: '03',
    phase: 'Build',
    title: 'Precision Engineering',
    desc: 'Translating art direction into semantic, modular Next.js files and responsive styling powered by Tailwind CSS.',
  },
  {
    num: '04',
    phase: 'Launch',
    title: 'Optimization & Deploy',
    desc: 'Rigorous optimization for speed, 100% Core Web Vitals targets, SEO validation, and production deployment on Vercel.',
  },
  {
    num: '05',
    phase: 'Evolve',
    title: 'Maintenance & Insights',
    desc: 'Continuous analytical tracking, layout adjustments, and feature scaling to ensure the platform grows with your studio.',
  },
];

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12, delayChildren: 0.1 } },
};

const stepVariants = {
  hidden: { opacity: 0, x: -20 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] },
  },
};

export default function Process() {
  const containerRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start center', 'end center'],
  });

  return (
    <section
      id="process"
      ref={containerRef}
      className="w-full py-24 md:py-32 bg-bg-alt border-t border-line overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-10%' }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="mb-20 md:mb-28"
        >
          <p className="eyebrow mb-4">The Connection</p>
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 lg:gap-16">
            <h2 className="section-headline text-[#ededed]">How We Move.</h2>
            <p className="text-[0.875rem] text-fg-muted max-w-[44ch] leading-[1.85] lg:text-right lg:pb-1">
              Building premium digital platforms requires an unbroken sequence from intent to execution.
            </p>
          </div>
        </motion.div>

        {/* Timeline container */}
        <div className="relative max-w-3xl">
          {/* Vertical animated line */}
          <div className="absolute left-[9px] top-2 bottom-2 w-[1px] overflow-hidden">
            <div className="absolute inset-0 bg-line" />
            <motion.div
              className="absolute inset-0 bg-accent origin-top"
              style={{ scaleY: scrollYProgress }}
            />
          </div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-8%' }}
            className="pl-10 md:pl-12 space-y-16 md:space-y-20"
          >
            {steps.map((step) => (
              <motion.div
                key={step.num}
                variants={stepVariants}
                className="group relative"
              >
                {/* Node dot */}
                <div
                  className="absolute -left-[38px] md:-left-[40px] top-[4px] w-[9px] h-[9px]
                             rounded-full border border-white/15 bg-bg-alt
                             group-hover:border-accent group-hover:bg-accent/15
                             transition-all duration-500"
                />

                {/* Step content */}
                <div className="grid grid-cols-1 md:grid-cols-[130px_1fr] gap-3 md:gap-8">
                  {/* Left meta */}
                  <div className="flex md:flex-col gap-2 md:gap-1.5">
                    <span
                      className="text-[10px] uppercase tracking-[0.18em] text-accent/70
                                 font-medium group-hover:text-accent transition-colors duration-300"
                    >
                      {step.phase}
                    </span>
                    <span className="section-label text-fg-muted/35">({step.num})</span>
                  </div>

                  {/* Right detail */}
                  <div>
                    <h3
                      className="font-serif text-xl md:text-2xl text-fg mb-3 tracking-tight
                                 leading-snug group-hover:text-white transition-colors duration-300"
                    >
                      {step.title}
                    </h3>
                    <p className="text-[0.9375rem] text-fg-muted leading-[1.85] max-w-[46ch]">
                      {step.desc}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
