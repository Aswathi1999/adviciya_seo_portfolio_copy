'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Smartphone, ArrowRight, Wifi, Battery, Signal } from 'lucide-react';
import { apps as defaultApps } from '../../data/mock';
import { Button } from '../ui/button';
import { useInView } from 'react-intersection-observer';
import Link from 'next/link';
import optimizeImage from '@/lib/optimizeImage';

const INITIAL_COUNT = 3;

const AppsSkeleton = () => (
  <section className="pt-6 pb-4 px-4 relative overflow-hidden" id="apps-section">
    <div className="absolute inset-0 bg-gradient-to-br from-cyan-50/60 via-white to-blue-50/40" />
    <div className="container mx-auto relative z-10">
      <div className="text-center mb-5">
        <div className="h-3 w-20 bg-gray-200 rounded animate-pulse mx-auto mb-2" />
        <div className="h-6 w-56 bg-gray-200 rounded animate-pulse mx-auto mb-2" />
        <div className="h-3 w-72 max-w-[80%] bg-gray-200 rounded animate-pulse mx-auto" />
      </div>
      {/* Compact placeholder — short cards instead of 520px phone-frame mocks. */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 max-w-5xl mx-auto">
        {[0, 1, 2].map((i) => (
          <div key={i} className="rounded-2xl bg-gray-200 animate-pulse h-[140px] sm:h-[180px]" />
        ))}
      </div>
    </div>
  </section>
);

const AppsShowcase = ({ apps: appsProp, loading }) => {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.05 });

  if (loading || !appsProp) return <AppsSkeleton />;

  const allApps = appsProp;
  const visibleApps = allApps.slice(0, INITIAL_COUNT);

  return (
    <section ref={ref} className="pt-6 pb-6 px-4 relative overflow-hidden" id="apps-section">
      {/* Light gradient background */}
      <div className="absolute inset-0 bg-gradient-to-br from-cyan-50/60 via-white to-blue-50/40" />

      {/* Floating glow orbs - CSS animations instead of Framer Motion */}
      <div className="absolute top-10 left-[15%] w-80 h-80 rounded-full bg-cyan-200/30 blur-3xl animate-float-slow" />
      <div className="absolute bottom-20 right-[10%] w-96 h-96 rounded-full bg-blue-200/25 blur-3xl animate-float-slow-reverse" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full bg-violet-100/20 blur-3xl animate-float-slow-center" />

      {/* Dot pattern */}
      <div className="absolute inset-0 opacity-[0.025]" style={{
        backgroundImage: 'radial-gradient(circle, #06b6d4 1px, transparent 1px)',
        backgroundSize: '28px 28px'
      }} />

      <div className="container mx-auto relative z-10 max-w-7xl">
        {/* Section Header */}
        <motion.div
          className="text-center mb-6"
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
            
          </motion.div>

          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-black mb-0  text-gray-900" style={{ lineHeight: 1.15 }}>
            Apps &{' '}
            <span className="bg-gradient-to-r from-cyan-500 to-blue-600 bg-clip-text text-transparent">
              Product Experiences
            </span>
          </h2>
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

        {/* Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 max-w-6xl mx-auto justify-items-center">
          {visibleApps.map((app, index) => (
            <motion.div
              key={app.id}
              className="group cursor-pointer w-full max-w-[320px] lg:max-w-[320px]"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              whileTap={{
                x: [0, -15, 12, -10, 8, -5, 3, 0],
                transition: { duration: 0.5, ease: 'easeInOut' }
              }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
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
                      {/* Notch / Dynamic Island */}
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
                      {/* Gradient overlay for text readability */}
                      <div className="absolute inset-0 bg-gradient-to-t from-gray-950 via-gray-950/90 to-transparent" />

                      {/* Content overlay at bottom of screen */}
                      <div className="absolute bottom-0 left-0 right-0 p-5">
                        {/* App icon + name */}
                        <div className="flex items-center gap-3 mb-3">
                          <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-cyan-500 to-blue-500 flex items-center justify-center shadow-lg shadow-cyan-500/30 shrink-0">
                            <Smartphone className="w-5 h-5 text-white" />
                          </div>
                          <div>
                            <h3 className="text-lg font-bold text-white leading-tight group-hover:text-cyan-400 transition-colors duration-300">
                              {app.name}
                            </h3>
                          </div>
                        </div>

                        <p className="text-sm text-white/50 leading-relaxed line-clamp-2 mb-4">
                          {app.description}
                        </p>

                        {/* Platform badges */}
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

                  {/* Side buttons (volume + power) */}
                  <div className="absolute left-[-2px] top-28 lg:top-32 w-[3px] h-7 lg:h-8 bg-gray-700 rounded-l-sm" />
                  <div className="absolute left-[-2px] top-40 lg:top-48 w-[3px] h-12 lg:h-16 bg-gray-700 rounded-l-sm" />
                  <div className="absolute left-[-2px] top-56 lg:top-68 w-[3px] h-12 lg:h-16 bg-gray-700 rounded-l-sm" />
                  <div className="absolute right-[-2px] top-40 lg:top-48 w-[3px] h-16 lg:h-20 bg-gray-700 rounded-r-sm" />
                </div>

              </motion.div>
            </motion.div>
          ))}
        </div>

        {/* View More button */}
        {allApps.length > INITIAL_COUNT && (
          <motion.div
            className="text-center mt-6"
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.6 }}
          >
            <Button
              variant="outline"
              size="lg"
              className="border border-gray-700 text-white/80 hover:text-white px-8 py-4 rounded-xl font-medium text-sm group transition-all duration-300 overflow-hidden hover:border-cyan-500/30 hover:shadow-lg hover:shadow-cyan-500/10 bg-gray-900 relative"
              asChild
            >
              <Link href="/apps">
                <span className="absolute inset-0 bg-gradient-to-r from-cyan-500/10 to-blue-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <span className="relative flex items-center">
                  View More
                  <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </span>
              </Link>
            </Button>
          </motion.div>
        )}
      </div>
    </section>
  );
};

export default AppsShowcase;
