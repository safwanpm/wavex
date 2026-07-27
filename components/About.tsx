'use client';

import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import SectionReveal from './SectionReveal';

export default function About() {
  const imageContainerRef = useRef<HTMLDivElement>(null);
  
  // Track scroll on the image container for dynamic parallax translation
  const { scrollYProgress } = useScroll({
    target: imageContainerRef,
    offset: ["start end", "end start"]
  });

  const imageY = useTransform(scrollYProgress, [0, 1], [-40, 40]);

  return (
    <section 
      id="about" 
      className="w-full py-28 md:py-48 px-6 md:px-12 bg-[#131313] border-t border-line"
    >
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
        
        {/* Visual Frame Left */}
        <div 
          ref={imageContainerRef}
          className="relative w-full h-[400px] md:h-[500px] overflow-hidden rounded-[2px] border border-line flex items-center justify-center bg-gradient-to-tr from-[#1a1a1a] to-[#252525] group"
        >
          {/* Abstract background art inside the box, sliding with parallax */}
          <motion.div 
            style={{ y: imageY }}
            className="absolute inset-0 w-full h-[120%] -top-[10%] flex flex-col items-center justify-center select-none pointer-events-none"
          >
            {/* Elegant overlapping border outlines representing design frameworks */}
            <div className="w-[50%] h-[60%] border border-accent/10 absolute rotate-[6deg] group-hover:rotate-[8deg] transition-transform duration-1000" />
            <div className="w-[52%] h-[62%] border border-accent/5 absolute -rotate-[3deg] group-hover:-rotate-[5deg] transition-transform duration-1000" />
            
            {/* Ambient center radial light */}
            <div className="w-48 h-48 rounded-full bg-accent/5 blur-3xl" />
            
            {/* Serif initials */}
            <span className="font-serif text-[12vw] md:text-[8vw] font-light text-accent/15 tracking-tighter select-none">
              W<span className="italic text-accent/5">X</span>
            </span>
          </motion.div>

          {/* Hairline grid details in corners */}
          <div className="absolute top-4 left-4 w-4 h-4 border-t border-l border-line" />
          <div className="absolute top-4 right-4 w-4 h-4 border-t border-r border-line" />
          <div className="absolute bottom-4 left-4 w-4 h-4 border-b border-l border-line" />
          <div className="absolute bottom-4 right-4 w-4 h-4 border-b border-r border-line" />
        </div>

        {/* Text Details Right */}
        <div className="flex flex-col items-start justify-center">
          <SectionReveal direction="up" delay={0.1}>
            <p className="eyebrow mb-6">Formed By</p>
          </SectionReveal>

          <SectionReveal direction="up" delay={0.2} duration={0.8}>
            <h2 className="font-serif text-3xl md:text-4xl text-[#ededed] font-normal leading-snug tracking-tight mb-8">
              "Websites are not static digital flyers. They are <span className="italic font-light text-accent">living systems</span> that carry a brand's weight and breath."
            </h2>
          </SectionReveal>

          <SectionReveal direction="up" delay={0.3} duration={0.8}>
            <div className="space-y-6 text-base text-fg-muted font-sans leading-relaxed max-w-[55ch]">
              <p>
                Hi, I am <strong className="text-fg font-normal">WaveX</strong>. I operate as an independent freelance design and technical developer, bridging the gap between artistic direction and clean interactive systems.
              </p>
              <p>
                Collaborating closely with studios and founders, my goal is to craft digital products that stand apart through deliberate whitespace, balanced typography, and smooth cinematic animations. No generic templates, no unnecessary fluff. Just fast, custom-tailored code that represents premium standards.
              </p>
            </div>
          </SectionReveal>
        </div>

      </div>
    </section>
  );
}
