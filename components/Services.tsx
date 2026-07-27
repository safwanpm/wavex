'use client';

import React, { useState, useRef } from 'react';
import { motion, AnimatePresence, useMotionValue, useSpring } from 'framer-motion';

const services = [
  {
    num: '01',
    title: 'Web Design',
    desc: 'Art-directed digital layouts, bespoke typography hierarchy, and structural grids designed to carry your brand story.',
    tag: 'UI/UX & Art Direction',
    gradient: 'linear-gradient(135deg, rgba(201, 194, 179, 0.15) 0%, rgba(19, 19, 19, 0.85) 100%)',
  },
  {
    num: '02',
    title: 'Web Development',
    desc: 'Production-ready Next.js and Tailwind code built for raw execution speed, modular architecture, and rich interactivity.',
    tag: 'Next.js & Technical Frontend',
    gradient: 'linear-gradient(135deg, rgba(138, 138, 138, 0.15) 0%, rgba(19, 19, 19, 0.85) 100%)',
  },
  {
    num: '03',
    title: 'E-Commerce Engines',
    desc: 'Custom high-performance storefronts configured for frictionless checkouts, fluid animations, and Shopify / Stripe backends.',
    tag: 'Headless Commerce & Stripe',
    gradient: 'linear-gradient(135deg, rgba(201, 194, 179, 0.08) 0%, rgba(15, 15, 15, 0.95) 100%)',
  },
  {
    num: '04',
    title: 'Editorial Portfolios',
    desc: 'Cinematic, typography-heavy index portfolios for creators, architects, and agencies wanting a strong visual stamp.',
    tag: 'Heavy Grids & Micro-motion',
    gradient: 'linear-gradient(135deg, rgba(255, 255, 255, 0.05) 0%, rgba(15, 15, 15, 0.98) 100%)',
  },
  {
    num: '05',
    title: 'Optimization & SEO',
    desc: 'Rigorous auditing and performance pipelines ensuring absolute 100% Core Web Vitals scores and semantic structure.',
    tag: 'Speed Optimization & Indexing',
    gradient: 'linear-gradient(135deg, rgba(201, 194, 179, 0.2) 0%, rgba(19, 19, 19, 0.9) 100%)',
  },
];

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.09, delayChildren: 0.05 } },
};

const rowVariants = {
  hidden: { opacity: 0, y: 28 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.75, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] },
  },
};

export default function Services() {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const springX = useSpring(mouseX, { stiffness: 200, damping: 25, mass: 0.4 });
  const springY = useSpring(mouseY, { stiffness: 200, damping: 25, mass: 0.4 });

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    mouseX.set(e.clientX - rect.left);
    mouseY.set(e.clientY - rect.top);
  };

  return (
    <section
      id="services"
      ref={containerRef}
      onMouseMove={handleMouseMove}
      className="relative w-full py-24 md:py-32 bg-[#131313] overflow-hidden border-t border-line"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-10%' }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="mb-20 md:mb-24"
        >
          <p className="eyebrow mb-4">Capabilities</p>
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 lg:gap-16">
            <h2 className="section-headline text-[#ededed]">What I Build.</h2>
            <p className="text-[0.875rem] text-fg-muted max-w-[44ch] leading-[1.85] lg:text-right lg:pb-1">
              Every project is approached as a living system — built from structure outward, never from decoration inward.
            </p>
          </div>
        </motion.div>

        {/* Service Rows */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-8%' }}
          className="relative border-t border-line"
        >
          {services.map((service, index) => (
            <motion.div
              key={service.num}
              variants={rowVariants}
              onMouseEnter={() => setHoveredIndex(index)}
              onMouseLeave={() => setHoveredIndex(null)}
              className="group relative grid grid-cols-1 md:grid-cols-[100px_1fr_1.8fr] items-center
                         py-10 md:py-14 border-b border-line cursor-pointer transition-colors duration-500"
              style={{
                backgroundColor:
                  hoveredIndex === index ? 'rgba(201,194,179,0.025)' : 'transparent',
              }}
            >
              {/* Animated left accent bar */}
              <motion.div
                className="absolute left-0 top-0 bottom-0 w-[1.5px] bg-accent origin-top"
                animate={{ scaleY: hoveredIndex === index ? 1 : 0 }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              />

              {/* Number */}
              <div className="section-label mb-4 md:mb-0 pl-0 group-hover:text-accent/80 transition-colors duration-300">
                ({service.num})
              </div>

              {/* Title & Tag */}
              <div className="mb-4 md:mb-0 pr-8">
                <h3
                  className="font-serif text-[1.5rem] md:text-[1.75rem] text-fg mb-2.5
                             tracking-tight leading-tight group-hover:translate-x-1.5
                             transition-transform duration-500"
                >
                  {service.title}
                </h3>
                <p className="text-[10px] uppercase tracking-[0.18em] text-fg-muted/60">
                  {service.tag}
                </p>
              </div>

              {/* Description + Arrow */}
              <div className="flex items-center justify-between gap-6">
                <p
                  className="text-[0.9375rem] text-fg-muted leading-[1.85] max-w-[52ch]
                             group-hover:text-fg/75 transition-colors duration-500"
                >
                  {service.desc}
                </p>
                <motion.span
                  animate={{
                    x: hoveredIndex === index ? 0 : -8,
                    opacity: hoveredIndex === index ? 1 : 0,
                  }}
                  transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                  className="hidden md:block text-accent shrink-0 text-lg"
                >
                  →
                </motion.span>
              </div>
            </motion.div>
          ))}

          {/* Floating Hover Thumbnail (Desktop only) */}
          <AnimatePresence>
            {hoveredIndex !== null && (
              <motion.div
                initial={{ opacity: 0, scale: 0.85, y: 8 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.85, y: 8 }}
                transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                style={{
                  left: springX,
                  top: springY,
                  x: '-50%',
                  y: '-50%',
                  backgroundImage: services[hoveredIndex].gradient,
                }}
                className="hidden md:flex absolute w-72 h-48 rounded-[2px] border border-white/[0.07]
                           pointer-events-none z-20 overflow-hidden items-center justify-center
                           backdrop-blur-md shadow-[0_20px_60px_rgba(0,0,0,0.5)]"
              >
                <span className="font-serif text-7xl font-light text-accent/20 tracking-tighter select-none">
                  {services[hoveredIndex].num}
                </span>
                <div className="absolute inset-3 border border-white/[0.05] rounded-[1px]" />
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
