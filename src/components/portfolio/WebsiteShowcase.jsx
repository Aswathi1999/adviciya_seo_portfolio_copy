'use client';

import React, { useState, useCallback, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, ArrowRight } from 'lucide-react';
import useTouchHover from '../../hooks/useTouchHover';
import { websites as defaultWebsites } from '../../data/mock';
import { Button } from '../ui/button';
import Link from 'next/link';
import { isPreviewBlocked } from '../../lib/previewBlocklist';
import useLivePreview from '../../hooks/useLivePreview';
import LivePreviewLayers from './LivePreviewLayers';
import optimizeImage from '@/lib/optimizeImage';

const INITIAL_COUNT = 6;

const getCardSize = (index) => {
  const pattern = [
    'tall', 'short', 'medium', 'short', 'tall', 'medium',
    'medium', 'tall', 'short', 'tall', 'short', 'medium',
  ];
  return pattern[index % pattern.length];
};

const heightMap = {
  tall: 'h-[380px] sm:h-[420px]',
  medium: 'h-[320px] sm:h-[340px]',
  short: 'h-[260px] sm:h-[280px]',
};

/* ── Website Card with live iframe preview on hover ── */
const WebsiteCard = ({ website, index, size }) => {
  const { active: isHovered, handlers: touchHandlers, elementRef, isTouchDevice } = useTouchHover();
  const previewBlocked = isPreviewBlocked(website.url);
  const preview = useLivePreview(website.url, isHovered, true, previewBlocked);

  return (
    <motion.div
      className="mb-5 break-inside-avoid"
      initial={{ opacity: 0, y: 60 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-30px' }}
      transition={{
        delay: (index % 3) * 0.12,
        duration: 0.7,
        ease: [0.22, 1, 0.36, 1],
      }}
    >
      <motion.div
        ref={elementRef}
        className={`relative group cursor-pointer rounded-2xl overflow-hidden ${heightMap[size]}`}
        whileHover={{ y: -8, scale: 1.02 }}
        transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
        onClick={() => { if (!isTouchDevice || isHovered) window.open(website.url, '_blank'); }}
        {...touchHandlers}
        style={{
          boxShadow: '0 4px 20px rgba(0,0,0,0.06), 0 1px 3px rgba(0,0,0,0.04)',
        }}
      >
        {/* Background image (default view) */}
        <div className={`absolute inset-0 transition-opacity duration-500 ${preview.show ? 'opacity-0' : 'opacity-100'}`}>
          <img
            {...optimizeImage(website.image, "(min-width: 1024px) 400px, (min-width: 640px) 50vw, 100vw")}
            decoding="async"
            alt={website.name}
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
          />
        </div>

        {/* Lazy iframe — mounts when card enters viewport, stays mounted for instant re-hover */}
        <LivePreviewLayers preview={preview} url={website.url} title={website.name} />

        {/* Gradient overlay - hidden when iframe is live */}
        <div className={`absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent transition-opacity duration-500 ${preview.show ? 'opacity-0' : 'opacity-100 group-hover:from-black/90 group-hover:via-black/50'}`} />

        {/* Glassmorphism top bar - hidden when iframe is live */}
        <div className={`absolute top-3 left-3 right-3 flex items-center justify-between z-10 transition-opacity duration-400 ${preview.show ? 'opacity-0 pointer-events-none' : 'opacity-100'}`}>
          <motion.div
            className="px-3 py-1.5 rounded-full bg-white/20 backdrop-blur-md border border-white/20 text-white text-xs font-medium"
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 + (index % 3) * 0.1 }}
          >
            {website.type}
          </motion.div>
          <motion.a
            href={website.url}
            target="_blank"
            rel="noopener noreferrer"
            className="w-9 h-9 rounded-full bg-white/20 backdrop-blur-md border border-white/20 flex items-center justify-center text-white transition-all duration-300 hover:bg-white/40 z-10"
            onClick={(e) => e.stopPropagation()}
            whileHover={{ scale: 1.1, rotate: 5 }}
          >
            <ArrowUpRight className="w-4 h-4" />
          </motion.a>
        </div>

        {/* Content at bottom - hidden when iframe is live */}
        <div className={`absolute bottom-0 left-0 right-0 p-5 z-10 transition-opacity duration-400 ${preview.show ? 'opacity-0 pointer-events-none' : 'opacity-100'}`}>
          <h3 className="text-xl sm:text-2xl font-bold text-white mb-1">
            {website.name}
          </h3>
          <p className="text-white/60 text-sm mb-3">{website.client}</p>

          {/* Tags */}
          <div className="flex flex-wrap gap-1.5">
            {website.tags.map((tag, idx) => (
              <span
                key={idx}
                className="text-xs px-2.5 py-1 rounded-full bg-white/15 backdrop-blur-sm text-white/80 border border-white/10"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>

        {/* Hover border glow */}
        <div className={`absolute inset-0 rounded-2xl border-2 transition-all duration-500 pointer-events-none ${preview.show ? 'border-purple-400/50' : 'border-transparent'}`} />
      </motion.div>
    </motion.div>
  );
};

const WebsitesSkeleton = () => (
  <section className="py-6 pb-3 px-4 relative overflow-hidden" id="websites-section">
    <div className="absolute inset-0 bg-gradient-to-br from-white via-slate-50 to-purple-50/30" />
    <div className="container mx-auto relative z-10">
      <div className="text-center mb-5">
        <div className="h-3 w-20 bg-gray-200 rounded animate-pulse mx-auto mb-2" />
        <div className="h-6 w-56 bg-gray-200 rounded animate-pulse mx-auto mb-2" />
        <div className="h-3 w-72 max-w-[80%] bg-gray-200 rounded animate-pulse mx-auto" />
      </div>
      {/* Compact placeholder: 3 short cards on mobile (1 col), 3 on tablet+ (3 cols).
          Replaces the previous 6-card / up-to-380px version that filled the screen. */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 max-w-5xl mx-auto">
        {[0, 1, 2].map((i) => (
          <div key={i} className="rounded-2xl bg-gray-200 animate-pulse h-[140px] sm:h-[180px]" />
        ))}
      </div>
    </div>
  </section>
);

const WebsiteShowcase = ({ websites: websitesProp, loading }) => {
  if (loading || !websitesProp) return <WebsitesSkeleton />;

  const allWebsites = websitesProp;
  const visibleWebsites = allWebsites.slice(0, INITIAL_COUNT);

  return (
    <section className="py-10 pb-4 px-4 relative overflow-hidden" id="websites-section">
      {/* Light background with subtle texture */}
      <div className="absolute inset-0 bg-gradient-to-br from-white via-slate-50 to-purple-50/30" />
      <div className="absolute inset-0 opacity-[0.03]" style={{ backgroundImage: 'radial-gradient(circle at 1px 1px, rgba(0,0,0,0.15) 1px, transparent 0)', backgroundSize: '32px 32px' }} />

      {/* Decorative floating shapes */}
      <div className="absolute top-20 right-[10%] w-72 h-72 rounded-full bg-gradient-to-br from-purple-200/40 to-pink-200/40 blur-3xl animate-float-slow" />
      <div className="absolute bottom-20 left-[5%] w-96 h-96 rounded-full bg-gradient-to-br from-blue-200/30 to-indigo-200/30 blur-3xl animate-float-slow-reverse" />

      <div className="container mx-auto relative z-10">
        {/* Section Header */}
        <motion.div
          className="text-center mb-8"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <motion.span
            className="inline-block text-sm font-semibold text-purple-600 uppercase tracking-widest mb-4"
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            Client Websites
          </motion.span>
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-black mb-0 text-gray-900" style={{ lineHeight: 1.2 }}>
            Websites &{' '}
            <span className="bg-gradient-to-r from-purple-600 via-pink-500 to-rose-500 bg-clip-text text-transparent">
              Digital Experiences
            </span>
          </h2>
          <p className="text-lg text-gray-500 max-w-2xl mx-auto">
            Conversion-ready, responsive websites built to perform.
          </p>

          <motion.div
            className="mx-auto mt-8 h-1 w-20 rounded-full bg-gradient-to-r from-purple-500 to-pink-500"
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4, duration: 0.6 }}
          />
        </motion.div>

        {/* Masonry Grid */}
        <div className="columns-1 sm:columns-2 lg:columns-3 gap-5 max-w-6xl mx-auto">
          {visibleWebsites.map((website, index) => (
            <WebsiteCard
              key={website.id}
              website={website}
              index={index}
              size={getCardSize(index)}
            />
          ))}
        </div>

        {/* View More */}
        {allWebsites.length > INITIAL_COUNT && (
          <motion.div
            className="text-center mt-2 sm:mt-4 mb-6 relative z-20"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
          >
            <Button
              variant="outline"
              size="lg"
              className="border-2 border-purple-500 text-purple-600 hover:bg-purple-50 hover:text-purple-700 px-8 py-4 rounded-xl font-semibold text-base group"
              asChild
            >
              <Link href="/websites">
                View More
                <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Link>
            </Button>
          </motion.div>
        )}
      </div>
    </section>
  );
};

export default WebsiteShowcase;
