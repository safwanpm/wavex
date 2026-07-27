'use client';

import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

const stats = [
  { num: '4+', label: 'Years of Practice' },
  { num: '50+', label: 'Projects Shipped' },
  { num: '100%', label: 'Core Web Vitals' },
];

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1, delayChildren: 0.1 } },
};

const itemVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] as const },
  },
};

export default function About() {
  const imageContainerRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: imageContainerRef,
    offset: ['start end', 'end start'],
  });

  const imageY = useTransform(scrollYProgress, [0, 1], [-45, 45]);

  return (
    <section
      id="about"
      className="w-full py-24 md:py-32 bg-[#131313] border-t border-line"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Main two-column grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-start">

          {/* Left — Visual Frame */}
          <motion.div
            ref={imageContainerRef}
            initial={{ opacity: 0, scale: 0.97 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: '-10%' }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            className="relative w-full h-[420px] md:h-[540px] overflow-hidden rounded-[2px]
                       border border-line bg-gradient-to-br from-[#1c1c1c] to-[#161616] group"
          >
            {/* Parallax artwork */}
            <motion.div
              style={{ y: imageY }}
              className="absolute inset-0 w-full h-[120%] -top-[10%] flex flex-col items-center justify-center
                         select-none pointer-events-none"
            >
              <div
                className="w-[52%] h-[58%] border border-accent/10 absolute rotate-[7deg]
                           group-hover:rotate-[9deg] transition-transform duration-[1.2s] ease-out"
              />
              <div
                className="w-[54%] h-[60%] border border-accent/[0.04] absolute -rotate-[4deg]
                           group-hover:-rotate-[6deg] transition-transform duration-[1.2s] ease-out"
              />
              <div className="w-56 h-56 rounded-full bg-accent/[0.035] blur-3xl absolute" />
              <span className="font-serif text-[13vw] md:text-[8vw] font-light text-accent/[0.1] tracking-tighter select-none">
                W<span className="italic text-accent/[0.04]">X</span>
              </span>
            </motion.div>

            {/* Corner hairlines */}
            <div className="absolute top-5 left-5 w-5 h-5 border-t border-l border-line/60" />
            <div className="absolute top-5 right-5 w-5 h-5 border-t border-r border-line/60" />
            <div className="absolute bottom-5 left-5 w-5 h-5 border-b border-l border-line/60" />
            <div className="absolute bottom-5 right-5 w-5 h-5 border-b border-r border-line/60" />

            {/* Bottom label */}
            <div className="absolute bottom-0 left-0 right-0 px-6 py-4 border-t border-line/40
                            flex items-center justify-between">
              <span className="text-[9px] uppercase tracking-[0.2em] text-fg-muted/50 font-sans">
                WaveX Studio
              </span>
              <span className="text-[9px] uppercase tracking-[0.2em] text-fg-muted/50 font-sans">
                Est. 2021
              </span>
            </div>
          </motion.div>

          {/* Right — Text Content */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-10%' }}
            className="flex flex-col justify-center lg:pt-4"
          >
            <motion.p variants={itemVariants} className="eyebrow mb-7">
              Formed By
            </motion.p>

            <motion.h2
              variants={itemVariants}
              className="font-serif text-[1.75rem] md:text-[2.25rem] lg:text-[2.5rem] text-[#ededed]
                         font-normal leading-snug tracking-tight mb-8"
            >
              "Websites are not static digital flyers. They are{' '}
              <span className="italic font-light text-accent">living systems</span>{' '}
              that carry a brand's weight and breath."
            </motion.h2>

            <motion.div
              variants={itemVariants}
              className="space-y-5 text-[0.9375rem] text-fg-muted leading-[1.85] max-w-[50ch] mb-10"
            >
              <p>
                Hi, I am <strong className="text-fg font-normal">WaveX</strong>. I operate as an
                independent freelance design and technical developer, bridging the gap between artistic
                direction and clean interactive systems.
              </p>
              <p>
                Collaborating closely with studios and founders, my goal is to craft digital products
                that stand apart through deliberate whitespace, balanced typography, and smooth cinematic
                animations. No generic templates. Just fast, custom-tailored code that represents
                premium standards.
              </p>
            </motion.div>

            {/* Stats row */}
            <motion.div
              variants={itemVariants}
              className="grid grid-cols-3 gap-6 pt-8 border-t border-line"
            >
              {stats.map((stat) => (
                <div key={stat.label} className="flex flex-col gap-1">
                  <span className="font-serif text-2xl md:text-3xl text-accent font-light tracking-tight">
                    {stat.num}
                  </span>
                  <span className="text-[10px] uppercase tracking-[0.16em] text-fg-muted/70 leading-[1.6]">
                    {stat.label}
                  </span>
                </div>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
