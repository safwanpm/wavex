'use client';

import React, { createContext, useContext, useEffect, useRef } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

interface ScrollContextType {
  lenis: Lenis | null;
}

const ScrollContext = createContext<ScrollContextType>({ lenis: null });

export const useScrollContext = () => useContext(ScrollContext);

export default function SmoothScrollProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    // Only run on client-side
    if (typeof window === 'undefined') return;

    // Register GSAP ScrollTrigger
    gsap.registerPlugin(ScrollTrigger);

    // Initialize Lenis smooth scroll
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), // cinematic ease
      orientation: 'vertical',
      gestureOrientation: 'vertical',
      smoothWheel: true,
      wheelMultiplier: 1.0,
      touchMultiplier: 1.5,
    });

    lenisRef.current = lenis;

    // Sync Lenis scrolling events with GSAP ScrollTrigger
    lenis.on('scroll', () => {
      ScrollTrigger.update();
    });

    // Run Lenis animation frames inside GSAP's ticker
    const gsapTickerCallback = (time: number) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(gsapTickerCallback);
    gsap.ticker.lagSmoothing(0);

    // Listen to prefers-reduced-motion to toggle scroll smoothing
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (mediaQuery.matches) {
      lenis.destroy();
    }

    const handleReduceMotionChange = (e: MediaQueryListEvent) => {
      if (e.matches) {
        lenis.destroy();
      } else {
        window.location.reload();
      }
    };
    
    mediaQuery.addEventListener('change', handleReduceMotionChange);

    return () => {
      lenis.destroy();
      gsap.ticker.remove(gsapTickerCallback);
      mediaQuery.removeEventListener('change', handleReduceMotionChange);
      ScrollTrigger.killAll();
    };
  }, []);

  return (
    <ScrollContext.Provider value={{ lenis: lenisRef.current }}>
      {children}
    </ScrollContext.Provider>
  );
}
