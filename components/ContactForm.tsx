'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import SectionReveal from './SectionReveal';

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

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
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
        setFormData({
          name: '',
          email: '',
          projectType: 'web-design-dev',
          budget: '5k-10k',
          message: '',
        });
      } else {
        setStatus('error');
        setErrorMessage(data.message || 'Something went wrong. Please try again.');
      }
    } catch (error) {
      setStatus('error');
      setErrorMessage('Unable to connect to the server. Please try again.');
    }
  };

  return (
    <section 
      id="contact" 
      className="w-full py-28 md:py-48 px-6 md:px-12 bg-bg border-t border-line relative"
    >
      <div className="max-w-4xl mx-auto">
        <SectionReveal direction="up" className="mb-20">
          <p className="eyebrow mb-3">Admission</p>
          <h2 className="section-headline text-[#ededed]">Start a Project.</h2>
          <p className="mt-6 text-sm md:text-base text-fg-muted max-w-[50ch] leading-relaxed">
            Ready to build a system that moves? Submit your project details below and I will respond within 48 hours.
          </p>
        </SectionReveal>

        <div className="border border-line rounded-[2px] p-8 md:p-16 bg-[#131313]">
          <AnimatePresence mode="wait">
            {status === 'success' ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                className="text-center py-12 flex flex-col items-center justify-center select-none"
              >
                <div className="w-12 h-12 rounded-full border border-accent flex items-center justify-center mb-6 text-accent">
                  ✓
                </div>
                <h3 className="font-serif text-2xl md:text-3xl text-fg mb-4">Request Logged</h3>
                <p className="text-sm md:text-base text-fg-muted max-w-[45ch] leading-relaxed">
                  Thank you. Your project request has been logged successfully under code <span className="text-accent">WXV-{Math.floor(Math.random()*8999)+1000}</span>. Let's create something extraordinary.
                </p>
                <button
                  onClick={() => setStatus('idle')}
                  className="mt-8 text-xs uppercase tracking-widest text-accent hover:text-fg border-b border-accent pb-0.5"
                >
                  Send another request
                </button>
              </motion.div>
            ) : (
              <motion.form
                key="contact-form"
                onSubmit={handleSubmit}
                initial={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="space-y-12"
              >
                {/* Name */}
                <div className="flex flex-col space-y-2">
                  <label htmlFor="name" className="text-[10px] uppercase tracking-widest text-fg-muted font-sans font-medium">
                    01. Full Name <span className="text-accent">*</span>
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="E.g., Alexander Vesper"
                    disabled={status === 'loading'}
                    required
                    className="w-full bg-transparent border-b border-line focus:border-accent py-3 px-1 text-fg placeholder:text-fg-muted/20 outline-none transition-colors duration-300 font-sans"
                  />
                </div>

                {/* Email */}
                <div className="flex flex-col space-y-2">
                  <label htmlFor="email" className="text-[10px] uppercase tracking-widest text-fg-muted font-sans font-medium">
                    02. Email Address <span className="text-accent">*</span>
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="E.g., alexander@vesper.com"
                    disabled={status === 'loading'}
                    required
                    className="w-full bg-transparent border-b border-line focus:border-accent py-3 px-1 text-fg placeholder:text-fg-muted/20 outline-none transition-colors duration-300 font-sans"
                  />
                </div>

                {/* Selectors Group */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                  {/* Project Type */}
                  <div className="flex flex-col space-y-2">
                    <label htmlFor="projectType" className="text-[10px] uppercase tracking-widest text-fg-muted font-sans font-medium">
                      03. Project Type
                    </label>
                    <div className="relative">
                      <select
                        id="projectType"
                        name="projectType"
                        value={formData.projectType}
                        onChange={handleChange}
                        disabled={status === 'loading'}
                        className="w-full bg-transparent border-b border-line focus:border-accent py-3 px-1 text-fg appearance-none outline-none cursor-pointer transition-colors duration-300 font-sans"
                      >
                        <option value="web-design-dev" className="bg-[#131313]">Web Design & Development</option>
                        <option value="ecommerce" className="bg-[#131313]">E-commerce Builds</option>
                        <option value="landing-pages" className="bg-[#131313]">Landing Pages & Funnels</option>
                        <option value="portfolio-brand" className="bg-[#131313]">Brand / Portfolio Sites</option>
                        <option value="maintenance-seo" className="bg-[#131313]">SEO & Optimization</option>
                      </select>
                      {/* Custom dropdown arrow */}
                      <span className="absolute right-2 top-1/2 -translate-y-1/2 text-fg-muted pointer-events-none text-xs">▼</span>
                    </div>
                  </div>

                  {/* Budget */}
                  <div className="flex flex-col space-y-2">
                    <label htmlFor="budget" className="text-[10px] uppercase tracking-widest text-fg-muted font-sans font-medium">
                      04. Budget Range (USD)
                    </label>
                    <div className="relative">
                      <select
                        id="budget"
                        name="budget"
                        value={formData.budget}
                        onChange={handleChange}
                        disabled={status === 'loading'}
                        className="w-full bg-transparent border-b border-line focus:border-accent py-3 px-1 text-fg appearance-none outline-none cursor-pointer transition-colors duration-300 font-sans"
                      >
                        <option value="under-5k" className="bg-[#131313]">Under $5,000</option>
                        <option value="5k-10k" className="bg-[#131313]">$5,000 – $10,000</option>
                        <option value="10k-20k" className="bg-[#131313]">$10,000 – $20,000</option>
                        <option value="above-20k" className="bg-[#131313]">$20,000 +</option>
                      </select>
                      <span className="absolute right-2 top-1/2 -translate-y-1/2 text-fg-muted pointer-events-none text-xs">▼</span>
                    </div>
                  </div>
                </div>

                {/* Message */}
                <div className="flex flex-col space-y-2">
                  <label htmlFor="message" className="text-[10px] uppercase tracking-widest text-fg-muted font-sans font-medium">
                    05. Message / Context <span className="text-accent">*</span>
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Tell me about the goals, timeline, and scope of your project..."
                    disabled={status === 'loading'}
                    required
                    rows={4}
                    className="w-full bg-transparent border-b border-line focus:border-accent py-3 px-1 text-fg placeholder:text-fg-muted/20 outline-none resize-none transition-colors duration-300 font-sans leading-relaxed"
                  />
                </div>

                {/* Submission State Info */}
                {status === 'error' && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="text-xs text-red-400 font-sans mt-2"
                  >
                    Error: {errorMessage}
                  </motion.div>
                )}

                {/* Submit button */}
                <div className="pt-4 flex justify-start">
                  <button
                    type="submit"
                    disabled={status === 'loading'}
                    className="relative flex items-center space-x-4 group cursor-pointer text-xs uppercase tracking-[0.2em] font-sans text-[#ededed] hover:text-accent transition-colors disabled:opacity-50 select-none py-2"
                  >
                    <span>{status === 'loading' ? 'Sending Request...' : 'Send Request'}</span>
                    <motion.span 
                      animate={status === 'loading' ? { x: [0, 8, 0] } : {}}
                      transition={{ duration: 1, repeat: Infinity }}
                      className="inline-block transform group-hover:translate-x-1.5 transition-transform"
                    >
                      →
                    </motion.span>
                  </button>
                </div>
              </motion.form>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
