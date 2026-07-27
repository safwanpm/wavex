'use client';

import React, { useState, useEffect, useRef } from 'react';
import Image from 'next/image';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import SectionReveal from './SectionReveal';

const projects = [
  {
    num: '01',
    title: 'Vespera Collective',
    desc: 'Editorial brand portal designed for a high-end architectural collective.',
    link: '#',
    bg: 'linear-gradient(225deg, #1f1d1a 0%, #101010 100%)',
    label: 'Lower Hall',
    artwork: (
      <div className="absolute inset-0 flex items-center justify-center select-none pointer-events-none">
        <div className="w-[60%] h-[1px] bg-accent/20 absolute rotate-12" />
        <div className="w-[60%] h-[1px] bg-accent/20 absolute -rotate-12" />
        <div className="border border-accent/15 w-48 h-64 flex items-center justify-center">
          <span className="font-serif text-[10vw] font-light text-accent/15">V</span>
        </div>
      </div>
    )
  },
  {
    num: '02',
    title: 'Kinesis Athletics',
    desc: 'E-commerce interface engineered for raw speed and dynamic performance activewear.',
    link: '#',
    bg: 'linear-gradient(225deg, #181c1c 0%, #0d0f0f 100%)',
    label: 'Kinetic Studio',
    artwork: (
      <div className="absolute inset-0 flex items-center justify-center select-none pointer-events-none">
        <div className="flex space-x-2">
          {[1, 2, 3, 4, 5].map((i) => (
            <div 
              key={i} 
              className="w-1 bg-accent/10 border-b border-accent/20" 
              style={{ height: `${i * 20 + 40}px`, transform: `skewY(${i * 5}deg)` }}
            />
          ))}
        </div>
        <span className="font-serif text-[10vw] font-light text-accent/15 absolute">K</span>
      </div>
    )
  },
  {
    num: '03',
    title: 'Aether Digital',
    desc: 'Bespoke design system and site construction for a Parisian creative agency.',
    link: '#',
    bg: 'linear-gradient(225deg, #1b171f 0%, #0f0d12 100%)',
    label: 'Bark Space',
    artwork: (
      <div className="absolute inset-0 flex items-center justify-center select-none pointer-events-none">
        <div className="w-64 h-64 rounded-full border border-accent/5 absolute animate-pulse" />
        <div className="w-48 h-48 rounded-full border border-accent/10 absolute" />
        <span className="font-serif text-[10vw] font-light text-accent/15">Æ</span>
      </div>
    )
  },
  {
    num: '04',
    title: 'Silica Studios',
    desc: 'Minimal headless CMS portfolio optimized for high-resolution photographer assets.',
    link: '#',
    bg: 'linear-gradient(225deg, #1f1f1f 0%, #111111 100%)',
    label: 'The Vagabond',
    artwork: (
      <div className="absolute inset-0 flex items-center justify-center select-none pointer-events-none">
        <div className="grid grid-cols-3 gap-6 w-56 h-56 border border-accent/5 p-4">
          {[...Array(9)].map((_, i) => (
            <div key={i} className="border border-accent/10 rounded-sm" />
          ))}
        </div>
        <span className="font-serif text-[10vw] font-light text-accent/15 absolute">S</span>
      </div>
    )
  }
];

export default function Work() {
  const triggerRef = useRef<HTMLDivElement>(null);
  const pinRef = useRef<HTMLDivElement>(null);
  const gridWrapperRef = useRef<HTMLDivElement>(null);
  const centerCardRef = useRef<HTMLDivElement>(null);

  // Surrounding grid panel refs
  const cardTLRef = useRef<HTMLDivElement>(null);
  const cardBLRef = useRef<HTMLDivElement>(null);
  const cardTRRef = useRef<HTMLDivElement>(null);
  const cardMRRef = useRef<HTMLDivElement>(null);
  const cardBRRef = useRef<HTMLDivElement>(null);
  const cardBCLRef = useRef<HTMLDivElement>(null);

  const [activeIndex, setActiveIndex] = useState(0);
  const [bypassAnimation, setBypassAnimation] = useState(false);

  useEffect(() => {
    // Detect mobile or prefers-reduced-motion to bypass pinning sequences
    const isMobile = window.innerWidth < 1024;
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    
    if (isMobile || prefersReducedMotion) {
      setBypassAnimation(true);
      return;
    }

    gsap.registerPlugin(ScrollTrigger);

    const trigger = triggerRef.current;
    const pin = pinRef.current;

    // Reset initial styles before ScrollTrigger binds
    gsap.set(centerCardRef.current, { width: '38vw', height: '24vw', borderRadius: '4px' });
    gsap.set([cardTLRef.current, cardBLRef.current, cardBCLRef.current], { x: 0, opacity: 0.75 });
    gsap.set([cardTRRef.current, cardMRRef.current, cardBRRef.current], { x: 0, opacity: 0.75 });

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: trigger,
        start: 'top top',
        end: 'bottom bottom',
        scrub: 1.1,
        pin: pin,
        pinSpacing: true,
      }
    });

    // Animate the grid expansion: Center expands, surrounding elements fly outward
    tl.to(centerCardRef.current, {
      width: '100vw',
      height: '100vh',
      borderRadius: '0px',
      ease: 'power1.inOut',
      duration: 2.5,
    }, 0)
    // Left side grid elements translate further left and fade out
    .to(cardTLRef.current, { x: '-38vw', y: '-10vh', opacity: 0, ease: 'power1.inOut', duration: 2.0 }, 0)
    .to(cardBLRef.current, { x: '-38vw', y: '10vh', opacity: 0, ease: 'power1.inOut', duration: 2.0 }, 0)
    .to(cardBCLRef.current, { x: '-20vw', y: '15vh', opacity: 0, ease: 'power1.inOut', duration: 2.0 }, 0)
    // Right side grid elements translate further right and fade out
    .to(cardTRRef.current, { x: '38vw', y: '-15vh', opacity: 0, ease: 'power1.inOut', duration: 2.0 }, 0)
    .to(cardMRRef.current, { x: '38vw', opacity: 0, ease: 'power1.inOut', duration: 2.0 }, 0)
    .to(cardBRRef.current, { x: '38vw', y: '10vh', opacity: 0, ease: 'power1.inOut', duration: 2.0 }, 0);

    return () => {
      ScrollTrigger.getAll().forEach(t => {
        if (t.trigger === trigger) t.kill();
      });
    };
  }, []);

  const nextSlide = (e: React.MouseEvent) => {
    e.stopPropagation();
    setActiveIndex((prev) => (prev + 1) % projects.length);
  };

  const prevSlide = (e: React.MouseEvent) => {
    e.stopPropagation();
    setActiveIndex((prev) => (prev - 1 + projects.length) % projects.length);
  };

  // Fallback layout for mobile and tablet screens
  if (bypassAnimation) {
    return (
      <section id="work" className="w-full py-36 px-6 md:px-16 bg-[#131313]">
        <div className="max-w-7xl mx-auto">
          <SectionReveal direction="up" className="mb-16">
            <p className="eyebrow mb-3">Selected Work</p>
            <h2 className="section-headline text-[#ededed]">Digital Artifacts.</h2>
          </SectionReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {projects.map((project) => (
              <div key={project.num} className="border border-line rounded-[2px] p-4 bg-[#0f0f0f] flex flex-col justify-between min-h-[340px]">
                <div className="relative w-full flex-1 min-h-[220px] rounded-[1px] overflow-hidden" style={{ background: project.bg }}>
                  {project.artwork}
                </div>
                <div className="mt-5">
                  <span className="section-label block mb-1">({project.num}) {project.label}</span>
                  <h3 className="font-serif text-xl text-fg mt-1 tracking-tight">{project.title}</h3>
                  <p className="text-[0.875rem] text-fg-muted mt-2 leading-[1.75]">{project.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  }

  return (
    <section 
      ref={triggerRef} 
      className="relative w-full h-[300vh] bg-[#131313] z-10"
      id="work"
    >
      {/* Sticky Grid Viewport */}
      <div 
        ref={pinRef} 
        className="sticky top-0 left-0 w-full h-screen overflow-hidden bg-[#131313] flex items-center justify-center"
      >
        <div 
          ref={gridWrapperRef}
          className="relative w-full h-full flex items-center justify-center"
        >
          {/* ==========================================
              SURROUNDING ABSOLUTE PANELS
              ========================================== */}

          {/* Card 1 (Top Left) */}
          <div
            ref={cardTLRef}
            style={{ background: projects[(activeIndex + 1) % projects.length].bg }}
            className="absolute left-[4vw] top-[10vh] w-[18vw] h-[26vw] border border-line rounded-[2px] overflow-hidden opacity-75 shadow-lg select-none pointer-events-none"
          >
            {projects[(activeIndex + 1) % projects.length].artwork}
            <div className="absolute bottom-3 left-3 text-[9px] text-fg-muted font-serif tracking-[0.12em]">
              ({projects[(activeIndex + 1) % projects.length].num}) {projects[(activeIndex + 1) % projects.length].label}
            </div>
          </div>

          {/* Card 2 (Bottom Left) */}
          <div 
            ref={cardBLRef}
            style={{ background: projects[(activeIndex + 2) % projects.length].bg }}
            className="absolute left-[4vw] bottom-[8vh] w-[18vw] h-[12vw] border border-line rounded-[2px] overflow-hidden opacity-75 shadow-lg select-none pointer-events-none"
          >
            {projects[(activeIndex + 2) % projects.length].artwork}
            <div className="absolute bottom-3 left-3 text-[9px] text-fg-muted font-serif">
              ({projects[(activeIndex + 2) % projects.length].num}) {projects[(activeIndex + 2) % projects.length].label}
            </div>
          </div>

          {/* Card 3 (Top Right) */}
          <div 
            ref={cardTRRef}
            style={{ background: projects[(activeIndex + 3) % projects.length].bg }}
            className="absolute right-[20vw] top-[6vh] w-[15vw] h-[10vw] border border-line rounded-[2px] overflow-hidden opacity-75 shadow-lg select-none pointer-events-none"
          >
            {projects[(activeIndex + 3) % projects.length].artwork}
            <div className="absolute bottom-3 left-3 text-[9px] text-fg-muted font-serif">
              ({projects[(activeIndex + 3) % projects.length].num}) {projects[(activeIndex + 3) % projects.length].label}
            </div>
          </div>

          {/* Card 4 (Middle Right) */}
          <div 
            ref={cardMRRef}
            style={{ background: projects[(activeIndex + 1) % projects.length].bg }}
            className="absolute right-[4vw] top-[18vh] w-[15vw] h-[22vw] border border-line rounded-[2px] overflow-hidden opacity-75 shadow-lg select-none pointer-events-none"
          >
            {projects[(activeIndex + 1) % projects.length].artwork}
            <div className="absolute bottom-3 left-3 text-[9px] text-fg-muted font-serif">
              ({projects[(activeIndex + 1) % projects.length].num}) {projects[(activeIndex + 1) % projects.length].label}
            </div>
          </div>

          {/* Card 5 (Bottom Right) */}
          <div 
            ref={cardBRRef}
            style={{ background: projects[(activeIndex + 2) % projects.length].bg }}
            className="absolute right-[4vw] bottom-[8vh] w-[15vw] h-[22vw] border border-line rounded-[2px] overflow-hidden opacity-75 shadow-lg select-none pointer-events-none"
          >
            {projects[(activeIndex + 2) % projects.length].artwork}
            <div className="absolute bottom-3 left-3 text-[9px] text-fg-muted font-serif">
              ({projects[(activeIndex + 2) % projects.length].num}) {projects[(activeIndex + 2) % projects.length].label}
            </div>
          </div>

          {/* Card 6 (Bottom Center-Left) */}
          <div 
            ref={cardBCLRef}
            style={{ background: projects[(activeIndex + 3) % projects.length].bg }}
            className="absolute left-[24vw] bottom-[4vh] w-[18vw] h-[12vw] border border-line rounded-[2px] overflow-hidden opacity-75 shadow-lg select-none pointer-events-none"
          >
            {projects[(activeIndex + 3) % projects.length].artwork}
            <div className="absolute bottom-3 left-3 text-[9px] text-fg-muted font-serif">
              ({projects[(activeIndex + 3) % projects.length].num}) {projects[(activeIndex + 3) % projects.length].label}
            </div>
          </div>

          {/* ==========================================
              CENTRAL ACTIVE DISPLAY CARD
              ========================================== */}
          <div 
            ref={centerCardRef}
            style={{ 
              background: projects[activeIndex].bg,
            }}
            className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[38vw] h-[24vw] border border-line rounded-[4px] shadow-2xl flex items-center justify-center overflow-hidden z-20"
          >
            {/* Active Art Crossfade */}
            <div className="absolute inset-0 w-full h-full pointer-events-none">
              {projects[activeIndex].artwork}
            </div>

            {/* Slider navigation arrows (Screen center bottom) */}
            <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex space-x-6 z-30 pointer-events-auto">
              <button 
                onClick={prevSlide}
                className="w-12 h-12 rounded-full bg-black/60 border border-line flex items-center justify-center text-fg hover:bg-accent hover:text-bg transition-colors duration-300 shadow-md cursor-pointer"
                aria-label="Previous project"
              >
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                </svg>
              </button>
              <button 
                onClick={nextSlide}
                className="w-12 h-12 rounded-full bg-black/60 border border-line flex items-center justify-center text-fg hover:bg-accent hover:text-bg transition-colors duration-300 shadow-md cursor-pointer"
                aria-label="Next project"
              >
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </button>
            </div>

            {/* Active Project Label details (Bottom left corner of card) */}
            <div className="absolute bottom-6 left-6 text-left pointer-events-none z-30">
              <h3 className="font-serif text-lg md:text-xl text-[#ededed] font-normal leading-tight tracking-tight select-none">
                {projects[activeIndex].label}
              </h3>
            </div>

            {/* Slide Index indicator (Bottom right corner of card) */}
            <div className="absolute bottom-6 right-6 text-right pointer-events-none z-30 font-sans text-xs text-fg-muted font-semibold tracking-wider select-none">
              {activeIndex + 1} / {projects.length}
            </div>

            {/* Main overlay title — always visible at 60% opacity, full on hover */}
            <div className="absolute inset-x-6 top-6 flex justify-between items-start pointer-events-none z-30 transition-opacity duration-500">
              <div className="max-w-[35ch]">
                <span className="text-[10px] uppercase tracking-[0.18em] text-accent/60 group-hover:text-accent font-semibold block mb-1.5 transition-colors duration-400">
                  ({projects[activeIndex].num}) {projects[activeIndex].title}
                </span>
                <p className="text-[11px] text-fg-muted/50 group-hover:text-fg-muted leading-relaxed font-sans transition-colors duration-400">{projects[activeIndex].desc}</p>
              </div>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}
