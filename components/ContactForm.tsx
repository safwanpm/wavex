'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.08, delayChildren: 0.1 } },
};

const fieldVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] } },
};

export default function ContactForm() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    projectType: 'web-design-dev',
    budget: '5k-10k',
    message: '',
  });

  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) {
      setStatus('error');
      setErrorMessage('Please fill in all required fields.');
      return;
    }
    setStatus('loading');
    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });
      const data = await response.json();
      if (response.ok) {
        setStatus('success');
        setFormData({ name: '', email: '', projectType: 'web-design-dev', budget: '5k-10k', message: '' });
      } else {
        setStatus('error');
        setErrorMessage(data.message || 'Something went wrong. Please try again.');
      }
    } catch {
      setStatus('error');
      setErrorMessage('Unable to connect to the server. Please try again.');
    }
  };

  const inputClass =
    `w-full bg-transparent border-b border-white/[0.08] focus:border-accent/60 py-4 px-0
     text-fg placeholder:text-fg-muted/20 outline-none transition-colors duration-300
     font-sans text-[0.9375rem] caret-accent`;

  const selectClass =
    `w-full bg-transparent border-b border-white/[0.08] focus:border-accent/60 py-4 px-0
     text-fg appearance-none outline-none cursor-pointer transition-colors duration-300
     font-sans text-[0.9375rem]`;

  return (
    <section
      id="contact"
      className="w-full py-24 md:py-32 bg-bg border-t border-line"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-10%' }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="mb-16 md:mb-20"
        >
          <p className="eyebrow mb-4">Admission</p>
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 lg:gap-16">
            <h2 className="section-headline text-[#ededed]">Start a Project.</h2>
            <p className="text-[0.875rem] text-fg-muted max-w-[42ch] leading-[1.85] lg:text-right lg:pb-1">
              Ready to build a system that moves? Submit your details and I will respond within 48 hours.
            </p>
          </div>
        </motion.div>

        {/* Form area — two-column layout on large screens */}
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_2fr] gap-12 lg:gap-20">

          {/* Left — Info panel */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-10%' }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col gap-8 lg:pt-2"
          >
            <div>
              <p className="text-[10px] uppercase tracking-[0.2em] text-fg-muted/60 mb-2">Response time</p>
              <p className="font-serif text-lg text-fg">Within 48 hours</p>
            </div>
            <div>
              <p className="text-[10px] uppercase tracking-[0.2em] text-fg-muted/60 mb-2">Available for</p>
              <div className="flex flex-col gap-1.5">
                {['Freelance Projects', 'Design Consultations', 'Technical Audits'].map((item) => (
                  <div key={item} className="flex items-center gap-2">
                    <span className="w-1 h-1 rounded-full bg-accent/60 shrink-0" />
                    <p className="text-[0.875rem] text-fg-muted">{item}</p>
                  </div>
                ))}
              </div>
            </div>
            <div>
              <p className="text-[10px] uppercase tracking-[0.2em] text-fg-muted/60 mb-2">Status</p>
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                <p className="text-[0.875rem] text-fg">Accepting new clients — Q4 2026</p>
              </div>
            </div>
          </motion.div>

          {/* Right — Form */}
          <div className="border border-line rounded-[2px] p-8 md:p-12 bg-[#0d0d0d]">
            <AnimatePresence mode="wait">
              {status === 'success' ? (
                <motion.div
                  key="success"
                  initial={{ opacity: 0, scale: 0.97 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                  className="py-12 flex flex-col items-center justify-center text-center select-none"
                >
                  <div className="w-12 h-12 rounded-full border border-accent/40 flex items-center justify-center mb-7 text-accent">
                    ✓
                  </div>
                  <h3 className="font-serif text-2xl md:text-3xl text-fg mb-4 tracking-tight">Request Logged</h3>
                  <p className="text-[0.9375rem] text-fg-muted max-w-[42ch] leading-[1.85] mb-8">
                    Your project request has been logged successfully under code{' '}
                    <span className="text-accent">WXV-{Math.floor(Math.random() * 8999) + 1000}</span>.
                    Let's create something extraordinary.
                  </p>
                  <button
                    onClick={() => setStatus('idle')}
                    className="text-[11px] uppercase tracking-[0.18em] text-accent hover:text-fg
                               border-b border-accent/40 pb-0.5 transition-colors duration-300"
                  >
                    Send another request
                  </button>
                </motion.div>
              ) : (
                <motion.form
                  key="form"
                  variants={containerVariants}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  onSubmit={handleSubmit}
                  className="space-y-10"
                >
                  {/* Name + Email row */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-10">
                    <motion.div variants={fieldVariants} className="flex flex-col gap-2.5">
                      <label htmlFor="name" className="text-[10px] uppercase tracking-[0.2em] text-fg-muted/60 font-sans">
                        Full Name <span className="text-accent">*</span>
                      </label>
                      <input
                        type="text" id="name" name="name"
                        value={formData.name} onChange={handleChange}
                        placeholder="Alexander Vesper"
                        disabled={status === 'loading'} required
                        className={inputClass}
                      />
                    </motion.div>

                    <motion.div variants={fieldVariants} className="flex flex-col gap-2.5">
                      <label htmlFor="email" className="text-[10px] uppercase tracking-[0.2em] text-fg-muted/60 font-sans">
                        Email Address <span className="text-accent">*</span>
                      </label>
                      <input
                        type="email" id="email" name="email"
                        value={formData.email} onChange={handleChange}
                        placeholder="alexander@vesper.com"
                        disabled={status === 'loading'} required
                        className={inputClass}
                      />
                    </motion.div>
                  </div>

                  {/* Project type + budget row */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-10">
                    <motion.div variants={fieldVariants} className="flex flex-col gap-2.5">
                      <label htmlFor="projectType" className="text-[10px] uppercase tracking-[0.2em] text-fg-muted/60 font-sans">
                        Project Type
                      </label>
                      <div className="relative">
                        <select id="projectType" name="projectType" value={formData.projectType}
                          onChange={handleChange} disabled={status === 'loading'}
                          className={selectClass}>
                          <option value="web-design-dev" className="bg-[#131313]">Web Design & Development</option>
                          <option value="ecommerce" className="bg-[#131313]">E-commerce Builds</option>
                          <option value="landing-pages" className="bg-[#131313]">Landing Pages & Funnels</option>
                          <option value="portfolio-brand" className="bg-[#131313]">Brand / Portfolio Sites</option>
                          <option value="maintenance-seo" className="bg-[#131313]">SEO & Optimization</option>
                        </select>
                        <span className="absolute right-1 top-1/2 -translate-y-1/2 text-fg-muted/50 pointer-events-none text-[10px]">▾</span>
                      </div>
                    </motion.div>

                    <motion.div variants={fieldVariants} className="flex flex-col gap-2.5">
                      <label htmlFor="budget" className="text-[10px] uppercase tracking-[0.2em] text-fg-muted/60 font-sans">
                        Budget Range (USD)
                      </label>
                      <div className="relative">
                        <select id="budget" name="budget" value={formData.budget}
                          onChange={handleChange} disabled={status === 'loading'}
                          className={selectClass}>
                          <option value="under-5k" className="bg-[#131313]">Under $5,000</option>
                          <option value="5k-10k" className="bg-[#131313]">$5,000 – $10,000</option>
                          <option value="10k-20k" className="bg-[#131313]">$10,000 – $20,000</option>
                          <option value="above-20k" className="bg-[#131313]">$20,000+</option>
                        </select>
                        <span className="absolute right-1 top-1/2 -translate-y-1/2 text-fg-muted/50 pointer-events-none text-[10px]">▾</span>
                      </div>
                    </motion.div>
                  </div>

                  {/* Message */}
                  <motion.div variants={fieldVariants} className="flex flex-col gap-2.5">
                    <label htmlFor="message" className="text-[10px] uppercase tracking-[0.2em] text-fg-muted/60 font-sans">
                      Message / Context <span className="text-accent">*</span>
                    </label>
                    <textarea
                      id="message" name="message"
                      value={formData.message} onChange={handleChange}
                      placeholder="Tell me about the goals, timeline, and scope of your project..."
                      disabled={status === 'loading'} required rows={4}
                      className={`${inputClass} resize-none leading-[1.85]`}
                    />
                  </motion.div>

                  {/* Error */}
                  <AnimatePresence>
                    {status === 'error' && (
                      <motion.p
                        initial={{ opacity: 0, y: 6 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0 }}
                        className="text-[11px] text-red-400/75 font-sans tracking-wide"
                      >
                        {errorMessage}
                      </motion.p>
                    )}
                  </AnimatePresence>

                  {/* Submit */}
                  <motion.div variants={fieldVariants} className="flex justify-between items-center pt-2">
                    <button
                      type="submit"
                      disabled={status === 'loading'}
                      className="group flex items-center gap-4 px-8 py-3.5 border border-white/10
                                 rounded-full hover:border-accent/50 transition-all duration-300
                                 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
                    >
                      <span
                        className="text-[11px] uppercase tracking-[0.18em] font-sans text-fg
                                   group-hover:text-accent transition-colors duration-300"
                      >
                        {status === 'loading' ? 'Sending...' : 'Send Request'}
                      </span>
                      <motion.span
                        animate={status === 'loading' ? { x: [0, 5, 0] } : {}}
                        transition={{ duration: 1, repeat: Infinity }}
                        className="text-fg-muted group-hover:text-accent group-hover:translate-x-0.5
                                   transition-all duration-300"
                      >
                        →
                      </motion.span>
                    </button>

                    <p className="hidden sm:block text-[10px] text-fg-muted/40 font-sans tracking-wide">
                      Response within 48h
                    </p>
                  </motion.div>
                </motion.form>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
