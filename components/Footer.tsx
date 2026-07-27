'use client';

import React from 'react';
import { motion } from 'framer-motion';

const navLinks = [
  { label: 'Work', href: '#work' },
  { label: 'Services', href: '#services' },
  { label: 'About', href: '#about' },
  { label: 'Contact', href: '#contact' },
];

const socialLinks = [
  { label: 'Twitter / X', href: '#' },
  { label: 'LinkedIn', href: '#' },
  { label: 'GitHub', href: '#' },
];

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.06 } },
};

const linkVariants = {
  hidden: { opacity: 0, y: 10 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] } },
};


export default function Footer() {
  const handleScrollTo = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const element = document.querySelector(href);
    if (element) {
      const topOffset = element.getBoundingClientRect().top + window.scrollY - 80;
      window.scrollTo({ top: topOffset, behavior: 'smooth' });
    }
  };

  return (
    <footer className="w-full bg-[#0a0a0a] border-t border-line mt-auto">

      {/* CTA Banner */}
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true, margin: '-5%' }}
        transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
        className="border-b border-line"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 md:py-20
                        flex flex-col md:flex-row items-start md:items-center
                        justify-between gap-8 md:gap-12">
          <div className="flex flex-col gap-3">
            <p className="eyebrow">Let's Work Together</p>
            <h2
              className="font-serif text-[2rem] md:text-[3rem] lg:text-[3.5rem] text-[#ededed]
                         font-normal tracking-tight leading-[1.0]"
            >
              Have a project in mind?
            </h2>
          </div>
          <a
            href="#contact"
            onClick={(e) => handleScrollTo(e, '#contact')}
            className="group inline-flex items-center gap-4 px-8 py-4 border border-white/10
                       rounded-full hover:border-accent/50 hover:bg-accent/[0.04]
                       transition-all duration-400 shrink-0"
          >
            <span className="text-[11px] uppercase tracking-[0.18em] font-sans text-fg
                             group-hover:text-accent transition-colors duration-300">
              Start a Project
            </span>
            <span className="text-fg-muted group-hover:text-accent group-hover:translate-x-1
                             transition-all duration-300">
              →
            </span>
          </a>
        </div>
      </motion.div>

      {/* Main Footer Body */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-[1fr_auto_auto] gap-12 md:gap-20">

          {/* Brand Column */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col gap-4 max-w-[32ch]"
          >
            <a
              href="#"
              onClick={(e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
              className="font-serif text-[1.35rem] font-normal tracking-tight hover:opacity-70
                         transition-opacity duration-300 w-fit"
            >
              Wave<span className="italic font-light text-accent">X</span>
            </a>
            <p className="text-[0.875rem] text-fg-muted leading-[1.78]">
              An independent freelance practice designing and engineering premium digital systems for
              studios and founders who refuse to settle.
            </p>
            <div className="flex items-center gap-2 mt-1">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
              <span className="text-[10px] uppercase tracking-[0.16em] text-fg-muted/60">
                Open to new work — Q4 2026
              </span>
            </div>
          </motion.div>

          {/* Navigation Column */}
          <div className="flex flex-col gap-4">
            <p className="text-[10px] uppercase tracking-[0.2em] text-fg-muted/50 mb-2">Navigate</p>
            <motion.div
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="flex flex-col gap-3"
            >
              {navLinks.map((link) => (
                <motion.a
                  key={link.label}
                  href={link.href}
                  variants={linkVariants}
                  onClick={(e) => handleScrollTo(e, link.href)}
                  className="text-[0.875rem] text-fg-muted hover:text-fg transition-colors duration-300 w-fit"
                >
                  {link.label}
                </motion.a>
              ))}
            </motion.div>
          </div>

          {/* Social Column */}
          <div className="flex flex-col gap-4">
            <p className="text-[10px] uppercase tracking-[0.2em] text-fg-muted/50 mb-2">Socials</p>
            <motion.div
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="flex flex-col gap-3"
            >
              {socialLinks.map((link) => (
                <motion.a
                  key={link.label}
                  href={link.href}
                  variants={linkVariants}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[0.875rem] text-fg-muted hover:text-accent transition-colors duration-300 w-fit"
                >
                  {link.label}
                </motion.a>
              ))}
            </motion.div>
          </div>
        </div>
      </div>

      {/* Bottom credits bar */}
      <div className="border-t border-line/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5
                        flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
          <p className="text-[10px] text-fg-muted/40 font-sans tracking-wide">
            &copy; 2026 WaveX. All rights reserved.
          </p>
          <p className="text-[10px] text-fg-muted/30 font-sans italic tracking-wide">
            Websites, built to move.
          </p>
        </div>
      </div>
    </footer>
  );
}
