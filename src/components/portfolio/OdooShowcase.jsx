'use client';

import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Database, CheckCircle2, ArrowRight, Layers, Cpu, ChevronUp, ChevronDown } from 'lucide-react';
import { odooProjects as defaultOdooProjects } from '../../data/mock';
import { Button } from '../ui/button';
import { useInView } from 'react-intersection-observer';
import Link from 'next/link';
import optimizeImage from '@/lib/optimizeImage';

const accentColors = [
  { from: 'from-purple-600', to: 'to-pink-500', shadow: 'shadow-purple-500/20', text: 'text-purple-600', bg: 'bg-purple-100', border: 'border-purple-200', moduleBg: 'bg-purple-50', moduleText: 'text-purple-700', moduleBorder: 'border-purple-200', ring: 'ring-purple-400/30' },
  { from: 'from-violet-600', to: 'to-fuchsia-500', shadow: 'shadow-violet-500/20', text: 'text-violet-600', bg: 'bg-violet-100', border: 'border-violet-200', moduleBg: 'bg-violet-50', moduleText: 'text-violet-700', moduleBorder: 'border-violet-200', ring: 'ring-violet-400/30' },
  { from: 'from-fuchsia-600', to: 'to-rose-500', shadow: 'shadow-fuchsia-500/20', text: 'text-fuchsia-600', bg: 'bg-fuchsia-100', border: 'border-fuchsia-200', moduleBg: 'bg-fuchsia-50', moduleText: 'text-fuchsia-700', moduleBorder: 'border-fuchsia-200', ring: 'ring-fuchsia-400/30' },
  { from: 'from-pink-600', to: 'to-orange-500', shadow: 'shadow-pink-500/20', text: 'text-pink-600', bg: 'bg-pink-100', border: 'border-pink-200', moduleBg: 'bg-pink-50', moduleText: 'text-pink-700', moduleBorder: 'border-pink-200', ring: 'ring-pink-400/30' },
];

const OdooSkeleton = () => (
  <section className="py-8 relative" id="odoo-section">
    <div className="container mx-auto px-4">
      <div className="text-center mb-5">
        <div className="h-3 w-20 bg-gray-200 rounded animate-pulse mx-auto mb-2" />
        <div className="h-6 w-56 bg-gray-200 rounded animate-pulse mx-auto mb-2" />
        <div className="h-3 w-72 max-w-[80%] bg-gray-200 rounded animate-pulse mx-auto" />
      </div>
      {/* Compact placeholder — replaces tab pills + 384px detail card. */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 max-w-5xl mx-auto">
        {[0, 1, 2].map((i) => (
          <div key={i} className="h-[140px] sm:h-[180px] bg-gray-200 rounded-2xl animate-pulse" />
        ))}
      </div>
    </div>
  </section>
);

const OdooShowcase = ({ projects: projectsProp, loading }) => {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.05 });
  const [activeIndex, setActiveIndex] = useState(0);
  const scrollContainerRef = useRef(null);

  const odooProjects = projectsProp || [];

  const goTo = (index) => {
    if (index >= 0 && index < odooProjects.length) {
      setActiveIndex(index);
    }
  };

  // Auto-cycle every 5 seconds
  useEffect(() => {
    if (!odooProjects.length) return;
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % odooProjects.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [odooProjects.length]);

  if (loading || !projectsProp) return <OdooSkeleton />;

  const activeProject = odooProjects[activeIndex];
  const colors = accentColors[activeIndex % accentColors.length];

  return (
    <section ref={ref} className="pt-16 pb-10 px-4 relative overflow-hidden" id="odoo-section">
      {/* Light gradient background */}
      <div className="absolute inset-0 bg-gradient-to-br from-purple-50/70 via-white to-pink-50/50" />

      {/* Floating orbs - CSS animations instead of Framer Motion */}
      <div className="absolute top-20 right-[10%] w-80 h-80 rounded-full bg-purple-200/30 blur-3xl animate-float-slow" />
      <div className="absolute bottom-10 left-[8%] w-96 h-96 rounded-full bg-pink-200/25 blur-3xl animate-float-slow-reverse" />

      {/* Subtle pattern */}
      <div className="absolute inset-0 opacity-[0.02]" style={{
        backgroundImage: 'radial-gradient(circle, #9333ea 1px, transparent 1px)',
        backgroundSize: '30px 30px'
      }} />

      <div className="container mx-auto relative z-10 max-w-7xl">
        {/* ─── 2-COLUMN LAYOUT ─── */}
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-start">

          {/* ══ LEFT SIDE: Heading + Description ══ */}
          <motion.div
            className="lg:sticky lg:top-32"
            initial={{ opacity: 0, x: -40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7 }}
          >
            <motion.div
              className="inline-flex items-center gap-2.5 mb-5"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={inView ? { opacity: 1, scale: 1 } : {}}
              transition={{ delay: 0.2 }}
            >
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-purple-600 to-pink-500 flex items-center justify-center shadow-lg shadow-purple-500/25">
                <Layers className="w-4 h-4 text-white" />
              </div>
              <span className="text-xs font-bold text-purple-600 uppercase tracking-[0.25em]">
                Odoo Excellence
              </span>
            </motion.div>

            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-black mb-6 text-gray-900 leading-[1.1]">
              Odoo{' '}
              <span className="bg-gradient-to-r from-purple-600 via-pink-500 to-rose-500 bg-clip-text text-transparent">
                Implementation
              </span>
            </h2>

            <p className="text-lg text-gray-500 leading-relaxed mb-8 max-w-lg">
              Comprehensive Odoo ERP solutions - development, customization, implementation, and ongoing support.
            </p>

            <motion.div
              className="h-1 w-20 rounded-full bg-gradient-to-r from-purple-500 to-pink-500 mb-10"
              initial={{ scaleX: 0 }}
              animate={inView ? { scaleX: 1 } : {}}
              transition={{ delay: 0.4, duration: 0.6 }}
              style={{ transformOrigin: 'left' }}
            />

            {/* Card navigation indicators */}
            <div className="flex flex-col gap-3 mb-8">
              {odooProjects.map((project, index) => (
                <button
                  key={project.id}
                  onClick={() => goTo(index)}
                  className={`flex items-center gap-3 text-left px-4 py-3 rounded-xl transition-all duration-400 ${
                    activeIndex === index
                      ? 'bg-white shadow-lg shadow-purple-100/60 border border-purple-200'
                      : 'hover:bg-white/60 border border-transparent'
                  }`}
                >
                  <div className={`w-2.5 h-2.5 rounded-full transition-all duration-300 shrink-0 ${
                    activeIndex === index
                      ? `bg-gradient-to-r ${accentColors[index % accentColors.length].from} ${accentColors[index % accentColors.length].to} scale-125`
                      : 'bg-gray-300'
                  }`} />
                  <div>
                    <span className={`text-sm font-semibold transition-colors duration-300 ${
                      activeIndex === index ? 'text-gray-900' : 'text-gray-600'
                    }`}>
                      {project.client}
                    </span>
                    <span className={`block text-sm leading-snug mt-0.5 transition-colors duration-300 ${
                      activeIndex === index ? 'text-gray-600' : 'text-gray-500'
                    }`}>
                      {project.tags.join(' · ')}
                    </span>
                  </div>
                </button>
              ))}
            </div>

            {/* View More */}
            {odooProjects.length > 0 && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={inView ? { opacity: 1 } : {}}
                transition={{ delay: 0.6 }}
              >
                <Button
                  variant="outline"
                  size="lg"
                  className="border-2 border-purple-400 text-purple-600 hover:bg-purple-50 hover:text-purple-700 px-8 py-4 rounded-xl font-semibold text-base group"
                  asChild
                >
                  <Link href="/odoo">
                    View More
                    <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                  </Link>
                </Button>
              </motion.div>
            )}
          </motion.div>

          {/* ══ RIGHT SIDE: Vertical scrolling cards ══ */}
          <motion.div
            className="relative"
            initial={{ opacity: 0, x: 40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.2 }}
          >
            {/* Navigation arrows */}
            <div className="absolute -top-12 right-0 flex items-center gap-2 z-20">
              <button
                onClick={() => goTo(activeIndex - 1)}
                disabled={activeIndex === 0}
                className={`w-10 h-10 rounded-full border flex items-center justify-center transition-all duration-300 ${
                  activeIndex === 0
                    ? 'border-gray-200 text-gray-300 cursor-not-allowed'
                    : 'border-purple-300 text-purple-600 hover:bg-purple-50 hover:shadow-md'
                }`}
              >
                <ChevronUp className="w-5 h-5" />
              </button>
              <span className="text-sm font-mono text-gray-400 w-12 text-center">
                {String(activeIndex + 1).padStart(2, '0')}/{String(odooProjects.length).padStart(2, '0')}
              </span>
              <button
                onClick={() => goTo(activeIndex + 1)}
                disabled={activeIndex === odooProjects.length - 1}
                className={`w-10 h-10 rounded-full border flex items-center justify-center transition-all duration-300 ${
                  activeIndex === odooProjects.length - 1
                    ? 'border-gray-200 text-gray-300 cursor-not-allowed'
                    : 'border-purple-300 text-purple-600 hover:bg-purple-50 hover:shadow-md'
                }`}
              >
                <ChevronDown className="w-5 h-5" />
              </button>
            </div>

            {/* Card display area */}
            <div className="relative min-h-[520px]" ref={scrollContainerRef}>
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeProject.id}
                  initial={{ opacity: 0, y: 60, scale: 0.96 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -60, scale: 0.96 }}
                  transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                  className="group"
                >
                  <div className="relative rounded-3xl overflow-hidden border-2 border-purple-200/40 shadow-xl shadow-purple-100/30">
                    {/* Top accent bar */}
                    <div className={`absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r ${colors.from} ${colors.to} z-20`} />

                    {/* Hero image area */}
                    <div className="relative h-48 sm:h-56 overflow-hidden">
                      <img
                        {...optimizeImage(activeProject.image, "(min-width: 1024px) 640px, 100vw")}
                        decoding="async"
                        alt=""
                        className="w-full h-full object-cover"
                        loading="lazy"
                      />
                      <div className={`absolute inset-0 bg-gradient-to-t from-black/50 via-black/20 to-transparent`} />

                      <div className={`absolute inset-0 bg-gradient-to-br ${colors.from} ${colors.to} opacity-10`} />
                    </div>

                    {/* Content area — solid white bg for readability */}
                    <div className="relative z-10 bg-white pt-6 pb-7 px-7 sm:px-9">
                      {/* Client */}
                      <motion.span
                        className={`inline-block text-xs font-bold uppercase tracking-wider px-3 py-1.5 rounded-full ${colors.bg} ${colors.text} ${colors.border} border mb-4`}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.15 }}
                      >
                        {activeProject.client}
                      </motion.span>

                      {/* Title */}
                      <motion.h3
                        className="text-2xl sm:text-3xl font-bold mb-3 text-gray-900"
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.15 }}
                      >
                        {activeProject.name}
                      </motion.h3>

                      {/* Description */}
                      <motion.p
                        className="text-gray-500 mb-6 leading-relaxed"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.25 }}
                      >
                        {activeProject.description}
                      </motion.p>

                      {/* Modules */}
                      <motion.div
                        className="mb-6"
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.3 }}
                      >
                        <div className="flex items-center gap-1.5 mb-3">
                          <Cpu className={`w-4 h-4 ${colors.text}`} />
                          <p className="text-xs font-bold text-gray-700 uppercase tracking-wider">Modules Implemented</p>
                        </div>
                        <div className="flex flex-wrap gap-2">
                          {activeProject.modules.map((module, idx) => (
                            <motion.span
                              key={idx}
                              className={`text-sm px-3.5 py-1.5 rounded-lg font-semibold ${colors.moduleBg} ${colors.moduleText} border ${colors.moduleBorder}`}
                              initial={{ opacity: 0, scale: 0.8 }}
                              animate={{ opacity: 1, scale: 1 }}
                              transition={{ delay: 0.35 + idx * 0.06 }}
                            >
                              {module}
                            </motion.span>
                          ))}
                        </div>
                      </motion.div>

                      {/* Outcomes */}
                      <div className="space-y-3.5 mb-6">
                        {activeProject.outcomes.map((outcome, idx) => (
                          <motion.div
                            key={idx}
                            className="flex items-start gap-3 "
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: 0.4 + idx * 0.08 }}
                          >
                            <div className={`w-6 h-6 rounded-full bg-gradient-to-br ${colors.from} ${colors.to} flex items-center justify-center shrink-0 mt-0.5`}>
                              <CheckCircle2 className="w-3.5 h-3.5 text-white" />
                            </div>
                            <span className="text-sm text-gray-700 leading-relaxed">{outcome}</span>
                          </motion.div>
                        ))}
                      </div>

                      {/* Tags */}
                      <motion.div
                        className="flex flex-wrap gap-2"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.5 }}
                      >
                        {activeProject.tags.map((tag, idx) => (
                          <span
                            key={idx}
                            className={`text-xs px-3 py-1.5 rounded-full border ${colors.moduleBorder} ${colors.moduleText} font-medium`}
                          >
                            {tag}
                          </span>
                        ))}
                      </motion.div>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>

              {/* Stacked card previews behind */}
              <div className="absolute -bottom-3 left-3 right-3 h-6 rounded-b-3xl bg-gray-200/40 border border-gray-200/30 -z-10" />
              <div className="absolute -bottom-6 left-6 right-6 h-6 rounded-b-3xl bg-gray-100/40 border border-gray-200/20 -z-20" />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default OdooShowcase;
