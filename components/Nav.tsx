'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function Nav() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const threshold = window.innerHeight * 3.8;
      if (window.scrollY > threshold) {
        setIsVisible(true);
        setIsScrolled(true);
      } else {
        setIsVisible(false);
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const menuItems = [
    { label: 'Work', href: '#work' },
    { label: 'Services', href: '#services' },
    { label: 'About', href: '#about' },
    { label: 'Contact', href: '#contact' },
  ];

  const handleScrollTo = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    const element = document.querySelector(href);
    if (element) {
      // Find the element offset and scroll with Lenis or browser
      const topOffset = element.getBoundingClientRect().top + window.scrollY - 80;
      window.scrollTo({
        top: topOffset,
        behavior: 'smooth',
      });
    }
  };

  return (
    <>
      <motion.nav
        className={`fixed top-0 left-0 w-full z-40 transition-all duration-500 ${
          isScrolled 
            ? 'bg-[#131313]/90 backdrop-blur-md border-b border-line py-4' 
            : 'bg-transparent border-b border-transparent py-6'
        }`}
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: isVisible ? 0 : -100, opacity: isVisible ? 1 : 0 }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] }}
      >
        <div className="max-w-7xl mx-auto px-6 md:px-12 flex items-center justify-between">
          {/* Logo */}
          <a 
            href="#" 
            onClick={(e) => {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="font-serif text-2xl font-normal tracking-tight hover:opacity-85 transition-opacity"
          >
            Wave<span className="italic font-light text-accent">X</span>
          </a>

          {/* Desktop Nav Items */}
          <div className="hidden md:flex items-center space-x-10">
            <div className="flex space-x-8">
              {menuItems.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  onClick={(e) => handleScrollTo(e, item.href)}
                  className="text-xs uppercase tracking-widest text-fg-muted hover:text-fg transition-colors duration-300"
                >
                  {item.label}
                </a>
              ))}
            </div>

            <a
              href="#contact"
              onClick={(e) => handleScrollTo(e, '#contact')}
              className="text-[11px] uppercase tracking-widest px-5 py-2.5 border border-line rounded-full hover:border-accent hover:text-accent transition-all duration-300"
            >
              Start a Project
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden flex flex-col justify-between w-6 h-3.5 z-50 pointer-events-auto"
            aria-label="Toggle menu"
          >
            <span className={`w-6 h-[1.5px] bg-fg transition-transform duration-300 origin-top-left ${mobileMenuOpen ? 'rotate-[35deg] translate-x-[2px] translate-y-[-1px]' : ''}`} />
            <span className={`w-6 h-[1.5px] bg-fg transition-opacity duration-200 ${mobileMenuOpen ? 'opacity-0' : ''}`} />
            <span className={`w-6 h-[1.5px] bg-fg transition-transform duration-300 origin-bottom-left ${mobileMenuOpen ? '-rotate-[35deg] translate-x-[2px] translate-y-[1px]' : ''}`} />
          </button>
        </div>
      </motion.nav>

      {/* Mobile Drawer Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: '-100%' }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: '-100%' }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 bg-[#131313] z-30 flex flex-col justify-center px-8 md:hidden"
          >
            <div className="flex flex-col space-y-6 text-left">
              {menuItems.map((item, idx) => (
                <motion.a
                  key={item.label}
                  href={item.href}
                  onClick={(e) => handleScrollTo(e, item.href)}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: idx * 0.08, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                  className="font-serif text-4xl hover:text-accent transition-colors"
                >
                  {item.label}
                </motion.a>
              ))}
              <motion.a
                href="#contact"
                onClick={(e) => handleScrollTo(e, '#contact')}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: menuItems.length * 0.08, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                className="inline-block self-start font-sans text-xs uppercase tracking-widest px-6 py-3.5 border border-accent text-accent rounded-full hover:bg-accent hover:text-bg transition-all"
              >
                Start a Project
              </motion.a>
            </div>
            
            <div className="absolute bottom-8 left-8">
              <p className="text-xs text-fg-muted font-sans uppercase tracking-wider">Independent Freelance Practice</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
