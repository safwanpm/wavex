'use client';

import React from 'react';
import { motion } from 'framer-motion';
import SectionReveal from './SectionReveal';

export default function Intro() {
  const line1 = "Not just websites.";
  const line2 = "Systems that *carry* a brand forward.";

  // Stagger configurations
  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.08,
      }
    }
  };

  const wordVariants = {
    hidden: { 
      opacity: 0, 
      y: 20 
    },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: {
        duration: 0.8,
        ease: [0.22, 1, 0.36, 1] as [number, number, number, number] // match var(--ease)
      }
    }
  };

  const renderWords = (text: string) => {
    return text.split(' ').map((word, index) => {
      // Check if word is surrounded by asterisks for italic accent styling
      const isItalic = word.startsWith('*') && word.endsWith('*');
      const cleanWord = isItalic ? word.replace(/\*/g, '') : word;
      return (
        <motion.span
          key={index}
          variants={wordVariants}
          className={`inline-block mr-[0.22em] ${isItalic ? 'italic font-light text-accent' : 'text-fg'}`}
        >
          {cleanWord}
        </motion.span>
      );
    });
  };

  return (
    <section 
      id="intro" 
      className="w-full py-28 md:py-48 px-6 md:px-12 flex justify-center items-center bg-[#131313] border-t border-line"
    >
      <div className="max-w-4xl w-full text-center">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-15%" }}
          className="flex flex-col space-y-6"
        >
          <h2 className="font-serif text-3xl md:text-5xl lg:text-6xl font-normal leading-tight tracking-tight">
            <span className="block mb-2 md:mb-4">{renderWords(line1)}</span>
            <span className="block">{renderWords(line2)}</span>
          </h2>
          
          <SectionReveal delay={0.6} direction="up" duration={1.0}>
            <p className="mt-8 text-xs md:text-sm font-sans uppercase tracking-[0.2em] text-fg-muted max-w-[60ch] mx-auto leading-relaxed">
              Design should not just decorate. It must communicate, function, and endure.
            </p>
          </SectionReveal>
        </motion.div>
      </div>
    </section>
  );
}
