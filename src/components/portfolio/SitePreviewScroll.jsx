'use client';

import React, { useMemo } from 'react';
import { motion } from 'framer-motion';
import optimizeImage from '@/lib/optimizeImage';

// Resolve the best available image for a project across different data shapes
function resolveImage(item) {
  return item.image
    || item.thumbnail
    || (item.performanceImages?.length ? item.performanceImages[0] : null)
    || (item.resultsImages?.length ? item.resultsImages[0] : null)
    || null;
}

// Collect only website items for the hero scroll
function buildPreviewItems(portfolioData) {
  const items = [];
  const list = portfolioData['websites'];
  if (list?.length) {
    for (const item of list) {
      const src = resolveImage(item);
      if (src) items.push({ src, label: item.name, category: 'Websites' });
    }
  }
  return items;
}

const SitePreviewScroll = ({ portfolioData, loading }) => {
  const previewItems = useMemo(() => buildPreviewItems(portfolioData || {}), [portfolioData]);

  // Don't render while API is loading or if no data
  if (loading || !previewItems.length) return null;

  // Duplicate for seamless infinite loop
  const allItems = [...previewItems, ...previewItems];

  // Scale scroll duration to item count — ~3.5s per image
  const scrollDuration = Math.max(30, previewItems.length * 3.5);

  return (
    <motion.div
      className="relative w-full max-w-[420px] mx-auto"
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.3, duration: 1, ease: [0.22, 1, 0.36, 1] }}
    >
      {/* Soft glow that matches hero gradient — blends into background */}
      <div className="absolute -inset-10 bg-gradient-to-br from-blue-500/10 via-purple-500/5 to-transparent rounded-full blur-3xl pointer-events-none" />

      {/* Main container — no hard border, transparent, blends with hero */}
      <div className="relative rounded-2xl overflow-hidden"
        style={{
          maskImage: 'linear-gradient(to bottom, transparent 0%, black 8%, black 88%, transparent 100%)',
          WebkitMaskImage: 'linear-gradient(to bottom, transparent 0%, black 8%, black 88%, transparent 100%)',
        }}
      >
        {/* Very subtle frosted edge — not a hard border */}
        <div className="absolute inset-0 rounded-2xl border border-white/[0.06] pointer-events-none z-20" />

        {/* Scrolling content area */}
        <div className="relative h-[480px] overflow-hidden">
          {/* Scrolling image strip — duration scales with project count */}
          <div
            style={{ animation: `site-preview-scroll ${scrollDuration}s linear infinite` }}
          >
            {allItems.map((item, i) => (
              <div key={i} className="relative h-[260px]">
                <img
                  {...optimizeImage(item.src, "420px")}
                  decoding="async"
                  alt={item.label}
                  className="w-full h-full object-cover opacity-80"
                  loading="lazy"
                />
                {/* Subtle label — not a heavy overlay */}
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/50 via-black/20 to-transparent px-4 py-3 flex items-end justify-between">
                  <span className="text-xs font-medium text-white/80">{item.label}</span>
                  <span className="text-[9px] font-medium text-white/40 bg-white/[0.08] backdrop-blur-sm px-1.5 py-0.5 rounded-full">{item.category}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default SitePreviewScroll;
