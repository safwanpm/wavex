'use client';

import React, { useState, useRef } from 'react';
import { motion, AnimatePresence, useMotionValue, useSpring } from 'framer-motion';
import SectionReveal from './SectionReveal';

const services = [
  {
    num: '01',
    title: 'Web Design',
    desc: 'Art-directed digital layouts, bespoke typography hierarchy, and structural grids designed to carry your brand story.',
    tag: 'UI/UX & Art Direction',
    gradient: 'linear-gradient(135deg, rgba(201, 194, 179, 0.15) 0%, rgba(26, 26, 26, 0.8) 100%)',
  },
  {
    num: '02',
    title: 'Web Development',
    desc: 'Production-ready Next.js and Tailwind code built for raw execution speed, modular architecture, and rich interactivity.',
    tag: 'Next.js & Technical Frontend',
    gradient: 'linear-gradient(135deg, rgba(138, 138, 138, 0.15) 0%, rgba(26, 26, 26, 0.8) 100%)',
  },
  {
    num: '03',
    title: 'E-Commerce Engines',
    desc: 'Custom high-performance storefronts configured for frictionless checkouts, fluid animations, and Shopify / Stripe backends.',
    tag: 'Headless Commerce & Stripe',
    gradient: 'linear-gradient(135deg, rgba(201, 194, 179, 0.08) 0%, rgba(20, 20, 20, 0.95) 100%)',
  },
  {
    num: '04',
    title: 'Editorial Portfolios',
    desc: 'Cinematic, typography-heavy index portfolios for creators, architects, and agencies wanting a strong visual stamp.',
    tag: 'Heavy Grids & Micro-motion',
    gradient: 'linear-gradient(135deg, rgba(255, 255, 255, 0.05) 0%, rgba(19, 19, 19, 0.98) 100%)',
  },
  {
    num: '05',
    title: 'Optimization & SEO',
    desc: 'Rigorous auditing and performance pipelines ensuring absolute 100% Core Web Vitals scores and semantic structure.',
    tag: 'Speed Optimization & Indexing',
    gradient: 'linear-gradient(135deg, rgba(201, 194, 179, 0.2) 0%, rgba(26, 26, 26, 0.9) 100%)',
  }
];

export default function Services() {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  // Smooth springs for the floating thumbnail
  const springX = useSpring(mouseX, { stiffness: 200, damping: 25, mass: 0.4 });
  const springY = useSpring(mouseY, { stiffness: 200, damping: 25, mass: 0.4 });

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    
    // Position relative to the parent container
    mouseX.set(e.clientX - rect.left);
    mouseY.set(e.clientY - rect.top);
  };

  return (
    <section 
      id="services" 
      ref={containerRef}
      onMouseMove={handleMouseMove}
      className="relative w-full py-28 md:py-48 px-6 md:px-12 bg-[#131313] overflow-hidden"
    >
      <div className="max-w-7xl mx-auto">
        <SectionReveal direction="up" className="mb-20">
          <p className="eyebrow mb-3">Capabilities</p>
          <h2 className="section-headline text-[#ededed]">What I Build.</h2>
        </SectionReveal>

        {/* Stacked Rows Container */}
        <div className="relative border-t border-line">
          {services.map((service, index) => (
            <div
              key={service.num}
              onMouseEnter={() => setHoveredIndex(index)}
              onMouseLeave={() => setHoveredIndex(null)}
              className="group relative grid grid-cols-1 md:grid-cols-[100px_1fr_2fr] items-start py-10 md:py-16 border-b border-line hover:border-accent/40 transition-colors duration-500 cursor-pointer"
            >
              {/* Service Number */}
              <div className="font-serif text-sm text-fg-muted mb-4 md:mb-0 group-hover:text-accent transition-colors">
                ({service.num})
              </div>

              {/* Service Name & Tag */}
              <div className="mb-4 md:mb-0 pr-8">
                <h3 className="font-serif text-2xl md:text-3xl text-fg mb-2 group-hover:translate-x-2 transition-transform duration-500">
                  {service.title}
                </h3>
                <p className="text-[10px] uppercase tracking-widest text-fg-muted">
                  {service.tag}
                </p>
              </div>

              {/* Service Description */}
              <div className="text-sm md:text-base text-fg-muted leading-relaxed max-w-[55ch] group-hover:text-fg transition-colors duration-500">
                {service.desc}
              </div>
            </div>
          ))}

          {/* Floating Hover Graphic (Desktop Only) */}
          <AnimatePresence>
            {hoveredIndex !== null && (
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                style={{
                  left: springX,
                  top: springY,
                  x: '-50%',
                  y: '-50%',
                  backgroundImage: services[hoveredIndex].gradient,
                }}
                className="hidden md:flex absolute w-60 h-40 rounded border border-line pointer-events-none z-20 overflow-hidden items-center justify-center backdrop-blur-sm shadow-2xl"
              >
                <span className="font-serif text-6xl font-light text-accent/35 tracking-tighter">
                  {services[hoveredIndex].num}
                </span>
                {/* Subtle border line inside */}
                <div className="absolute inset-2 border border-line/50 rounded" />
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
