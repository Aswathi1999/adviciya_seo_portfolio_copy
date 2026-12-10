'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Database, CheckCircle2, Layers, Cpu, ArrowLeft } from 'lucide-react';
import { odooProjects as mockOdooProjects } from '@/data/mock';
import { useInView } from 'react-intersection-observer';
import Link from 'next/link';
import useApiProjects from '@/hooks/useApiProjects';
import optimizeImage from '@/lib/optimizeImage';

const mapOdoo = (p) => ({
  id: p.id, name: p.title, client: p.title,
  description: p.description || '', tags: p.metadata?.tags || [],
  modules: p.metadata?.modules || [], outcomes: p.metadata?.benefits || [],
  image: p.image || 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=1200&q=80',
});

const accentColors = [
  { from: 'from-purple-600', to: 'to-pink-500', shadow: 'shadow-purple-500/20', text: 'text-purple-600', bg: 'bg-purple-100', border: 'border-purple-200', moduleBg: 'bg-purple-50', moduleText: 'text-purple-700', moduleBorder: 'border-purple-200' },
  { from: 'from-violet-600', to: 'to-fuchsia-500', shadow: 'shadow-violet-500/20', text: 'text-violet-600', bg: 'bg-violet-100', border: 'border-violet-200', moduleBg: 'bg-violet-50', moduleText: 'text-violet-700', moduleBorder: 'border-violet-200' },
  { from: 'from-fuchsia-600', to: 'to-rose-500', shadow: 'shadow-fuchsia-500/20', text: 'text-fuchsia-600', bg: 'bg-fuchsia-100', border: 'border-fuchsia-200', moduleBg: 'bg-fuchsia-50', moduleText: 'text-fuchsia-700', moduleBorder: 'border-fuchsia-200' },
  { from: 'from-pink-600', to: 'to-orange-500', shadow: 'shadow-pink-500/20', text: 'text-pink-600', bg: 'bg-pink-100', border: 'border-pink-200', moduleBg: 'bg-pink-50', moduleText: 'text-pink-700', moduleBorder: 'border-pink-200' },
];

export default function OdooPage() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.05 });
  const [hoveredId, setHoveredId] = useState(null);
  const { data: odooProjects, loading } = useApiProjects('odoo-implementation', mockOdooProjects, mapOdoo);

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <div className="sticky top-0 z-50 bg-black/90 backdrop-blur-xl border-b border-white/10">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <Link href="/" className="flex items-center gap-2 text-white/80 hover:text-white transition-colors">
              <ArrowLeft className="w-5 h-5" />
              <span className="font-medium">Back to Home</span>
            </Link>
            <Link href="/">
              <img src="/images/adviciya logo 11 1.svg" alt="Adviciya" className="h-8 w-auto" />
            </Link>
          </div>
        </div>
      </div>

      <section ref={ref} className="pt-6 pb-24 px-4 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-purple-50/70 via-white to-pink-50/50" />

        <motion.div
          className="absolute top-20 right-[10%] w-80 h-80 rounded-full bg-purple-200/30 blur-3xl"
          animate={{ y: [0, -35, 0], x: [0, 20, 0] }}
          transition={{ duration: 20, repeat: Infinity, ease: 'easeInOut' }}
        />
        <motion.div
          className="absolute bottom-10 left-[8%] w-96 h-96 rounded-full bg-pink-200/25 blur-3xl"
          animate={{ y: [0, 25, 0], x: [0, -18, 0] }}
          transition={{ duration: 24, repeat: Infinity, ease: 'easeInOut' }}
        />

        <div className="absolute inset-0 opacity-[0.02]" style={{
          backgroundImage: 'radial-gradient(circle, #9333ea 1px, transparent 1px)',
          backgroundSize: '30px 30px'
        }} />

        <div className="container mx-auto relative z-10 max-w-7xl">
          {/* Header */}
          <motion.div
            className="text-center mb-20"
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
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

            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-black mb-6 text-gray-900 leading-tight">
              Odoo{' '}
              <span className="bg-gradient-to-r from-purple-600 via-pink-500 to-rose-500 bg-clip-text text-transparent">
                Implementation
              </span>
            </h1>
            <p className="text-xl text-gray-500 max-w-3xl mx-auto">
              Comprehensive Odoo ERP solutions - development, customization, implementation, and ongoing support.
            </p>

            <motion.div
              className="mx-auto mt-8 h-1 w-20 rounded-full bg-gradient-to-r from-purple-500 to-pink-500"
              initial={{ scaleX: 0 }}
              animate={inView ? { scaleX: 1 } : {}}
              transition={{ delay: 0.4, duration: 0.6 }}
            />
          </motion.div>

          {/* All Cards. Loading state shows compact 3-card placeholder. */}
          {(loading || !odooProjects) ? (
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 max-w-5xl mx-auto">
              {[0, 1, 2].map((i) => (
                <div key={i} className="rounded-2xl bg-gray-200 animate-pulse h-[140px] sm:h-[180px]" />
              ))}
            </div>
          ) : (
          <div className="grid md:grid-cols-2 gap-7 max-w-6xl mx-auto">
            {odooProjects.map((project, index) => {
              const colors = accentColors[index % accentColors.length];
              const isHovered = hoveredId === project.id;

              return (
                <motion.div
                  key={project.id}
                  className="group"
                  initial={{ opacity: 0, y: 50, scale: 0.96 }}
                  animate={inView ? { opacity: 1, y: 0, scale: 1 } : {}}
                  transition={{ delay: 0.15 + index * 0.12, duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
                  onMouseEnter={() => setHoveredId(project.id)}
                  onMouseLeave={() => setHoveredId(null)}
                >
                  <motion.div
                    className="h-full relative rounded-3xl overflow-hidden"
                    whileHover={{ y: -8, scale: 1.01 }}
                    transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                  >
                    <div className="absolute inset-0">
                      <img {...optimizeImage(project.image, "(min-width: 768px) 576px, 100vw")} decoding="async" alt="" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" loading="lazy" />
                      <div className="absolute inset-0 bg-white/[0.88] backdrop-blur-[2px] transition-all duration-500 group-hover:bg-white/[0.92]" />
                    </div>

                    <div className={`absolute inset-0 rounded-3xl border-2 transition-all duration-500 ${isHovered ? 'border-purple-300/60' : 'border-gray-200/60'}`} />

                    <motion.div
                      className={`absolute top-0 left-0 right-0 h-1 bg-gradient-to-r ${colors.from} ${colors.to}`}
                      initial={{ scaleX: 0 }}
                      animate={{ scaleX: isHovered ? 1 : 0 }}
                      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                      style={{ transformOrigin: 'left' }}
                    />

                    <div className="relative z-10 p-7 sm:p-8">
                      <div className="flex items-start justify-between mb-5">
                        <motion.div
                          className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${colors.from} ${colors.to} flex items-center justify-center shadow-xl ${colors.shadow}`}
                          animate={isHovered ? { rotate: [0, -5, 5, 0], scale: 1.08 } : { rotate: 0, scale: 1 }}
                          transition={{ duration: 0.5 }}
                        >
                          <Database className="w-7 h-7 text-white" />
                        </motion.div>

                        <span className={`text-xs font-bold uppercase tracking-wider px-3 py-1.5 rounded-full ${colors.bg} ${colors.text} ${colors.border} border`}>
                          {project.client}
                        </span>
                      </div>

                      <h3 className={`text-2xl font-bold mb-3 text-gray-900 transition-colors duration-300 ${isHovered ? colors.text : ''}`}>
                        {project.name}
                      </h3>

                      <p className="text-gray-500 mb-5 leading-relaxed text-sm">{project.description}</p>

                      <div className="mb-5">
                        <div className="flex items-center gap-1.5 mb-2.5">
                          <Cpu className={`w-3.5 h-3.5 ${colors.text}`} />
                          <p className="text-xs font-bold text-gray-700 uppercase tracking-wider">Modules</p>
                        </div>
                        <div className="flex flex-wrap gap-2">
                          {project.modules.map((module, idx) => (
                            <motion.span
                              key={idx}
                              className={`text-xs px-3 py-1.5 rounded-lg font-semibold ${colors.moduleBg} ${colors.moduleText} border ${colors.moduleBorder}`}
                              initial={{ opacity: 0, scale: 0.8 }}
                              animate={inView ? { opacity: 1, scale: 1 } : {}}
                              transition={{ delay: 0.3 + index * 0.1 + idx * 0.05 }}
                            >
                              {module}
                            </motion.span>
                          ))}
                        </div>
                      </div>

                      <div className="space-y-3 mb-5">
                        {project.outcomes.map((outcome, idx) => (
                          <motion.div
                            key={idx}
                            className="flex items-start gap-3"
                            initial={{ opacity: 0, x: -15 }}
                            animate={inView ? { opacity: 1, x: 0 } : {}}
                            transition={{ delay: 0.4 + index * 0.1 + idx * 0.08 }}
                          >
                            <div className={`w-6 h-6 rounded-full bg-gradient-to-br ${colors.from} ${colors.to} flex items-center justify-center shrink-0 mt-0.5`}>
                              <CheckCircle2 className="w-3.5 h-3.5 text-white" />
                            </div>
                            <span className="text-sm text-gray-700 leading-relaxed">{outcome}</span>
                          </motion.div>
                        ))}
                      </div>

                      <div className="flex flex-wrap gap-1.5">
                        {project.tags.map((tag, idx) => (
                          <span key={idx} className="text-xs px-3 py-1 rounded-full border border-gray-200 text-gray-600 font-medium hover:border-purple-300 hover:text-purple-600 transition-colors duration-200">
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>

                    <motion.div
                      className={`absolute bottom-0 left-0 right-0 h-20 bg-gradient-to-t ${colors.from} ${colors.to} opacity-0 pointer-events-none`}
                      animate={{ opacity: isHovered ? 0.04 : 0 }}
                      transition={{ duration: 0.4 }}
                    />
                  </motion.div>
                </motion.div>
              );
            })}
          </div>
          )}
        </div>
      </section>
    </div>
  );
}
