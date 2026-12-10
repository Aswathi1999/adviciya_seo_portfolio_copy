'use client';

import React from 'react';
import { motion } from 'framer-motion';
import {
  TrendingUp, Search, Target, Zap, Globe, BarChart3,
  ArrowRight, Rocket, Megaphone, Share2, LineChart, PenTool,
  Monitor, Lightbulb, Layers, Hash, Sparkles, LayoutGrid,
} from 'lucide-react';
import { seoProjects as defaultSeoProjects } from '../../data/mock';
import { Button } from '../ui/button';
import { useInView } from 'react-intersection-observer';
import Link from 'next/link';
import optimizeImage from '@/lib/optimizeImage';

const tagIcons = {
  'SEO': Search, 'AEO': Zap, 'Local SEO': Target,
  'Google Ads': BarChart3, 'LinkedIn Ads': BarChart3,
  'GMB': Globe, 'GEO': Globe, 'International': Globe,
  'Content Marketing': TrendingUp,
};

const fallbackIcons = [
  Megaphone, Share2, LineChart, PenTool, Monitor,
  Lightbulb, Layers, Hash, Sparkles, LayoutGrid, Target, Rocket,
];

const getTagIcon = (tag) => {
  if (tagIcons[tag]) return tagIcons[tag];
  let hash = 0;
  for (let i = 0; i < tag.length; i++) {
    hash = ((hash << 5) - hash + tag.charCodeAt(i)) | 0;
  }
  return fallbackIcons[Math.abs(hash) % fallbackIcons.length];
};

const tagColors = {
  'SEO': { bg: 'bg-emerald-50', text: 'text-emerald-700', border: 'border-emerald-200' },
  'AEO': { bg: 'bg-violet-50', text: 'text-violet-700', border: 'border-violet-200' },
  'Local SEO': { bg: 'bg-amber-50', text: 'text-amber-700', border: 'border-amber-200' },
  'Google Ads': { bg: 'bg-blue-50', text: 'text-blue-700', border: 'border-blue-200' },
  'LinkedIn Ads': { bg: 'bg-sky-50', text: 'text-sky-700', border: 'border-sky-200' },
  'GMB': { bg: 'bg-orange-50', text: 'text-orange-700', border: 'border-orange-200' },
  'GEO': { bg: 'bg-cyan-50', text: 'text-cyan-700', border: 'border-cyan-200' },
  'International': { bg: 'bg-rose-50', text: 'text-rose-700', border: 'border-rose-200' },
  'Content Marketing': { bg: 'bg-pink-50', text: 'text-pink-700', border: 'border-pink-200' },
};

const fallbackColors = [
  { bg: 'bg-teal-50', text: 'text-teal-700', border: 'border-teal-200' },
  { bg: 'bg-indigo-50', text: 'text-indigo-700', border: 'border-indigo-200' },
  { bg: 'bg-lime-50', text: 'text-lime-700', border: 'border-lime-200' },
  { bg: 'bg-fuchsia-50', text: 'text-fuchsia-700', border: 'border-fuchsia-200' },
  { bg: 'bg-red-50', text: 'text-red-700', border: 'border-red-200' },
  { bg: 'bg-yellow-50', text: 'text-yellow-700', border: 'border-yellow-200' },
  { bg: 'bg-purple-50', text: 'text-purple-700', border: 'border-purple-200' },
  { bg: 'bg-slate-50', text: 'text-slate-700', border: 'border-slate-200' },
];

const getTagColor = (tag) => {
  if (tagColors[tag]) return tagColors[tag];
  let hash = 0;
  for (let i = 0; i < tag.length; i++) {
    hash = ((hash << 5) - hash + tag.charCodeAt(i)) | 0;
  }
  return fallbackColors[Math.abs(hash) % fallbackColors.length];
};

const INITIAL_COUNT = 4;

/* ── Filled check icon matching the screenshot ── */
const CheckIcon = () => (
  <svg className="w-5 h-5 flex-shrink-0 mt-0.5" viewBox="0 0 20 20" fill="none">
    <circle cx="10" cy="10" r="10" fill="url(#checkGrad)" />
    <path d="M6 10.5L8.5 13L14 7.5" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    <defs>
      <linearGradient id="checkGrad" x1="0" y1="0" x2="20" y2="20">
        <stop stopColor="#3b82f6" />
        <stop offset="1" stopColor="#06b6d4" />
      </linearGradient>
    </defs>
  </svg>
);

const InfoRow = ({ label, value, isLink }) => {
  if (!value) return null;
  return (
    <div className="flex items-start gap-3">
      <CheckIcon />
      <p className="text-[15px] leading-relaxed text-gray-700">
        <span className="font-bold text-gray-900">{label}:</span>{' '}
        {isLink ? (
          <a href={value} target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">
            {value.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '')}
          </a>
        ) : (
          value
        )}
      </p>
    </div>
  );
};

const SEOSkeleton = () => (
  <section className="py-8 relative" id="seo-section">
    <div className="container mx-auto px-4">
      <div className="text-center mb-5">
        <div className="h-3 w-20 bg-gray-200 rounded animate-pulse mx-auto mb-2" />
        <div className="h-6 w-56 bg-gray-200 rounded animate-pulse mx-auto mb-2" />
        <div className="h-3 w-72 max-w-[80%] bg-gray-200 rounded animate-pulse mx-auto" />
      </div>
      {/* Compact placeholder — 3 short cards instead of 6 tall ones. */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 max-w-5xl mx-auto">
        {[0, 1, 2].map((i) => (
          <div key={i} className="h-[140px] sm:h-[180px] bg-gray-200 rounded-2xl animate-pulse" />
        ))}
      </div>
    </div>
  </section>
);

const SEOShowcase = ({ projects: projectsProp, loading }) => {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.05 });

  if (loading || !projectsProp) return <SEOSkeleton />;

  const allProjects = projectsProp;
  const visibleProjects = allProjects.slice(0, INITIAL_COUNT);

  const cardVariants = {
    hidden: { opacity: 0, y: 40, scale: 0.97 },
    visible: (i) => ({
      opacity: 1, y: 0, scale: 1,
      transition: { delay: 0.15 + i * 0.1, duration: 0.6, ease: [0.22, 1, 0.36, 1] }
    })
  };

  const renderCard = (project, index) => {
    const globalIndex = allProjects.findIndex(p => p.id === project.id);
    const performanceImg = project.performanceImages?.[0];
    return (
      <motion.div
        key={project.id}
        custom={index}
        variants={cardVariants}
        initial="hidden"
        animate={inView ? 'visible' : 'hidden'}
      >
        {/* Fixed-height card — content slots are sized so card never grows/shrinks */}
        <div className="rounded-2xl bg-white border border-gray-200 shadow-md hover:shadow-lg transition-shadow duration-300 overflow-hidden border-l-[5px] border-l-emerald-500 h-[560px] flex flex-col">
          <div className="p-6 sm:p-7 flex flex-col h-full">
            {/* Project title — fixed 2-line slot */}
            <h3 className="text-lg sm:text-xl font-black text-gray-900 leading-tight line-clamp-2 mb-4 min-h-[3.5rem]">
              Project {globalIndex + 1}: {project.name}
            </h3>

            {/* Website Link */}
            {project.url && project.url !== '#' && (
              <div className="mb-3">
                <InfoRow label="Website Link" value={project.url} isLink />
              </div>
            )}

            {/* Project Overview — clamped to 3 lines for consistent height */}
            {(project.projectOverview || project.outcome) && (
              <div className="flex items-start gap-3 mb-4">
                <CheckIcon />
                <p className="text-[14px] leading-relaxed text-gray-700 line-clamp-3">
                  <span className="font-bold text-gray-900">Project Overview:</span>{' '}
                  {project.projectOverview || project.outcome}
                </p>
              </div>
            )}

            {/* Performance — fills remaining vertical space */}
            <div className="flex flex-col flex-1 min-h-0">
              <div className="flex items-start gap-3 mb-2">
                <CheckIcon />
                <span className="text-[14px] font-bold text-gray-900">Performance:</span>
              </div>
              <div className="ml-8 flex-1 min-h-0 rounded-lg overflow-hidden border border-gray-200 bg-gray-50">
                {performanceImg ? (
                  <img
                    {...optimizeImage(performanceImg, "(min-width: 768px) 50vw, 100vw")}
                    decoding="async"
                    alt={`${project.name} performance`}
                    className="w-full h-full object-cover object-top"
                    loading="lazy"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-gray-300 text-xs">
                    No performance data
                  </div>
                )}
              </div>
            </div>

            {/* Tags — pinned at bottom */}
            {project.tags?.length > 0 && (
              <div className="flex flex-wrap gap-1.5 mt-4 pt-4 border-t border-gray-100">
                {project.tags.map((tag, idx) => {
                  const TagIcon = getTagIcon(tag);
                  const colors = getTagColor(tag);
                  return (
                    <span
                      key={idx}
                      className={`inline-flex items-center gap-1 text-[10px] sm:text-[11px] px-2.5 py-1 rounded-lg font-semibold ${colors.bg} ${colors.text} border ${colors.border}`}
                    >
                      <TagIcon className="w-3 h-3" />
                      {tag}
                    </span>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </motion.div>
    );
  };

  return (
    <section ref={ref} className="py-10 px-4 relative overflow-visible" id="seo-section">
      {/* Light gradient background */}
      <div className="absolute inset-0 bg-gradient-to-br from-slate-50 via-white to-emerald-50/30" />

      {/* Floating orbs */}
      <div className="absolute w-72 h-72 bg-emerald-300 rounded-full blur-3xl opacity-30 animate-float-slow" style={{ left: -100, top: 50 }} />
      <div className="absolute w-96 h-96 bg-teal-300 rounded-full blur-3xl opacity-30 animate-float-slow-reverse" style={{ left: 600, top: -80 }} />
      <div className="absolute w-64 h-64 bg-cyan-200 rounded-full blur-3xl opacity-30 animate-float-slow" style={{ left: 200, top: 400, animationDelay: '4s' }} />
      <div className="absolute w-80 h-80 bg-blue-200 rounded-full blur-3xl opacity-30 animate-float-slow-reverse" style={{ left: 800, top: 300, animationDelay: '6s' }} />
      <div className="absolute w-56 h-56 bg-violet-200 rounded-full blur-3xl opacity-30 animate-float-slow" style={{ left: 400, top: -40, animationDelay: '3s' }} />

      {/* Subtle dot pattern */}
      <div className="absolute inset-0 opacity-[0.03]" style={{
        backgroundImage: 'radial-gradient(circle, #000 1px, transparent 1px)',
        backgroundSize: '24px 24px'
      }} />

      <div className="container mx-auto relative z-10 max-w-7xl">
        {/* ── Header ── */}
        <motion.div
          className="mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
        >
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8">
            <div>
              <motion.div
                className="flex items-center gap-3 mb-5"
                initial={{ opacity: 0, x: -20 }}
                animate={inView ? { opacity: 1, x: 0 } : {}}
                transition={{ delay: 0.2 }}
              >
                <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-emerald-500 to-teal-500 flex items-center justify-center shadow-lg shadow-emerald-500/25">
                  <Rocket className="w-4 h-4 text-white" />
                </div>
                <span className="text-xs font-bold text-emerald-600 uppercase tracking-[0.25em]">
                  Digital Visibility
                </span>
              </motion.div>

              <h2 className="text-4xl sm:text-5xl lg:text-6xl font-black text-gray-900 leading-[1.08] overflow-visible pb-2">
                SEO, AEO &{' '}
                <span className="relative inline-block">
                  <span className="bg-gradient-to-r from-emerald-600 via-teal-500 to-cyan-500 bg-clip-text text-transparent">
                    Digital Marketing
                  </span>
                </span>
              </h2>
            </div>

            <motion.p
              className="text-base text-gray-500 max-w-md lg:text-right leading-relaxed"
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.3 }}
            >
              From search to answer engines, we build visibility that compounds with Google Ads, LinkedIn Ads, and comprehensive digital strategies.
            </motion.p>
          </div>

          {/* Separator */}
          <motion.div
            className="mt-10 h-px bg-gradient-to-r from-emerald-300 via-gray-200 to-transparent"
            initial={{ scaleX: 0 }}
            animate={inView ? { scaleX: 1 } : {}}
            transition={{ delay: 0.4, duration: 0.8 }}
            style={{ transformOrigin: 'left' }}
          />
        </motion.div>

        {/* ── Project Cards Grid ── */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {visibleProjects.map((project, i) => renderCard(project, i))}
        </div>

        {/* ── View More ── */}
        {allProjects.length > INITIAL_COUNT && (
          <motion.div
            className="text-center mt-14"
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.6 }}
          >
            <Button
              variant="outline"
              size="lg"
              className="border-2 border-emerald-500 text-emerald-600 hover:bg-emerald-50 hover:text-emerald-700 px-8 py-4 rounded-xl font-semibold text-base group"
              asChild
            >
              <Link href="/seo-showcase">
                View More
                <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
            </Button>
          </motion.div>
        )}
      </div>
    </section>
  );
};

export default SEOShowcase;
