'use client';

import React from 'react';
import { motion } from 'framer-motion';
import SectionReveal from './SectionReveal';

export default function Intro() {
  const line1 = "Not just websites.";
  const line2 = "Systems that *carry* a brand forward.";

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.07,
      }
    }
  };

  const wordVariants = {
    hidden: {
      opacity: 0,
      y: 24
    },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.9,
        ease: [0.22, 1, 0.36, 1] as [number, number, number, number]
      }
    }
  };

  const renderWords = (text: string) => {
    return text.split(' ').map((word, index) => {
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
      className="w-full py-36 md:py-56 px-6 md:px-16 flex justify-center items-center bg-[#131313] border-t border-line"
    >
      <div className="max-w-4xl w-full text-center">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-12%" }}
          className="flex flex-col"
        >
          <h2 className="font-serif text-4xl md:text-6xl lg:text-[4.5rem] font-normal leading-[1.05] tracking-[-0.02em]">
            <span className="block mb-3 md:mb-5">{renderWords(line1)}</span>
            <span className="block">{renderWords(line2)}</span>
          </h2>

          <SectionReveal delay={0.55} direction="up" duration={1.0}>
            <div className="mt-14 md:mt-20 flex flex-col items-center gap-6">
              {/* Hairline separator */}
              <div className="w-12 h-[1px] bg-line" />
              <p className="text-[11px] md:text-xs font-sans uppercase tracking-[0.25em] text-fg-muted max-w-[52ch] mx-auto leading-[2]">
                Design should not just decorate. It must communicate, function, and endure.
              </p>
            </div>
          </SectionReveal>
        </motion.div>
      </div>
    </section>
  );
}
