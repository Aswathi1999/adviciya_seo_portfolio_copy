'use client';

import React from 'react';
import { motion } from 'framer-motion';
import {
  TrendingUp, Search, Target, Zap, Globe, BarChart3,
  Rocket, ArrowLeft, Megaphone, Share2, LineChart, PenTool,
  Monitor, Lightbulb, Layers, Hash, Sparkles, LayoutGrid,
} from 'lucide-react';
import { seoProjects as mockSeoProjects } from '@/data/mock';
import { useInView } from 'react-intersection-observer';
import Link from 'next/link';
import useApiProjects from '@/hooks/useApiProjects';
import optimizeImage from '@/lib/optimizeImage';

const mapSeo = (p) => ({
  id: p.id, name: p.title, clientName: p.metadata?.clientName || '',
  url: p.externalUrl || p.metadata?.websiteUrl || '#', country: p.metadata?.country || '',
  tags: p.metadata?.tags || [], outcome: p.description || '', metric: p.metadata?.metric || '',
  projectOverview: p.metadata?.projectOverview || '',
  resultsImages: p.metadata?.resultsImages || [], performanceImages: p.metadata?.performanceImages || [],
});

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

const CheckIcon = () => (
  <svg className="w-5 h-5 flex-shrink-0 mt-0.5" viewBox="0 0 20 20" fill="none">
    <circle cx="10" cy="10" r="10" fill="url(#checkGrad2)" />
    <path d="M6 10.5L8.5 13L14 7.5" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    <defs>
      <linearGradient id="checkGrad2" x1="0" y1="0" x2="20" y2="20">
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

export default function SEOShowcasePage() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.05 });
  const { data: seoProjects, loading } = useApiProjects('seo-aeo', mockSeoProjects, mapSeo);

  const cardVariants = {
    hidden: { opacity: 0, y: 40, scale: 0.97 },
    visible: (i) => ({
      opacity: 1, y: 0, scale: 1,
      transition: { delay: 0.15 + i * 0.1, duration: 0.6, ease: [0.22, 1, 0.36, 1] }
    })
  };

  const renderCard = (project, index) => {
    const globalIndex = seoProjects.findIndex(p => p.id === project.id);

    return (
      <motion.div
        key={project.id}
        custom={index}
        variants={cardVariants}
        initial="hidden"
        animate={inView ? 'visible' : 'hidden'}
      >
        <div className="rounded-2xl bg-white border border-gray-200 shadow-md hover:shadow-lg transition-shadow duration-300 overflow-hidden border-l-[5px] border-l-emerald-500">
          <div className="p-6 sm:p-8">
            {/* Project title */}
            <h3 className="text-xl sm:text-2xl font-black text-gray-900 mb-6 leading-tight">
              Project {globalIndex + 1}: {project.name}
            </h3>

            {/* Client info rows */}
            <div className="space-y-3 mb-2">
              {project.clientName && (
                <InfoRow label="Client Name" value={project.clientName} />
              )}
              {project.url && project.url !== '#' && (
                <InfoRow label="Website Link" value={project.url} isLink />
              )}
              {project.country && (
                <InfoRow label="Country" value={project.country} />
              )}

              {/* Project Overview */}
              {(project.projectOverview || project.outcome) && (
                <div className="flex items-start gap-3">
                  <CheckIcon />
                  <p className="text-[15px] leading-relaxed text-gray-700">
                    <span className="font-bold text-gray-900">Project Overview:</span>{' '}
                    {project.projectOverview || project.outcome}
                  </p>
                </div>
              )}
            </div>

            {/* Results Achieved */}
            {project.resultsImages?.length > 0 && (
              <div className="mt-5">
                <div className="flex items-start gap-3 mb-3">
                  <CheckIcon />
                  <span className="text-[15px] font-bold text-gray-900">Results Achieved:</span>
                </div>
                <div className="space-y-3 ml-8">
                  {project.resultsImages.map((img, idx) => (
                    <div key={idx} className="rounded-lg overflow-hidden border border-gray-200">
                      <img
                        {...optimizeImage(img, "(min-width: 768px) 50vw, 100vw")}
                        decoding="async"
                        alt={`${project.name} results ${idx + 1}`}
                        className="w-full h-auto object-contain"
                        loading="lazy"
                      />
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Performance */}
            {project.performanceImages?.length > 0 && (
              <div className="mt-5">
                <div className="flex items-start gap-3 mb-3">
                  <CheckIcon />
                  <span className="text-[15px] font-bold text-gray-900">Performance:</span>
                </div>
                <div className="space-y-3 ml-8">
                  {project.performanceImages.map((img, idx) => (
                    <div key={idx} className="rounded-lg overflow-hidden border border-gray-200">
                      <img
                        {...optimizeImage(img, "(min-width: 768px) 50vw, 100vw")}
                        decoding="async"
                        alt={`${project.name} performance ${idx + 1}`}
                        className="w-full h-auto object-contain"
                        loading="lazy"
                      />
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Tags */}
            {project.tags?.length > 0 && (
              <div className="flex flex-wrap gap-1.5 mt-5 pt-4 border-t border-gray-100">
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
    <div className="min-h-screen bg-slate-50">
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

      <section ref={ref} className="pt-6 pb-20 px-4 relative overflow-visible">
        {/* Light gradient background */}
        <div className="absolute inset-0 bg-gradient-to-br from-slate-50 via-white to-emerald-50/30" />

        {/* Subtle dot pattern */}
        <div className="absolute inset-0 opacity-[0.03]" style={{
          backgroundImage: 'radial-gradient(circle, #000 1px, transparent 1px)',
          backgroundSize: '24px 24px'
        }} />

        <div className="container mx-auto relative z-10 max-w-7xl">
          {/* Header */}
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

                <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-gray-900 leading-[1.08] overflow-visible pb-2">
                  SEO, AEO &{' '}
                  <span className="relative inline-block">
                    <span className="bg-gradient-to-r from-emerald-600 via-teal-500 to-cyan-500 bg-clip-text text-transparent">
                      Digital Marketing
                    </span>
                    <motion.span
                      className="absolute -bottom-1 left-0 right-0 h-[3px] bg-gradient-to-r from-emerald-500 to-teal-500 rounded-full"
                      initial={{ scaleX: 0 }}
                      animate={inView ? { scaleX: 1 } : {}}
                      transition={{ delay: 0.5, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                      style={{ transformOrigin: 'left' }}
                    />
                  </span>
                </h1>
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

            <motion.div
              className="mt-10 h-px bg-gradient-to-r from-emerald-300 via-gray-200 to-transparent"
              initial={{ scaleX: 0 }}
              animate={inView ? { scaleX: 1 } : {}}
              transition={{ delay: 0.4, duration: 0.8 }}
              style={{ transformOrigin: 'left' }}
            />
          </motion.div>

          {/* All Project Cards. Loading state shows compact 3-card placeholder. */}
          {(loading || !seoProjects) ? (
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 max-w-5xl mx-auto">
              {[0, 1, 2].map((i) => (
                <div key={i} className="rounded-2xl bg-gray-200 animate-pulse h-[140px] sm:h-[180px]" />
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {seoProjects.map((project, i) => renderCard(project, i))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
