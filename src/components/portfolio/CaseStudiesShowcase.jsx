'use client';

import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, BookOpen } from 'lucide-react';
import useTouchHover from '../../hooks/useTouchHover';
import { caseStudiesProjects as defaultProjects } from '../../data/mock';
import { Button } from '../ui/button';
import { useInView } from 'react-intersection-observer';
import Link from 'next/link';
import optimizeImage from '@/lib/optimizeImage';
import DigitalMarketingTabs from './DigitalMarketingTabs';
import DigitalMarketingGrid from './DigitalMarketingGrid';
import { DM_TAB_CASE_STUDY, DM_SITE_LIST_PATH, getCategoryByTab } from '@/lib/digitalMarketingConstants';

const accentColors = [
  'from-orange-500 to-amber-500',
  'from-blue-500 to-cyan-500',
  'from-violet-500 to-purple-500',
  'from-emerald-500 to-teal-500',
  'from-rose-500 to-pink-500',
];

const CaseStudyCard = ({ project, index }) => {
  const { active: hovered, handlers: touchHandlers, elementRef, isTouchDevice } = useTouchHover();
  const gradient = accentColors[index % accentColors.length];
  // The hover preview holds the full case study text. It is invisible until the card is hovered, so
  // only mount it on first hover, then keep it mounted so fading back out is unchanged.
  const [previewReady, setPreviewReady] = useState(false);
  useEffect(() => { if (hovered) setPreviewReady(true); }, [hovered]);

  return (
    <Link
      href={`/digital-marketing/${project.slug}`}
      className="block flex-shrink-0 w-[280px] sm:w-[320px]"
      ref={elementRef}
      onClick={(e) => { if (isTouchDevice && !hovered) e.preventDefault(); }}
      {...touchHandlers}
    >
      <div className="relative rounded-2xl overflow-hidden bg-white border border-gray-200 shadow-md hover:shadow-xl transition-all duration-500 group h-[340px]">
        {/* Image - takes most of the card */}
        <div className="relative h-[240px] overflow-hidden">
          <img
            {...optimizeImage(project.thumbnail || 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=600&q=80', "320px")}
            decoding="async"
            alt={project.name}
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />

          {/* Gradient accent line */}
          <div className={`absolute bottom-0 left-0 right-0 h-[3px] bg-gradient-to-r ${gradient}`} />

          {/* Hover: readable auto-scrolling preview of fullContent */}
          <div className={`absolute inset-0 bg-white transition-opacity duration-400 overflow-hidden ${hovered ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}>
            <div className={`p-4 ${hovered ? 'animate-case-study-scroll' : ''}`} style={{ animationPlayState: hovered ? 'running' : 'paused' }}>
              {(hovered || previewReady) && (<>
              <div className="bg-gradient-to-r from-orange-500 to-amber-500 rounded-lg p-3 mb-3">
                <p className="text-[8px] text-white/70 uppercase tracking-widest font-bold mb-0.5">Case Study</p>
                <h4 className="text-sm font-black text-white leading-tight">{project.name}</h4>
                <p className="text-[11px] text-white/80 mt-0.5">Client: {project.client}</p>
              </div>
              {/* Render fullContent as preview */}
              {project.fullContent && project.fullContent.split('\n').map((line, i) => {
                if (line.startsWith('## ')) return <h4 key={i} className="text-[12px] font-black text-gray-900 mt-3 mb-1 flex items-center gap-1.5"><span className="w-0.5 h-3 rounded-full bg-orange-500" />{line.slice(3)}</h4>;
                if (line.startsWith('### ')) return <h5 key={i} className="text-[11px] font-bold text-gray-800 mt-2 mb-0.5">{line.slice(4)}</h5>;
                if (line.startsWith('- ')) return <div key={i} className="text-[11px] text-gray-600 flex items-start gap-1.5 ml-1"><span className="w-1 h-1 rounded-full bg-orange-400 mt-1.5 flex-shrink-0" /><span dangerouslySetInnerHTML={{ __html: line.slice(2).replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>') }} /></div>;
                if (line.trim() === '') return <div key={i} className="h-2" />;
                return <p key={i} className="text-[11px] text-gray-600 leading-relaxed" dangerouslySetInnerHTML={{ __html: line.replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>') }} />;
              })}
              </>)}
            </div>
          </div>
        </div>

        {/* Bottom - title only, large and centered */}
        <div className="p-4 h-[100px] flex items-center">
          <h3 className="text-base font-black text-gray-900 leading-snug line-clamp-2 group-hover:text-orange-700 transition-colors duration-300">
            {project.name}
          </h3>
        </div>
      </div>
    </Link>
  );
};

const CaseStudiesSkeleton = () => (
  <section className="py-8 relative bg-gradient-to-b from-white via-orange-50/20 to-white" id="casestudies-section">
    <div className="container mx-auto px-4">
      <div className="text-center mb-5">
        <div className="h-3 w-20 bg-gray-200 rounded animate-pulse mx-auto mb-2" />
        <div className="h-6 w-56 bg-gray-200 rounded animate-pulse mx-auto mb-2" />
        <div className="h-3 w-72 max-w-[80%] bg-gray-200 rounded animate-pulse mx-auto" />
      </div>
      {/* Compact placeholder — 3 short cards instead of 4 wide carousel cards. */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 max-w-5xl mx-auto">
        {[0, 1, 2].map((i) => (
          <div key={i} className="h-[140px] sm:h-[180px] bg-gray-200 rounded-2xl animate-pulse" />
        ))}
      </div>
    </div>
  </section>
);

const CaseStudiesShowcase = ({ projects: projectsProp, loading }) => {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.05 });
  // Case Study (default) keeps the existing marquee; other tabs load their own items on demand.
  const [tab, setTab] = useState(DM_TAB_CASE_STUDY);
  const dmCategory = getCategoryByTab(tab);

  if (loading || !projectsProp) return <CaseStudiesSkeleton />;

  const allProjects = projectsProp;

  // Duplicate for seamless infinite scroll
  const scrollItems = [...allProjects, ...allProjects];

  return (
    <section ref={ref} className="py-16 relative bg-gradient-to-b from-white via-orange-50/20 to-white" id="casestudies-section">
      <div className="absolute inset-0 opacity-[0.03]" style={{
        backgroundImage: 'radial-gradient(circle, #000 1px, transparent 1px)',
        backgroundSize: '28px 28px'
      }} />

      <div className="container mx-auto relative z-10 px-4">
        {/* Header */}
        <motion.div
          className="text-center mb-10"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
        >
          <motion.div
            className="flex items-center justify-center gap-3 mb-5"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={inView ? { opacity: 1, scale: 1 } : {}}
            transition={{ delay: 0.2 }}
          >
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-orange-500 to-amber-500 flex items-center justify-center shadow-lg shadow-orange-500/25">
              <BookOpen className="w-4 h-4 text-white" />
            </div>
            <span className="text-xs font-bold text-orange-600 uppercase tracking-[0.25em]">
              Digital Marketing
            </span>
          </motion.div>

          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-black text-gray-900 leading-[1.08] pb-2">
            {dmCategory ? (
              <span className="bg-gradient-to-r from-orange-600 via-amber-500 to-yellow-500 bg-clip-text text-transparent">
                {dmCategory.label}
              </span>
            ) : (
              <>
                Case{' '}
                <span className="bg-gradient-to-r from-orange-600 via-amber-500 to-yellow-500 bg-clip-text text-transparent">
                  Studies
                </span>
              </>
            )}
          </h2>
          <p className="text-base text-white max-w-2xl mx-auto mt-3 leading-relaxed">
            Real challenges, smart solutions, measurable impact.
          </p>

          <motion.div
            className="mx-auto mt-6 h-1 w-20 rounded-full bg-gradient-to-r from-orange-500 to-amber-500"
            initial={{ scaleX: 0 }}
            animate={inView ? { scaleX: 1 } : {}}
            transition={{ delay: 0.4, duration: 0.6 }}
          />
        </motion.div>

        <DigitalMarketingTabs active={tab} onChange={setTab} />
      </div>

      {dmCategory && (
        <div className="container mx-auto relative z-10 max-w-6xl px-4">
          <DigitalMarketingGrid key={dmCategory.value} category={dmCategory} preview previewCount={3} />
        </div>
      )}

      {/* Auto-scrolling marquee */}
      <div className={`relative overflow-hidden ${dmCategory ? 'hidden' : ''}`}>
        {/* Left/right fade edges */}
        <div className="absolute left-0 top-0 bottom-0 w-16 sm:w-24 bg-gradient-to-r from-white to-transparent z-10 pointer-events-none" />
        <div className="absolute right-0 top-0 bottom-0 w-16 sm:w-24 bg-gradient-to-l from-white to-transparent z-10 pointer-events-none" />

        <div
          className="flex gap-5 py-2 animate-marquee-scroll hover:[animation-play-state:paused]"
          style={{ width: 'max-content' }}
        >
          {scrollItems.map((project, index) => (
            <CaseStudyCard
              key={`${project.id}-${index}`}
              project={project}
              index={index % allProjects.length}
            />
          ))}
        </div>
      </div>

      {/* View All */}
      <motion.div
        className="text-center mt-10 relative z-20"
        initial={{ opacity: 0, y: 20 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ delay: 0.6 }}
      >
        <Button
          variant="outline"
          size="lg"
          className="border-2 border-orange-500 text-orange-600 hover:bg-orange-50 hover:text-orange-700 px-8 py-4 rounded-xl font-semibold text-base group"
          asChild
        >
          <Link href={dmCategory ? `${DM_SITE_LIST_PATH}?tab=${dmCategory.tab}` : DM_SITE_LIST_PATH}>
            View More
            <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>
        </Button>
      </motion.div>
    </section>
  );
};

export default CaseStudiesShowcase;
