'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Smartphone, ArrowLeft, Sparkles, Wifi, Battery, Signal } from 'lucide-react';
import { apps as mockApps } from '@/data/mock';
import { useInView } from 'react-intersection-observer';
import Link from 'next/link';
import useApiProjects from '@/hooks/useApiProjects';
import optimizeImage from '@/lib/optimizeImage';

const mapApp = (p) => ({
  id: p.id, name: p.title, description: p.description || '',
  platforms: p.metadata?.platforms || [], tags: p.metadata?.categories || p.metadata?.tags || [],
  image: p.image || 'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=1200&q=80',
});

export default function AppsPage() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.05 });
  const { data: apps, loading } = useApiProjects('apps', mockApps, mapApp);

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <div className="sticky top-0 z-50 bg-black/90 backdrop-blur-xl border-b border-white/10">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <Link
              href="/"
              className="flex items-center gap-2 text-white/80 hover:text-white transition-colors"
            >
              <ArrowLeft className="w-5 h-5" />
              <span className="font-medium">Back to Home</span>
            </Link>
            <Link href="/">
              <img
                src="/images/adviciya logo 11 1.svg"
                alt="Adviciya"
                className="h-8 w-auto"
              />
            </Link>
          </div>
        </div>
      </div>

      <section ref={ref} className="pt-6 pb-24 px-4 relative overflow-hidden">
        {/* Light gradient background */}
        <div className="absolute inset-0 bg-gradient-to-br from-cyan-50/60 via-white to-blue-50/40" />

        {/* Floating orbs */}
        <motion.div
          className="absolute top-10 left-[15%] w-80 h-80 rounded-full bg-cyan-200/30 blur-3xl"
          animate={{ y: [0, -40, 0], x: [0, 20, 0] }}
          transition={{ duration: 18, repeat: Infinity, ease: 'easeInOut' }}
        />
        <motion.div
          className="absolute bottom-20 right-[10%] w-96 h-96 rounded-full bg-blue-200/25 blur-3xl"
          animate={{ y: [0, 30, 0], x: [0, -25, 0] }}
          transition={{ duration: 22, repeat: Infinity, ease: 'easeInOut' }}
        />
        <motion.div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full bg-violet-100/20 blur-3xl"
          animate={{ scale: [1, 1.2, 1], rotate: [0, 10, 0] }}
          transition={{ duration: 25, repeat: Infinity, ease: 'easeInOut' }}
        />

        {/* Dot pattern */}
        <div className="absolute inset-0 opacity-[0.025]" style={{
          backgroundImage: 'radial-gradient(circle, #06b6d4 1px, transparent 1px)',
          backgroundSize: '28px 28px'
        }} />

        <div className="container mx-auto relative z-10 max-w-7xl">
          {/* Page Header */}
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7 }}
          >
            <motion.div
              className="inline-flex items-center gap-2 mb-4"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={inView ? { opacity: 1, scale: 1 } : {}}
              transition={{ delay: 0.2 }}
            >
              <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-cyan-500 to-blue-500 flex items-center justify-center shadow-lg shadow-cyan-500/25">
                <Sparkles className="w-3.5 h-3.5 text-white" />
              </div>
              <span className="text-sm font-bold text-cyan-600 uppercase tracking-[0.2em]">
                Mobile Solutions
              </span>
            </motion.div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black mb-5 text-gray-900" style={{ lineHeight: 1.15 }}>
              Apps &{' '}
              <span className="bg-gradient-to-r from-cyan-500 to-blue-600 bg-clip-text text-transparent">
                Product Experiences
              </span>
            </h1>
            <p className="text-lg text-gray-500 max-w-2xl mx-auto">
              Mobile and app experiences built to scale.
            </p>

            <motion.div
              className="mx-auto mt-8 h-1 w-20 rounded-full bg-gradient-to-r from-cyan-500 to-blue-500"
              initial={{ scaleX: 0 }}
              animate={inView ? { scaleX: 1 } : {}}
              transition={{ delay: 0.4, duration: 0.6 }}
            />
          </motion.div>

          {/* All Apps Grid — Phone Cards.
              Loading state uses compact 3-card placeholder; the real grid
              renders once data arrives. */}
          {(loading || !apps) ? (
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 max-w-5xl mx-auto">
              {[0, 1, 2].map((i) => (
                <div key={i} className="rounded-2xl bg-gray-200 animate-pulse h-[140px] sm:h-[180px]" />
              ))}
            </div>
          ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 max-w-6xl mx-auto justify-items-center">
            {apps.map((app, index) => (
              <motion.div
                key={app.id}
                className="group cursor-pointer w-full max-w-[320px] lg:max-w-[320px]"
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.15 }}
                style={{ willChange: 'transform', backfaceVisibility: 'hidden', WebkitBackfaceVisibility: 'hidden' }}
              >
                <motion.div
                  whileHover={{ y: -10, scale: 1.03 }}
                  transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                  style={{ willChange: 'transform', backfaceVisibility: 'hidden', WebkitBackfaceVisibility: 'hidden' }}
                >
                  {/* Phone frame */}
                  <div className="relative rounded-[2.5rem] lg:rounded-[3rem] bg-gray-900 p-[3px] shadow-2xl shadow-black/30">
                    {/* Inner bezel */}
                    <div className="rounded-[2.3rem] lg:rounded-[2.8rem] bg-gray-950 overflow-hidden relative">

                      {/* Status bar */}
                      <div className="relative z-20 flex items-center justify-between px-7 pt-4 pb-2">
                        <span className="text-[11px] text-white/60 font-semibold">9:41</span>
                        {/* Dynamic Island */}
                        <div className="absolute left-1/2 -translate-x-1/2 top-2.5 w-24 h-6 bg-black rounded-full" />
                        <div className="flex items-center gap-1.5">
                          <Signal className="w-3 h-3 text-white/60" />
                          <Wifi className="w-3 h-3 text-white/60" />
                          <Battery className="w-3.5 h-3 text-white/60" />
                        </div>
                      </div>

                      {/* App screenshot area */}
                      <div className="relative h-[360px] lg:h-[460px] overflow-hidden">
                        <img
                          {...optimizeImage(app.image, "320px")}
                          decoding="async"
                          alt={app.name}
                          className="w-full h-full object-cover"
                          loading="lazy"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-gray-950 via-gray-950/90 to-transparent" />

                        {/* Content overlay */}
                        <div className="absolute bottom-0 left-0 right-0 p-5">
                          <div className="flex items-center gap-3 mb-3">
                            <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-cyan-500 to-blue-500 flex items-center justify-center shadow-lg shadow-cyan-500/30 shrink-0">
                              <Smartphone className="w-5 h-5 text-white" />
                            </div>
                            <h3 className="text-lg font-bold text-white leading-tight group-hover:text-cyan-400 transition-colors duration-300">
                              {app.name}
                            </h3>
                          </div>

                          <p className="text-sm text-white/50 leading-relaxed line-clamp-2 mb-4">
                            {app.description}
                          </p>

                          <div className="flex flex-wrap gap-1.5">
                            {app.platforms.map((platform, idx) => (
                              <span
                                key={idx}
                                className="text-xs px-2.5 py-1 rounded-full bg-cyan-500/25 text-cyan-300 font-medium"
                              >
                                {platform}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>

                      {/* Bottom area — tags + home indicator */}
                      <div className="px-5 pt-4 pb-3 bg-gray-950">
                        <div className="flex flex-wrap gap-1.5 mb-4">
                          {app.tags.map((tag, idx) => (
                            <span
                              key={idx}
                              className="text-xs px-2.5 py-1 rounded-full border border-white/10 text-white/40 font-medium"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>

                        {/* Home indicator bar */}
                        <div className="flex justify-center pb-1">
                          <div className="w-32 h-1.5 rounded-full bg-white/20" />
                        </div>
                      </div>
                    </div>

                    {/* Side buttons */}
                    <div className="absolute left-0 top-28 lg:top-32 w-[3px] h-7 lg:h-8 bg-gray-800 rounded-l-sm" />
                    <div className="absolute left-0 top-40 lg:top-48 w-[3px] h-12 lg:h-16 bg-gray-800 rounded-l-sm" />
                    <div className="absolute left-0 top-56 lg:top-64 w-[3px] h-12 lg:h-16 bg-gray-800 rounded-l-sm" />
                    <div className="absolute right-0 top-40 lg:top-48 w-[3px] h-16 lg:h-20 bg-gray-800 rounded-r-sm" />
                  </div>

                </motion.div>
              </motion.div>
            ))}
          </div>
          )}
        </div>
      </section>
    </div>
  );
}
