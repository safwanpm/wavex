'use client';

import React from 'react';

export default function Footer() {
  const handleScrollTo = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const element = document.querySelector(href);
    if (element) {
      const topOffset = element.getBoundingClientRect().top + window.scrollY - 80;
      window.scrollTo({
        top: topOffset,
        behavior: 'smooth',
      });
    }
  };

  return (
    <footer className="w-full bg-[#131313] border-t border-line py-12 px-6 md:px-12 mt-auto">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row md:items-center md:justify-between space-y-8 md:space-y-0 text-left">
        
        {/* Left: copyright & credentials */}
        <div className="flex flex-col space-y-2 select-none">
          <p className="text-xs text-fg-muted font-sans">
            Independent freelance practice.
          </p>
          <p className="text-[10px] text-fg-muted/65 font-sans">
            &copy; 2026 WaveX. All rights reserved. Websites, built to move.
          </p>
        </div>

        {/* Center: Social links */}
        <div className="flex space-x-6">
          <a 
            href="#" 
            target="_blank" 
            rel="noopener noreferrer" 
            className="text-[10px] uppercase tracking-widest text-fg-muted hover:text-accent transition-colors duration-300 font-sans"
          >
            Twitter/X
          </a>
          <a 
            href="#" 
            target="_blank" 
            rel="noopener noreferrer" 
            className="text-[10px] uppercase tracking-widest text-fg-muted hover:text-accent transition-colors duration-300 font-sans"
          >
            LinkedIn
          </a>
          <a 
            href="#" 
            target="_blank" 
            rel="noopener noreferrer" 
            className="text-[10px] uppercase tracking-widest text-fg-muted hover:text-accent transition-colors duration-300 font-sans"
          >
            GitHub
          </a>
        </div>

        {/* Right: navigation links */}
        <div className="flex space-x-8">
          <a 
            href="#work" 
            onClick={(e) => handleScrollTo(e, '#work')}
            className="text-[10px] uppercase tracking-widest text-fg-muted hover:text-fg transition-colors duration-300 font-sans"
          >
            Work
          </a>
          <a 
            href="#services" 
            onClick={(e) => handleScrollTo(e, '#services')}
            className="text-[10px] uppercase tracking-widest text-fg-muted hover:text-fg transition-colors duration-300 font-sans"
          >
            Services
          </a>
          <a 
            href="#about" 
            onClick={(e) => handleScrollTo(e, '#about')}
            className="text-[10px] uppercase tracking-widest text-fg-muted hover:text-fg transition-colors duration-300 font-sans"
          >
            About
          </a>
          <a 
            href="#contact" 
            onClick={(e) => handleScrollTo(e, '#contact')}
            className="text-[10px] uppercase tracking-widest text-fg-muted hover:text-fg transition-colors duration-300 font-sans"
          >
            Contact
          </a>
        </div>

      </div>
    </footer>
  );
}
