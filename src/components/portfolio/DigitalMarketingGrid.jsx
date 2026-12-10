'use client';

import React, { useState, useEffect, useCallback } from 'react';
import useTouchHover from '@/hooks/useTouchHover';
import SafeHtml from './SafeHtml';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { RefreshCw } from 'lucide-react';
import { getDigitalMarketingItems } from '@/lib/api';
import { DM_SITE_BASE_PATH, DM_PAGE_SIZE_SITE } from '@/lib/digitalMarketingConstants';

const accentColors = [
  'from-orange-500 to-amber-500',
  'from-blue-500 to-cyan-500',
  'from-violet-500 to-purple-500',
  'from-emerald-500 to-teal-500',
  'from-rose-500 to-pink-500',
];

const FALLBACK_IMG = 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=600&q=80';

const ItemCard = ({ item, category, index }) => {
  const { active: hovered, handlers: touchHandlers, elementRef, isTouchDevice } = useTouchHover();
  const gradient = accentColors[index % accentColors.length];
  // Same behaviour as the Case Study card: the hover preview holds the full description and is
  // only mounted on first hover, then kept mounted so fading back out is smooth.
  const [previewReady, setPreviewReady] = useState(false);
  useEffect(() => {
    if (hovered) setPreviewReady(true);
  }, [hovered]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: Math.min(index, 8) * 0.05, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
    >
      <Link
        href={`${DM_SITE_BASE_PATH}/${category.slug}/${item.slug}`}
        className="block"
        ref={elementRef}
        onClick={(e) => {
          if (isTouchDevice && !hovered) e.preventDefault();
        }}
        {...touchHandlers}
      >
        <div className="group relative h-[370px] overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-md transition-all duration-500 hover:shadow-xl">
          <div className="relative h-[240px] overflow-hidden">
            <img
              src={item.image || FALLBACK_IMG}
              alt={item.title}
              loading="lazy"
              decoding="async"
              className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
            <div className={`absolute bottom-0 left-0 right-0 h-[3px] bg-gradient-to-r ${gradient}`} />

            {/* Hover: readable auto-scrolling preview of the description */}
            <div className={`absolute inset-0 overflow-hidden bg-white transition-opacity duration-300 ${hovered ? 'opacity-100' : 'pointer-events-none opacity-0'}`}>
              <div className={`p-4 ${hovered ? 'animate-case-study-scroll' : ''}`} style={{ animationPlayState: hovered ? 'running' : 'paused' }}>
                {(hovered || previewReady) && (
                  <>
                    <div className="mb-3 rounded-lg bg-gradient-to-r from-orange-500 to-amber-500 p-3">
                      <p className="mb-0.5 text-[8px] font-bold uppercase tracking-widest text-white/70">{category.label}</p>
                      <h4 className="text-sm font-black leading-tight text-white">{item.title}</h4>
                      <p className="mt-0.5 text-[11px] text-white/80">
                        {item.industry}
                        {item.industry && item.websiteType && ' · '}
                        {item.websiteType}
                      </p>
                    </div>
                    <div className="mb-2 flex flex-wrap gap-1">
                      {(item.services || []).map((s) => (
                        <span key={s} className="rounded border border-orange-200 bg-orange-50 px-1.5 py-0.5 text-[10px] font-medium text-orange-700">
                          {s}
                        </span>
                      ))}
                    </div>
                    <SafeHtml html={item.description} className="dm-prose-sm" />
                  </>
                )}
              </div>
            </div>
          </div>

          <div className="flex h-[130px] flex-col justify-center gap-1.5 p-4">
            <h3 className="line-clamp-2 text-base font-black leading-snug text-gray-900 transition-colors duration-300 group-hover:text-orange-700">
              {item.title}
            </h3>
            <p className="line-clamp-1 text-xs text-gray-500">
              <span className="font-semibold text-gray-700">{item.industry}</span>
              {item.industry && item.websiteType && ' · '}
              {item.websiteType}
            </p>
            <div className="flex max-h-[22px] flex-wrap gap-1.5 overflow-hidden">
              {(item.services || []).map((s) => (
                <span key={s} className="rounded-md border border-orange-200 bg-orange-50 px-2 py-0.5 text-[11px] font-medium text-orange-700">
                  {s}
                </span>
              ))}
            </div>
          </div>
        </div>
      </Link>
    </motion.div>
  );
};

const Skeleton = () => (
  <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
    {[0, 1, 2].map((i) => (
      <div key={i} className="h-[370px] animate-pulse rounded-2xl bg-gray-200" />
    ))}
  </div>
);

// Shows items of one category with loading / empty / error states and "Load more".
// `preview` (home page): fetch only `previewCount` items and hide "Load more".
export default function DigitalMarketingGrid({ category, preview = false, previewCount = 3 }) {
  const [items, setItems] = useState([]);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(true);
  const [loadingMore, setLoadingMore] = useState(false);
  const [error, setError] = useState(false);

  const load = useCallback(
    async (p, append) => {
      append ? setLoadingMore(true) : setLoading(true);
      setError(false);
      try {
        const res = await getDigitalMarketingItems({ category: category.value, page: p, limit: preview ? previewCount : DM_PAGE_SIZE_SITE });
        setItems((prev) => (append ? [...prev, ...res.items] : res.items));
        setPage(p);
        setTotalPages(res.totalPages);
      } catch {
        setError(true);
      } finally {
        setLoading(false);
        setLoadingMore(false);
      }
    },
    [category.value, preview, previewCount]
  );

  useEffect(() => {
    setItems([]);
    load(1, false);
  }, [load]);

  if (loading) return <Skeleton />;

  if (error && items.length === 0) {
    return (
      <div className="py-16 text-center">
        <p className="mb-4 text-gray-600">Something went wrong while loading {category.label}.</p>
        <button
          onClick={() => load(1, false)}
          className="inline-flex items-center gap-2 rounded-lg bg-orange-500 px-4 py-2 text-sm font-medium text-white hover:bg-orange-600"
        >
          <RefreshCw className="h-4 w-4" /> Retry
        </button>
      </div>
    );
  }

  if (items.length === 0) {
    return <p className="py-16 text-center text-gray-500">No {category.label} to show yet. Please check back soon.</p>;
  }

  return (
    <>
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((item, i) => (
          <ItemCard key={item.id} item={item} category={category} index={i} />
        ))}
      </div>
      {error && (
        <p className="mt-6 text-center text-sm text-red-600">Could not load more. </p>
      )}
      {!preview && page < totalPages && (
        <div className="mt-10 text-center">
          <button
            onClick={() => load(page + 1, true)}
            disabled={loadingMore}
            className="rounded-lg border border-orange-300 px-6 py-2.5 text-sm font-semibold text-orange-700 transition hover:bg-orange-50 disabled:opacity-60"
          >
            {loadingMore ? 'Loading...' : error ? 'Retry' : 'Load more'}
          </button>
        </div>
      )}
    </>
  );
}
