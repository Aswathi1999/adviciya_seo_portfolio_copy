'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, ArrowLeft } from 'lucide-react';
import { websites as mockWebsites } from '@/data/mock';
import Link from 'next/link';
import useApiProjects from '@/hooks/useApiProjects';
import useTouchHover from '@/hooks/useTouchHover';
import { isPreviewBlocked } from '@/lib/previewBlocklist';
import optimizeImage from '@/lib/optimizeImage';
import useLivePreview from '@/hooks/useLivePreview';
import LivePreviewLayers from '@/components/portfolio/LivePreviewLayers';

const mapWebsite = (p) => ({
  id: p.id, name: p.title, client: p.title,
  type: p.metadata?.type || 'Website',
  url: p.externalUrl || p.metadata?.websiteUrl || '#',
  tags: Array.isArray(p.metadata?.category) ? p.metadata.category : (p.metadata?.tags || []),
  description: p.description || '',
  image: p.image || 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=1200&q=80',
});

const getCardSize = (index) => {
  const pattern = ['tall', 'short', 'medium', 'short', 'tall', 'medium', 'medium', 'tall', 'short', 'tall', 'short', 'medium'];
  return pattern[index % pattern.length];
};

const heightMap = {
  tall: 'h-[380px] sm:h-[420px]',
  medium: 'h-[320px] sm:h-[340px]',
  short: 'h-[260px] sm:h-[280px]',
};

const WebsiteCard = ({ website, index, size }) => {
  const { active: isHovered, handlers: touchHandlers, elementRef, isTouchDevice } = useTouchHover();
  const hasUrl = !!website.url && website.url !== '#';
  const preview = useLivePreview(website.url, isHovered, hasUrl, isPreviewBlocked(website.url));

  return (
    <motion.div
      className="mb-5 break-inside-avoid"
      initial={{ opacity: 0, y: 60 }}
      animate={{ opacity: 1, y: 0 }}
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
        style={{ boxShadow: '0 4px 20px rgba(0,0,0,0.06), 0 1px 3px rgba(0,0,0,0.04)' }}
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

        {/* Live preview - mounted only after a hover, and only for sites that allow embedding */}
        <LivePreviewLayers preview={preview} url={website.url} title={website.name} />

        {/* Gradient overlay - hidden when iframe is live */}
        <div className={`absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent transition-opacity duration-500 ${preview.show ? 'opacity-0' : 'opacity-100'}`} />

        {/* Glassmorphism top bar - hidden when iframe is live */}
        <div className={`absolute top-3 left-3 right-3 flex items-center justify-between z-10 transition-opacity duration-400 ${preview.show ? 'opacity-0 pointer-events-none' : 'opacity-100'}`}>
          <motion.div
            className="px-3 py-1.5 rounded-full bg-white/20 backdrop-blur-md border border-white/20 text-white text-xs font-medium"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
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

export default function WebsitesPage() {
  const { data: websites, loading } = useApiProjects('websites-digital-experiences', mockWebsites, mapWebsite);

  return (
    <div className="min-h-screen bg-white">
      {/* Header with back navigation */}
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

      <section className="pt-6 pb-24 px-4 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-white via-slate-50 to-purple-50/30" />
        <div className="absolute inset-0 opacity-[0.03]" style={{ backgroundImage: 'radial-gradient(circle at 1px 1px, rgba(0,0,0,0.15) 1px, transparent 0)', backgroundSize: '32px 32px' }} />

        <motion.div
          className="absolute top-20 right-[10%] w-72 h-72 rounded-full bg-gradient-to-br from-purple-200/40 to-pink-200/40 blur-3xl"
          animate={{ y: [0, -30, 0], x: [0, 15, 0] }}
          transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut' }}
        />
        <motion.div
          className="absolute bottom-20 left-[5%] w-96 h-96 rounded-full bg-gradient-to-br from-blue-200/30 to-indigo-200/30 blur-3xl"
          animate={{ y: [0, 20, 0], x: [0, -20, 0] }}
          transition={{ duration: 15, repeat: Infinity, ease: 'easeInOut' }}
        />

        <div className="container mx-auto relative z-10">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <motion.span
              className="inline-block text-sm font-semibold text-purple-600 uppercase tracking-widest mb-4"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2 }}
            >
              Client Websites
            </motion.span>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black mb-5 text-gray-900" style={{ lineHeight: 1.2 }}>
              Websites &{' '}
              <span className="bg-gradient-to-r from-purple-600 via-pink-500 to-rose-500 bg-clip-text text-transparent">
                Digital Experiences
              </span>
            </h1>
            <p className="text-lg text-gray-500 max-w-2xl mx-auto">
              Conversion-ready, responsive websites built to perform.
            </p>

            <motion.div
              className="mx-auto mt-8 h-1 w-20 rounded-full bg-gradient-to-r from-purple-500 to-pink-500"
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ delay: 0.4, duration: 0.6 }}
            />
          </motion.div>

          {/* All Websites - Masonry Grid */}
          {(loading || !websites) ? (
            // Compact loading shimmer — 3 short cards instead of 6 tall ones,
            // so it doesn't fill the screen on mobile while data loads.
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 max-w-5xl mx-auto">
              {[0, 1, 2].map((i) => (
                <div key={i} className="rounded-2xl bg-gray-200 animate-pulse h-[140px] sm:h-[180px]" />
              ))}
            </div>
          ) : (
            <div className="columns-1 sm:columns-2 lg:columns-3 gap-5 max-w-6xl mx-auto">
              {websites.map((website, index) => (
                <WebsiteCard
                  key={website.id}
                  website={website}
                  index={index}
                  size={getCardSize(index)}
                />
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
