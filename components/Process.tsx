'use client';

import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import SectionReveal from './SectionReveal';

const steps = [
  {
    num: '01',
    phase: 'Discover',
    title: 'Audit & Alignment',
    desc: 'Deep discovery sessions to map visual goals, brand positioning, and exact content schemas before writing a single line of code.'
  },
  {
    num: '02',
    phase: 'Design',
    title: 'Art-Direction & Prototyping',
    desc: 'Creating custom typographic scales, design tokens, and fluid layout motion prototypes that define the unique cinematic mood.'
  },
  {
    num: '03',
    phase: 'Build',
    title: 'Precision Engineering',
    desc: 'Translating art direction into semantic, modular Next.js files and responsive styling powered by Tailwind CSS.'
  },
  {
    num: '04',
    phase: 'Launch',
    title: 'Optimization & Deploy',
    desc: 'Rigorous optimization for speed, 100% Core Web Vitals targets, SEO validation, and production deployment on Vercel.'
  },
  {
    num: '05',
    phase: 'Evolve',
    title: 'Maintenance & Insights',
    desc: 'Continuous analytical tracking, layout adjustments, and feature scaling to ensure the platform grows with your studio.'
  }
];

export default function Process() {
  const containerRef = useRef<HTMLDivElement>(null);
  
  // Track scroll position within this component
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start center", "end center"]
  });

  return (
    <section 
      id="process" 
      ref={containerRef}
      className="w-full py-28 md:py-48 px-6 md:px-12 bg-[#131313] relative overflow-hidden"
    >
      <div className="max-w-7xl mx-auto">
        {/* Title */}
        <SectionReveal direction="up" className="mb-24">
          <p className="eyebrow mb-3">The Connection</p>
          <h2 className="section-headline text-[#ededed]">How We Move.</h2>
          <p className="mt-6 text-sm md:text-base text-fg-muted max-w-[55ch] leading-relaxed">
            Building premium digital platforms requires an unbroken sequence from intent to execution. Here is how I collaborate with brands.
          </p>
        </SectionReveal>

        {/* Timeline Layout */}
        <div className="relative max-w-4xl mx-auto mt-12 pl-8 md:pl-16">
          {/* Animated Connecting Line SVG */}
          <div className="absolute left-[3px] md:left-[15px] top-4 bottom-4 w-[2px]">
            {/* Background static line */}
            <div className="w-[1px] h-full bg-line" />
            
            {/* Foreground scroll-drawing line */}
            <motion.div 
              style={{ scaleY: scrollYProgress, transformOrigin: 'top' }}
              className="absolute inset-0 w-[1.5px] bg-accent"
            />
          </div>

          {/* Timeline Nodes */}
          <div className="space-y-16 md:space-y-24">
            {steps.map((step) => (
              <div 
                key={step.num}
                className="relative flex flex-col md:grid md:grid-cols-[150px_1fr] md:gap-8 items-start group"
              >
                {/* Node Bullet point */}
                <div className="absolute -left-[30px] md:-left-[54px] top-1.5 w-[7px] h-[7px] md:w-[9px] md:h-[9px] rounded-full bg-bg border border-line group-hover:border-accent group-hover:bg-accent transition-colors duration-500" />
                
                {/* Step Metadata Left */}
                <div className="mb-2 md:mb-0">
                  <span className="font-serif text-xs text-accent font-medium uppercase tracking-widest block mb-1">
                    ({step.num}) {step.phase}
                  </span>
                </div>

                {/* Step Detail Right */}
                <SectionReveal direction="up" delay={0.05} duration={0.8}>
                  <div>
                    <h3 className="font-serif text-xl md:text-2xl text-fg mb-3 group-hover:text-[#fff] transition-colors">
                      {step.title}
                    </h3>
                    <p className="text-sm md:text-base text-fg-muted leading-relaxed max-w-[50ch]">
                      {step.desc}
                    </p>
                  </div>
                </SectionReveal>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
