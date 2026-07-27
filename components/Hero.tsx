'use client';

import React, { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

export default function Hero() {
  const triggerRef = useRef<HTMLDivElement>(null);
  const pinRef = useRef<HTMLDivElement>(null);
  
  // Refs for animation targets
  const bgGradientRef = useRef<HTMLDivElement>(null);
  const bgSolidBlackRef = useRef<HTMLDivElement>(null);
  const text1Ref = useRef<HTMLDivElement>(null);
  const text2Ref = useRef<HTMLDivElement>(null);
  const text3Ref = useRef<HTMLDivElement>(null);
  const rockRef = useRef<HTMLDivElement>(null);
  const heroUiRef = useRef<HTMLDivElement>(null);
  
  const leftCardRef = useRef<HTMLDivElement>(null);
  const rightCardRef = useRef<HTMLDivElement>(null);
  const heroTitleRef = useRef<HTMLDivElement>(null);
  
  const exploreTitleRef = useRef<HTMLDivElement>(null);
  const sendRequestRef = useRef<HTMLButtonElement>(null);

  const [bypassAnimation, setBypassAnimation] = useState(false);

  useEffect(() => {
    // Detect mobile or prefers-reduced-motion to bypass pinning sequences
    const isMobile = window.innerWidth < 768;
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    
    if (isMobile || prefersReducedMotion) {
      setBypassAnimation(true);
      return;
    }

    gsap.registerPlugin(ScrollTrigger);

    // Initial state setup before GSAP binds
    gsap.set(text1Ref.current, { opacity: 0, y: 30 });
    gsap.set(text2Ref.current, { opacity: 0, y: 30 });
    gsap.set(text3Ref.current, { opacity: 0, y: 30 });
    gsap.set(rockRef.current, { scale: 0.15, opacity: 0.05, rotate: -45, y: 0 });
    gsap.set(heroUiRef.current, { opacity: 0 });
    gsap.set(bgGradientRef.current, { opacity: 0 });
    gsap.set(bgSolidBlackRef.current, { opacity: 0 });
    gsap.set(leftCardRef.current, { x: -120, y: 120, opacity: 0, rotate: -25 });
    gsap.set(rightCardRef.current, { x: 120, y: 120, opacity: 0, rotate: 25 });
    gsap.set(heroTitleRef.current, { y: 50, opacity: 0 });
    gsap.set(exploreTitleRef.current, { y: 100, opacity: 0 });
    gsap.set(sendRequestRef.current, { opacity: 0, x: 20 });

    const trigger = triggerRef.current;
    const pin = pinRef.current;

    // Timeline synced with scroll progress (extended to 600vh scroll height)
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: trigger,
        start: 'top top',
        end: 'bottom bottom',
        scrub: 1.2,
        pin: pin,
        pinSpacing: false,
      }
    });

    // Storytelling Text Phase 1 (0 to 1.5)
    tl.to(text1Ref.current, { opacity: 1, y: 0, duration: 0.8 })
      .to(text1Ref.current, { opacity: 0, y: -30, duration: 0.6 }, '+=0.6');

    // Storytelling Text Phase 2 (1.5 to 3.0) + Rock starts fading in
    tl.to(text2Ref.current, { opacity: 1, y: 0, duration: 0.8 })
      .to(rockRef.current, { opacity: 0.4, scale: 0.4, rotate: -15, duration: 1.2 }, '<')
      .to(text2Ref.current, { opacity: 0, y: -30, duration: 0.6 }, '+=0.6');

    // Storytelling Text Phase 3 (3.0 to 4.5) + Rock expands
    tl.to(text3Ref.current, { opacity: 1, y: 0, duration: 0.8 })
      .to(rockRef.current, { opacity: 0.8, scale: 0.7, rotate: 10, duration: 1.2 }, '<')
      .to(text3Ref.current, { opacity: 0, y: -30, duration: 0.6 }, '+=0.6');

    // Transition to main Hero (4.5 to 6.5)
    tl.to(bgGradientRef.current, { opacity: 1, duration: 1 }, 'reveal')
      .to(rockRef.current, { opacity: 1, scale: 1, rotate: 0, duration: 1.5, ease: 'power2.out' }, 'reveal')
      .to(heroUiRef.current, { opacity: 1, duration: 1 }, 'reveal')
      .to(heroTitleRef.current, { opacity: 1, y: 0, duration: 1.2, ease: 'power2.out' }, 'reveal+=0.3')
      .to(leftCardRef.current, { opacity: 1, x: 0, y: 0, rotate: -10, duration: 1.5, ease: 'power3.out' }, 'reveal+=0.3')
      .to(rightCardRef.current, { opacity: 1, x: 0, y: 0, rotate: 8, duration: 1.5, ease: 'power3.out' }, 'reveal+=0.3');

    // 5. Morph scroll transition into "Explore Places" layout (6.5 to 8.5)
    tl.to(bgSolidBlackRef.current, { opacity: 1, duration: 1.2 }, 'morph')
      .to(rockRef.current, { opacity: 0, scale: 0.25, y: -100, rotate: -15, duration: 1.5, ease: 'power2.inOut' }, 'morph')
      .to(heroTitleRef.current, { opacity: 0, y: -100, duration: 1.2, ease: 'power2.inOut' }, 'morph')
      // Left and right side panels fling up, scale, rotate, and zoom off-screen
      .to(leftCardRef.current, { x: -380, y: -380, scale: 1.35, rotate: -35, opacity: 0, duration: 1.8, ease: 'power3.inOut' }, 'morph')
      .to(rightCardRef.current, { x: 380, y: -380, scale: 1.35, rotate: 28, opacity: 0, duration: 1.8, ease: 'power3.inOut' }, 'morph')
      // Rise of massive "Explore Places" typography
      .to(exploreTitleRef.current, { opacity: 1, y: 0, duration: 1.5, ease: 'power3.out' }, 'morph+=0.4')
      // Fade in "SEND REQUEST" top pill button
      .to(sendRequestRef.current, { opacity: 1, x: 0, duration: 1.0 }, 'morph+=0.2');

    return () => {
      ScrollTrigger.getAll().forEach(t => t.kill());
    };
  }, []);

  const handleScrollToMenu = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    const element = document.querySelector('#work');
    if (element) {
      const topOffset = element.getBoundingClientRect().top + window.scrollY - 80;
      window.scrollTo({ top: topOffset, behavior: 'smooth' });
    }
  };

  // Fallback layout for mobile and reduced motion users
  if (bypassAnimation) {
    return (
      <section className="relative w-full h-screen bg-[#131313] flex flex-col justify-between overflow-hidden px-6 py-8">
        {/* Ambient Gradient Background */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,_#2f251c_0%,_#131313_100%)] opacity-80" />
        
        {/* Floating Lines background decoration */}
        <svg className="absolute inset-0 w-full h-full opacity-20 pointer-events-none z-0" viewBox="0 0 100 100" preserveAspectRatio="none">
          <ellipse cx="50" cy="50" rx="45" ry="45" fill="none" stroke="var(--line)" strokeWidth="0.15" />
          <ellipse cx="50" cy="50" rx="35" ry="35" fill="none" stroke="var(--line)" strokeWidth="0.15" />
        </svg>

        {/* Dynamic Static Header */}
        <div className="flex justify-between items-center z-10 w-full">
          <div>
            <span className="font-serif text-xl font-normal text-fg leading-none tracking-tight block">The</span>
            <span className="font-serif text-xl font-normal text-fg leading-none tracking-tight block">Obsidian</span>
            <span className="font-serif text-xl font-normal text-fg leading-none tracking-tight block">Assembly</span>
            <span className="text-[8px] uppercase tracking-widest text-fg-muted font-sans font-light mt-1 block">Imagine Possible</span>
          </div>
          
          <div className="flex space-x-2">
            <span className="px-4 py-1.5 rounded-full border border-line text-[9px] uppercase tracking-widest text-fg-muted bg-[#1a1a1a]/40 backdrop-blur-sm">Places</span>
            <span className="px-4 py-1.5 rounded-full border border-line text-[9px] uppercase tracking-widest text-fg-muted bg-[#1a1a1a]/40 backdrop-blur-sm">Objects</span>
          </div>

          <div className="flex items-center space-x-2">
            <button className="hidden sm:inline-block px-5 py-2.5 bg-[#eae2d5] text-[#131313] text-[10px] uppercase tracking-widest font-sans font-bold rounded-full">
              Send Request
            </button>
            <button onClick={handleScrollToMenu} className="px-5 py-2.5 border border-line text-[10px] uppercase tracking-widest font-sans font-bold rounded-full hover:bg-[#eae2d5] hover:text-[#131313] transition-all">
              Menu
            </button>
          </div>
        </div>

        {/* Central Layout */}
        <div className="relative flex-1 flex flex-col justify-center items-center z-10 w-full">
          {/* Main Title Background */}
          <div className="text-center font-serif leading-none tracking-tighter text-fg flex flex-col items-center">
            <span className="text-[12vw] font-normal leading-[0.9] select-none">Nothing</span>
            <span className="text-[12vw] font-normal leading-[0.9] translate-x-12 select-none">Shown</span>
            <span className="text-[12vw] font-normal leading-[0.9] -translate-x-12 select-none z-10">First</span>
          </div>

          {/* Fallback Static central obsidian stone */}
          <div className="absolute w-[220px] h-[220px] z-0 pointer-events-none opacity-90">
            <Image
              src="/obsidian_rock.png"
              alt="Central obsidian rock"
              fill
              className="object-contain"
            />
          </div>
        </div>

        {/* Info Labels */}
        <div className="flex justify-between items-end z-10 w-full text-[10px] text-fg-muted uppercase tracking-wider">
          <span>A Private Assembly for Makers</span>
          <span className="font-serif italic capitalize text-center">Commitment Precedes Entry /</span>
          <span>Coordinates Withheld</span>
        </div>
      </section>
    );
  }

  return (
    <section 
      ref={triggerRef} 
      className="relative w-full h-[600vh] bg-[#131313] z-10"
      id="hero-story"
    >
      {/* Sticky Fullscreen Storyboard */}
      <div 
        ref={pinRef} 
        className="sticky top-0 left-0 w-full h-screen overflow-hidden bg-[#131313] flex flex-col justify-between"
      >
        {/* 1. Cinematic Ambient Gradient Background (Fades in over scroll) */}
        <div 
          ref={bgGradientRef}
          className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,_#383129_0%,_#131313_100%)] opacity-0 z-0 pointer-events-none transition-opacity duration-1000" 
        />

        {/* Solid black fade layer that covers gradient background on morph transition */}
        <div 
          ref={bgSolidBlackRef}
          className="absolute inset-0 bg-[#0c0c0c] opacity-0 z-[1] pointer-events-none transition-opacity duration-700" 
        />

        {/* Ambient SVG concentric circular rings */}
        <svg className="absolute inset-0 w-full h-full opacity-20 pointer-events-none z-0" viewBox="0 0 100 100" preserveAspectRatio="none">
          <ellipse cx="50" cy="50" rx="45" ry="45" fill="none" stroke="var(--line)" strokeWidth="0.15" />
          <ellipse cx="50" cy="50" rx="35" ry="35" fill="none" stroke="var(--line)" strokeWidth="0.15" />
        </svg>

        {/* 2. Storytelling Texts (Fade in and out step-by-step) */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-20 px-6">
          <div ref={text1Ref} className="absolute text-center max-w-[30ch]">
            <p className="font-serif italic text-2xl md:text-3xl text-accent font-light leading-relaxed">
              "In the quiet space between design and execution..."
            </p>
          </div>

          <div ref={text2Ref} className="absolute text-center max-w-[30ch]">
            <p className="font-serif italic text-2xl md:text-3xl text-accent font-light leading-relaxed">
              "...whitespace, shape, and raw alignment define the architecture."
            </p>
          </div>

          <div ref={text3Ref} className="absolute text-center max-w-[30ch]">
            <p className="font-serif italic text-2xl md:text-3xl text-accent font-light leading-relaxed">
              "WaveX Studio. Systems built to move."
            </p>
          </div>
        </div>

        {/* 3. The Central Obsidian Stone (Glows, scales, and rotates) */}
        <div className="absolute inset-0 flex items-center justify-center z-15 pointer-events-none">
          <div 
            ref={rockRef} 
            className="relative w-[280px] h-[280px] md:w-[480px] md:h-[480px] flex items-center justify-center opacity-5"
          >
            <Image
              src="/obsidian_rock.png"
              alt="Central raw obsidian glass stone"
              fill
              className="object-contain filter drop-shadow-[0_15px_50px_rgba(47,40,30,0.4)]"
            />
          </div>
        </div>

        {/* 4. Complete Aligned Hero UI Overlay (Fades in at final scroll stage) */}
        <div ref={heroUiRef} className="absolute inset-0 w-full h-full flex flex-col justify-between p-6 md:p-12 pointer-events-none z-20 opacity-0 select-none">
          
          {/* Top Bar Layout */}
          <div className="flex justify-between items-start w-full pointer-events-auto">
            {/* Logo */}
            <div className="flex flex-col text-left">
              <span className="font-serif text-2xl font-normal leading-[0.85] text-fg tracking-tight block">The</span>
              <span className="font-serif text-2xl font-normal leading-[0.85] text-fg tracking-tight block">Obsidian</span>
              <span className="font-serif text-2xl font-normal leading-[0.85] text-fg tracking-tight block">Assembly</span>
              <span className="text-[8px] uppercase tracking-[0.25em] text-fg-muted font-sans font-semibold mt-1 block">Imagine Possible</span>
            </div>

            {/* Selector Pills */}
            <div className="flex space-x-3 bg-[#1e1e1e]/15 border border-line p-1 rounded-full backdrop-blur-md">
              <button className="px-6 py-2 rounded-full text-[9px] uppercase tracking-widest text-fg-muted hover:text-fg transition-colors duration-300">
                PLACES
              </button>
              <button className="px-6 py-2 rounded-full text-[9px] uppercase tracking-widest text-fg-muted hover:text-fg transition-colors duration-300">
                OBJECTS
              </button>
            </div>

            {/* Menu Trigger & Send Request Pill */}
            <div className="flex items-center space-x-3">
              <button 
                ref={sendRequestRef}
                className="bg-[#eae2d5] text-[#131313] px-6 py-3 rounded-full hover:opacity-90 transition-opacity font-sans text-[10px] font-bold uppercase tracking-widest"
              >
                SEND REQUEST
              </button>
              <button 
                onClick={handleScrollToMenu}
                className="flex items-center space-x-3 border border-line px-6 py-3 rounded-full hover:border-accent hover:text-accent transition-colors font-sans text-[10px] font-bold uppercase tracking-widest"
              >
                <div className="flex flex-col justify-between w-4 h-2.5">
                  <span className="w-full h-[1.5px] bg-fg" />
                  <span className="w-full h-[1.5px] bg-fg" />
                </div>
                <span>MENU</span>
              </button>
            </div>
          </div>

          {/* Central Overlay Titles (overlapping the central rock) */}
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-10 w-full h-full">
            <div 
              ref={heroTitleRef}
              className="flex flex-col items-center justify-center font-serif leading-[0.8] tracking-tighter text-[#ededed] text-center w-full"
            >
              <span className="text-[12vw] font-normal leading-[0.85] select-none block -translate-y-6">Nothing</span>
              <span className="text-[12vw] font-normal leading-[0.85] select-none block translate-x-[15%] z-5">Shown</span>
              <span className="text-[12vw] font-normal leading-[0.85] select-none block -translate-x-[12%] z-20">First</span>
            </div>
          </div>

          {/* Explore Places Morph typography */}
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-[11] w-full h-full">
            <div 
              ref={exploreTitleRef}
              className="flex flex-col items-center justify-center font-serif leading-[0.8] tracking-tighter text-[#ededed] text-center w-full opacity-0"
            >
              <span className="text-[12vw] font-normal leading-[0.85] select-none block translate-y-6">Explore</span>
              <span className="text-[12vw] font-normal leading-[0.85] select-none block translate-x-[12%] translate-y-6">Places</span>
              <span className="text-sm font-sans uppercase tracking-[0.25em] text-accent/80 mt-16 font-medium block">Not Everything</span>
            </div>
          </div>

          {/* Floating Side Panels */}
          {/* Left panel card */}
          <div 
            ref={leftCardRef}
            className="absolute bottom-20 left-6 md:left-20 w-[140px] h-[190px] md:w-[260px] md:h-[360px] bg-bg border border-line rounded-[2px] p-2 flex flex-col justify-between pointer-events-auto cursor-pointer shadow-2xl origin-bottom-left"
            data-cursor="PORTFOLIO"
          >
            <div className="relative w-full h-[85%] overflow-hidden rounded-[1px]">
              <Image 
                src="/snowy_window.png"
                alt="Snowy architectural view"
                fill
                className="object-cover transition-transform duration-700 hover:scale-105"
              />
            </div>
            <div className="flex justify-between items-center text-[10px] text-fg-muted font-serif px-1 mt-2">
              <span>P.</span>
              <span className="text-[8px] font-sans uppercase tracking-widest">Snowy Courtyard</span>
            </div>
          </div>

          {/* Right panel card */}
          <div 
            ref={rightCardRef}
            className="absolute bottom-20 right-6 md:right-20 w-[140px] h-[190px] md:w-[260px] md:h-[360px] bg-bg border border-line rounded-[2px] p-2 flex flex-col justify-between pointer-events-auto cursor-pointer shadow-2xl origin-bottom-right"
            data-cursor="SERVICES"
          >
            <div className="relative w-full h-[85%] overflow-hidden rounded-[1px]">
              <Image 
                src="/interior_sea.png"
                alt="Bright interior ocean view"
                fill
                className="object-cover transition-transform duration-700 hover:scale-105"
              />
            </div>
            <div className="flex justify-between items-center text-[10px] text-fg-muted font-serif px-1 mt-2">
              <span>I.</span>
              <span className="text-[8px] font-sans uppercase tracking-widest">Ambient View</span>
            </div>
          </div>

          {/* Bottom coordinates bar */}
          <div className="flex flex-col sm:flex-row justify-between items-center w-full text-[9px] text-fg-muted uppercase tracking-[0.2em] font-sans font-medium px-4">
            <span className="mb-2 sm:mb-0">A Private Assembly for Makers</span>
            
            <div className="mb-2 sm:mb-0 flex flex-col items-center">
              <span className="font-serif italic capitalize text-xs text-accent">Commitment Precedes Entry /</span>
            </div>
            
            <span>Coordinates Withheld</span>
          </div>

        </div>

      </div>
    </section>
  );
}
