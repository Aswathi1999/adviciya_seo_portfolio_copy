'use client';

import React, { useState, useEffect, useCallback, useRef } from 'react';
import { motion } from 'framer-motion';
import {
  ShoppingCart,
  Plug,
  Smartphone,
  Bell,
  RefreshCw,
  Layers,
  CheckCircle2,
  Sparkles,
  Zap,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';
import { automationProjects as defaultAutomationProjects } from '../../data/mock';
import { Badge } from '../ui/badge';
import { useInView } from 'react-intersection-observer';

// CSS animation class for each icon instead of Framer Motion infinite animations
const cardConfigs = [
  {
    Icon: ShoppingCart,
    gradient: 'from-purple-400 to-pink-400',
    softGradient: 'from-purple-400/12 to-pink-400/12',
    iconAnimClass: 'animate-icon-wiggle',
  },
  {
    Icon: Plug,
    gradient: 'from-pink-400 to-rose-400',
    softGradient: 'from-pink-400/12 to-rose-400/12',
    iconAnimClass: 'animate-icon-rotate-plug',
  },
  {
    Icon: Smartphone,
    gradient: 'from-purple-400 to-indigo-400',
    softGradient: 'from-purple-400/12 to-indigo-400/12',
    iconAnimClass: 'animate-icon-bounce-phone',
  },
  {
    Icon: Bell,
    gradient: 'from-pink-400 to-purple-400',
    softGradient: 'from-pink-400/12 to-purple-400/12',
    iconAnimClass: 'animate-icon-ring-bell',
  },
  {
    Icon: RefreshCw,
    gradient: 'from-indigo-400 to-purple-400',
    softGradient: 'from-indigo-400/12 to-purple-400/12',
    iconAnimClass: 'animate-icon-spin-refresh',
  },
  {
    Icon: Layers,
    gradient: 'from-rose-400 to-purple-400',
    softGradient: 'from-rose-400/12 to-purple-400/12',
    iconAnimClass: 'animate-icon-float-layers',
  },
];

const AutomationSkeleton = () => (
  <section className="py-8 px-4 relative bg-[#f5f3f8]" id="automation-section">
    <div className="container mx-auto">
      <div className="text-center mb-5">
        <div className="h-3 w-20 bg-gray-200 rounded animate-pulse mx-auto mb-2" />
        <div className="h-6 w-56 bg-gray-200 rounded animate-pulse mx-auto mb-2" />
        <div className="h-3 w-72 max-w-[80%] bg-gray-200 rounded animate-pulse mx-auto" />
      </div>
      {/* Compact placeholder — 3 short cards instead of 3 tall 288px cards. */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 max-w-5xl mx-auto">
        {[0, 1, 2].map((i) => (
          <div key={i} className="h-[140px] sm:h-[180px] bg-gray-200 rounded-2xl animate-pulse" />
        ))}
      </div>
    </div>
  </section>
);

const AutomationShowcase = ({ projects: projectsProp, loading }) => {
  const automationProjects = projectsProp || [];
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.05 });
  // Real-time visibility for the decorative animation layer — keeps the
  // dozens of infinite Framer Motion loops from running while the section
  // is scrolled off-screen (which previously stole compositor time during
  // scroll over neighbouring sections).
  const { ref: decoRef, inView: decoActive } = useInView({
    triggerOnce: false,
    threshold: 0,
    rootMargin: '200px 0px',
  });
  const { ref: headingRef, inView: headingInView } = useInView({ triggerOnce: true, threshold: 0.5 });
  const setSectionRefs = (node) => {
    ref(node);
    decoRef(node);
  };
  const [currentIndex, setCurrentIndex] = useState(0);
  const [visibleCards, setVisibleCards] = useState(3);
  const [withTransition, setWithTransition] = useState(true);
  const isHoveredRef = useRef(false);
  const totalProjects = automationProjects.length;

  // Duplicate first `visibleCards` projects at the end so we can slide seamlessly past the last card
  const renderProjects = [...automationProjects, ...automationProjects.slice(0, visibleCards)];

  // Responsive visible cards
  useEffect(() => {
    const updateVisibleCards = () => {
      if (window.innerWidth < 640) setVisibleCards(1);
      else if (window.innerWidth < 1024) setVisibleCards(2);
      else setVisibleCards(3);
    };
    updateVisibleCards();
    window.addEventListener('resize', updateVisibleCards);
    return () => window.removeEventListener('resize', updateVisibleCards);
  }, []);

  const slideNext = useCallback(() => {
    setWithTransition(true);
    setCurrentIndex((prev) => prev + 1);
  }, []);

  const slidePrev = useCallback(() => {
    if (currentIndex === 0) {
      // Jump to clone position (without animation), then animate to last real
      setWithTransition(false);
      setCurrentIndex(totalProjects);
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          setWithTransition(true);
          setCurrentIndex(totalProjects - 1);
        });
      });
    } else {
      setWithTransition(true);
      setCurrentIndex((prev) => prev - 1);
    }
  }, [currentIndex, totalProjects]);

  // When sliding past last real card into clone area, snap back to 0 silently after animation
  useEffect(() => {
    if (totalProjects > 0 && currentIndex === totalProjects) {
      const t = setTimeout(() => {
        setWithTransition(false);
        setCurrentIndex(0);
      }, 650);
      return () => clearTimeout(t);
    }
  }, [currentIndex, totalProjects]);

  // Re-enable transitions on the next frame after a non-transition jump
  useEffect(() => {
    if (!withTransition) {
      const id = requestAnimationFrame(() => {
        requestAnimationFrame(() => setWithTransition(true));
      });
      return () => cancelAnimationFrame(id);
    }
  }, [withTransition]);

  // Auto-slide every 5 seconds
  useEffect(() => {
    const timer = setInterval(() => {
      if (!isHoveredRef.current) {
        setCurrentIndex((prev) => prev + 1);
      }
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  if (loading || !projectsProp) return <AutomationSkeleton />;

  return (
    <section ref={setSectionRefs} className="py-12 sm:py-16 lg:py-20 px-4 relative overflow-hidden bg-[#f5f3f8]" id="automation-section">

      {/* Soft warm gradient base */}
      <div className="absolute inset-0 pointer-events-none" style={{ background: 'linear-gradient(145deg, #f7f5fa 0%, #f0ecf5 25%, #f5f2f8 50%, #eee9f4 75%, #f3f0f7 100%)' }} />

      {/* Circuit board lines — top left */}
      <svg className="absolute top-0 left-0 w-[400px] h-[300px] pointer-events-none opacity-[0.07]" viewBox="0 0 400 300">
        <motion.path
          d="M0,80 L120,80 L120,40 L200,40 L200,120 L280,120"
          stroke="#8b5cf6" strokeWidth="1.5" fill="none" strokeLinecap="round"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 3, delay: 0.5, ease: 'easeInOut' }}
        />
        <motion.circle cx="120" cy="80" r="3" fill="#8b5cf6"
          initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: 1.2 }}
        />
        <motion.circle cx="200" cy="40" r="3" fill="#8b5cf6"
          initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: 1.8 }}
        />
        <motion.circle cx="280" cy="120" r="3" fill="#8b5cf6"
          initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: 2.5 }}
        />
        <motion.path
          d="M40,160 L100,160 L100,200 L180,200 L180,260"
          stroke="#ec4899" strokeWidth="1.5" fill="none" strokeLinecap="round"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 2.5, delay: 1, ease: 'easeInOut' }}
        />
        <motion.circle cx="100" cy="160" r="3" fill="#ec4899"
          initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: 1.8 }}
        />
        <motion.circle cx="180" cy="200" r="3" fill="#ec4899"
          initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: 2.2 }}
        />
      </svg>

      {/* Circuit board lines — bottom right */}
      <svg className="absolute bottom-0 right-0 w-[400px] h-[300px] pointer-events-none opacity-[0.07]" viewBox="0 0 400 300">
        <motion.path
          d="M400,220 L300,220 L300,160 L220,160 L220,100 L140,100"
          stroke="#8b5cf6" strokeWidth="1.5" fill="none" strokeLinecap="round"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 3, delay: 0.8, ease: 'easeInOut' }}
        />
        <motion.circle cx="300" cy="220" r="3" fill="#8b5cf6"
          initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: 1.5 }}
        />
        <motion.circle cx="220" cy="160" r="3" fill="#8b5cf6"
          initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: 2 }}
        />
        <motion.circle cx="140" cy="100" r="3" fill="#8b5cf6"
          initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: 2.8 }}
        />
        <motion.path
          d="M380,60 L320,60 L320,120 L260,120 L260,40"
          stroke="#ec4899" strokeWidth="1.5" fill="none" strokeLinecap="round"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 2.5, delay: 1.2, ease: 'easeInOut' }}
        />
        <motion.circle cx="320" cy="60" r="3" fill="#ec4899"
          initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: 2 }}
        />
        <motion.circle cx="260" cy="120" r="3" fill="#ec4899"
          initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: 2.5 }}
        />
      </svg>

      {decoActive && (
        <>
          {/* Gear / cog icon — top right, slowly rotating */}
          <motion.svg
            className="absolute top-12 right-[8%] w-[80px] h-[80px] sm:w-[120px] sm:h-[120px] pointer-events-none opacity-[0.05]"
            viewBox="0 0 100 100"
            animate={{ rotate: 360 }}
            transition={{ duration: 30, repeat: Infinity, ease: 'linear' }}
          >
            <path d="M50,20 L54,10 L58,20 L68,16 L64,26 L74,28 L68,36 L76,42 L66,44 L68,54 L58,50 L56,60 L50,52 L44,60 L42,50 L32,54 L34,44 L24,42 L32,36 L26,28 L36,26 L32,16 L42,20 L46,10 Z"
              stroke="#a78bfa" strokeWidth="1" fill="none" />
            <circle cx="50" cy="37" r="10" stroke="#a78bfa" strokeWidth="1" fill="none" />
          </motion.svg>

          {/* Gear / cog icon — bottom left, rotating opposite */}
          <motion.svg
            className="absolute bottom-16 left-[5%] w-[60px] h-[60px] sm:w-[90px] sm:h-[90px] pointer-events-none opacity-[0.04]"
            viewBox="0 0 100 100"
            animate={{ rotate: -360 }}
            transition={{ duration: 25, repeat: Infinity, ease: 'linear' }}
          >
            <path d="M50,20 L54,10 L58,20 L68,16 L64,26 L74,28 L68,36 L76,42 L66,44 L68,54 L58,50 L56,60 L50,52 L44,60 L42,50 L32,54 L34,44 L24,42 L32,36 L26,28 L36,26 L32,16 L42,20 L46,10 Z"
              stroke="#ec4899" strokeWidth="1" fill="none" />
            <circle cx="50" cy="37" r="10" stroke="#ec4899" strokeWidth="1" fill="none" />
          </motion.svg>
        </>
      )}

      {/* Decorative infinite-loop animations — only mounted while the
          section is in (or near) the viewport. Previously they animated
          forever once visible, stealing main-thread time during scroll. */}
      {decoActive && (
        <>
          {/* Hexagon grid — center background */}
          <svg className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[400px] sm:w-[700px] sm:h-[500px] pointer-events-none opacity-[0.03]" viewBox="0 0 700 500">
            {[
              [150, 100], [250, 100], [350, 100], [450, 100], [550, 100],
              [100, 186], [200, 186], [300, 186], [400, 186], [500, 186], [600, 186],
              [150, 272], [250, 272], [350, 272], [450, 272], [550, 272],
              [200, 358], [300, 358], [400, 358], [500, 358],
            ].map(([cx, cy], i) => (
              <motion.polygon
                key={`hex-${i}`}
                points={`${cx},${cy - 30} ${cx + 26},${cy - 15} ${cx + 26},${cy + 15} ${cx},${cy + 30} ${cx - 26},${cy + 15} ${cx - 26},${cy - 15}`}
                stroke="#8b5cf6" strokeWidth="1" fill="none"
                initial={{ opacity: 0 }}
                animate={{ opacity: [0, 0.6, 0] }}
                transition={{ duration: 4, repeat: Infinity, delay: i * 0.3, ease: 'easeInOut' }}
              />
            ))}
          </svg>

          {/* Floating QA checkmark badges */}
          <div className="absolute inset-0 pointer-events-none overflow-hidden">
            {[
              { x: '12%', y: '25%', delay: 0, size: 28 },
              { x: '85%', y: '35%', delay: 2, size: 24 },
              { x: '75%', y: '75%', delay: 4, size: 20 },
              { x: '20%', y: '70%', delay: 1.5, size: 22 },
            ].map((item, i) => (
              <motion.div
                key={`check-${i}`}
                className="absolute"
                style={{ left: item.x, top: item.y }}
                animate={{ y: [0, -12, 0, 12, 0], opacity: [0.06, 0.12, 0.06] }}
                transition={{ duration: 6 + i, repeat: Infinity, ease: 'easeInOut', delay: item.delay }}
              >
                <svg width={item.size} height={item.size} viewBox="0 0 24 24" fill="none" stroke="#a78bfa" strokeWidth="1.5">
                  <path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z" />
                  <path d="M8.5 12.5L10.5 14.5L15.5 9.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </motion.div>
            ))}
          </div>

          {/* Pulse dots on data flow lines */}
          <div className="absolute inset-0 pointer-events-none overflow-hidden">
            {[
              { x: '30%', y: '15%' },
              { x: '65%', y: '20%' },
              { x: '45%', y: '85%' },
              { x: '80%', y: '55%' },
              { x: '15%', y: '50%' },
            ].map((pos, i) => (
              <motion.div
                key={`pulse-${i}`}
                className="absolute w-1.5 h-1.5 rounded-full"
                style={{ left: pos.x, top: pos.y, background: i % 2 === 0 ? '#a78bfa' : '#f472b6' }}
                animate={{
                  scale: [1, 2.5, 1],
                  opacity: [0.3, 0, 0.3],
                }}
                transition={{ duration: 3, repeat: Infinity, delay: i * 0.8, ease: 'easeOut' }}
              />
            ))}
          </div>
        </>
      )}

      <div className="container mx-auto max-w-7xl relative z-10">
        {/* Header */}
        <motion.div
          className="text-center mb-6"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <motion.div
            className="inline-flex items-center gap-2 mb-4 px-5 py-2.5 rounded-full bg-white/70 border border-purple-100/80 backdrop-blur-sm"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={inView ? { opacity: 1, scale: 1 } : {}}
            transition={{ delay: 0.2, type: 'spring', stiffness: 120 }}
          >
            <div className="animate-sparkles-spin">
              <Sparkles className="w-4 h-4 text-purple-400" />
            </div>
            <span className="text-sm font-semibold text-purple-500 uppercase tracking-[0.2em]">
              Quality Assurance & Business Automation
            </span>
          </motion.div>

          <h2 ref={headingRef} className="text-3xl sm:text-5xl lg:text-7xl font-black mb-5 leading-tight" style={{ perspective: '600px' }}>
            {'QA'.split('').map((char, i) => (
              <motion.span
                key={`qa-${i}`}
                className="text-gray-950 inline-block"
                initial={{ opacity: 0, y: 60, rotateX: -90 }}
                animate={headingInView ? { opacity: 1, y: 0, rotateX: 0 } : {}}
                transition={{ delay: 0.1 + i * 0.15, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
              >
                {char}
              </motion.span>
            ))}
            <motion.span
              className="text-gray-950 inline-block mx-1 sm:mx-2"
              initial={{ opacity: 0, scale: 0, rotate: -180 }}
              animate={headingInView ? { opacity: 1, scale: 1, rotate: 0 } : {}}
              transition={{ delay: 0.45, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            >
              &
            </motion.span>
            {' '}
            {'Automation'.split('').map((char, i) => (
              <motion.span
                key={`auto-${i}`}
                className="bg-gradient-to-r from-purple-800 via-pink-700 to-rose-700 bg-clip-text text-transparent inline-block"
                initial={{ opacity: 0, y: 60, rotateX: -90 }}
                animate={headingInView ? { opacity: 1, y: 0, rotateX: 0 } : {}}
                transition={{ delay: 0.6 + i * 0.07, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
              >
                {char}
              </motion.span>
            ))}
          </h2>

          <motion.p
            className="text-base sm:text-lg lg:text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed px-2"
            initial={{ opacity: 0, y: 10 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.7, duration: 0.6 }}
          >
            Comprehensive QA solutions, business process automation, and workflow optimization for enhanced productivity.
          </motion.p>

          {/* Divider */}
          <div className="flex items-center justify-center gap-3 mt-8">
            <motion.div
              className="h-px bg-gradient-to-r from-transparent to-purple-300/40"
              initial={{ width: 0 }}
              animate={inView ? { width: '80px' } : {}}
              transition={{ delay: 0.8, duration: 0.8 }}
            />
            <motion.div
              className="w-2.5 h-2.5 rounded-full bg-gradient-to-r from-purple-400 to-pink-400"
              initial={{ scale: 0 }}
              animate={inView ? { scale: 1 } : {}}
              transition={{ delay: 1, duration: 0.4 }}
            />
            <motion.div
              className="h-px bg-gradient-to-l from-transparent to-pink-300/40"
              initial={{ width: 0 }}
              animate={inView ? { width: '80px' } : {}}
              transition={{ delay: 0.8, duration: 0.8 }}
            />
          </div>
        </motion.div>

        {/* Slider */}
        <div
          className="relative"
          onMouseEnter={() => { isHoveredRef.current = true; }}
          onMouseLeave={() => { isHoveredRef.current = false; }}
        >
          {/* Nav buttons */}
          <button
            onClick={slidePrev}
            className="absolute -left-5 lg:-left-7 top-1/2 -translate-y-1/2 z-20 w-12 h-12 rounded-full bg-gradient-to-br from-white to-purple-50 border border-purple-200/60 shadow-lg shadow-purple-100/30 flex items-center justify-center group/btn overflow-hidden hover:scale-[1.12] active:scale-[0.92] transition-transform hover:shadow-[0_8px_30px_rgba(147,51,234,0.2)]"
            aria-label="Previous"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-purple-500 to-pink-500 opacity-0 group-hover/btn:opacity-100 transition-opacity duration-300" />
            <ChevronLeft className="w-5 h-5 text-purple-400 group-hover/btn:text-white transition-colors duration-300 relative z-10" />
          </button>
          <button
            onClick={slideNext}
            className="absolute -right-5 lg:-right-7 top-1/2 -translate-y-1/2 z-20 w-12 h-12 rounded-full bg-gradient-to-br from-white to-purple-50 border border-purple-200/60 shadow-lg shadow-purple-100/30 flex items-center justify-center group/btn overflow-hidden hover:scale-[1.12] active:scale-[0.92] transition-transform hover:shadow-[0_8px_30px_rgba(147,51,234,0.2)]"
            aria-label="Next"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-purple-500 to-pink-500 opacity-0 group-hover/btn:opacity-100 transition-opacity duration-300" />
            <ChevronRight className="w-5 h-5 text-purple-400 group-hover/btn:text-white transition-colors duration-300 relative z-10" />
          </button>

          {/* Slider track */}
          <div className="overflow-hidden mx-6 sm:mx-8 lg:mx-0">
            <motion.div
              className="flex gap-4 sm:gap-6"
              animate={{ x: `-${currentIndex * (100 / visibleCards + (visibleCards === 1 ? 1.5 : visibleCards === 2 ? 1 : 0.65))}%` }}
              transition={withTransition ? { duration: 0.6, ease: [0.25, 0.1, 0.25, 1] } : { duration: 0 }}
            >
              {renderProjects.map((project, index) => {
                const realIndex = index % totalProjects;
                const config = cardConfigs[realIndex] || cardConfigs[0];
                const { Icon, gradient, softGradient, iconAnimClass } = config;

                const cardWidth = visibleCards === 1
                  ? 'w-[calc(100%-8px)]'
                  : visibleCards === 2
                    ? 'w-[calc(50%-12px)]'
                    : 'w-[calc(33.333%-16px)]';

                return (
                  <div
                    key={`${project.id}-${index}`}
                    className={`${cardWidth} flex-shrink-0 group`}
                  >
                    <motion.div
                      className="relative h-full"
                      initial={{ opacity: 0, y: 40 }}
                      animate={inView ? { opacity: 1, y: 0 } : {}}
                      transition={{ delay: 0.2 + index * 0.1, duration: 0.6 }}
                      whileHover={{
                        y: -8,
                        transition: { duration: 0.3, type: 'spring', stiffness: 300, damping: 20 },
                      }}
                    >
                      <div className="relative h-full rounded-2xl bg-white/80 backdrop-blur-sm border border-purple-100/40 p-5 sm:p-7 hover:border-purple-200/80 transition-all duration-400 hover:shadow-xl hover:shadow-purple-100/30 overflow-hidden">
                        {/* Top accent line */}
                        <div className={`absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r ${gradient} rounded-t-2xl`} />

                        {/* Corner accent */}
                        <div className={`absolute top-0 right-0 w-20 h-20 bg-gradient-to-bl ${softGradient} rounded-bl-[2.5rem] opacity-60`} />

                        {/* Icon - CSS animations instead of Framer Motion */}
                        <div className="relative w-14 h-14 mb-5">
                          <div
                            className={`absolute -inset-2 rounded-xl bg-gradient-to-br ${gradient} blur-lg animate-icon-glow-pulse`}
                          />
                          <div
                            className={`relative w-full h-full rounded-xl bg-gradient-to-br ${gradient} flex items-center justify-center shadow-md`}
                          >
                            <div className={`relative z-10 ${iconAnimClass}`}>
                              <Icon className="w-7 h-7 text-white" />
                            </div>
                          </div>
                        </div>

                        {/* Title */}
                        <h3 className="relative text-lg font-bold mb-2.5 text-gray-900 group-hover:text-purple-600 transition-colors duration-300 line-clamp-2">
                          {project.name}
                        </h3>

                        {/* Description */}
                        <p className="relative text-gray-600 mb-5 text-sm leading-relaxed line-clamp-2 group-hover:text-gray-700 transition-colors">
                          {project.description}
                        </p>

                        {/* Technologies */}
                        <div className="relative mb-5">
                          <span className="text-xs font-semibold text-gray-500 mb-2 flex items-center gap-1.5 uppercase tracking-wider">
                            <Zap className="w-3 h-3 text-purple-400" />
                            Tech Stack
                          </span>
                          <div className="flex flex-wrap gap-1.5">
                            {project.technologies.map((tech, idx) => (
                              <Badge
                                key={idx}
                                variant="secondary"
                                className="text-[11px] bg-purple-50/60 text-purple-600/80 border border-purple-100/50 px-2 py-0.5"
                              >
                                {tech}
                              </Badge>
                            ))}
                          </div>
                        </div>

                        {/* Outcomes */}
                        <div className="relative space-y-2.5 mb-5">
                          {project.outcomes.map((outcome, idx) => (
                            <div key={idx} className="flex items-start gap-2.5 text-sm">
                              <CheckCircle2 className="w-4 h-4 text-purple-500 mt-0.5 flex-shrink-0" />
                              <span className="text-gray-700 leading-snug">{outcome}</span>
                            </div>
                          ))}
                        </div>

                        {/* Tags */}
                        <div className="relative flex flex-wrap gap-2 pt-4 border-t border-gray-100">
                          {project.tags.map((tag, idx) => (
                            <Badge
                              key={idx}
                              variant="outline"
                              className="text-sm border-purple-200 text-purple-700 font-semibold px-3 py-1"
                            >
                              {tag}
                            </Badge>
                          ))}
                        </div>

                        {/* Hover arrow */}
                        <div className="absolute bottom-5 right-5 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                          <ArrowRight className="w-4 h-4 text-purple-300" />
                        </div>
                      </div>
                    </motion.div>
                  </div>
                );
              })}
            </motion.div>
          </div>

          {/* Dot indicators */}
          <div className="flex items-center justify-center gap-2 mt-10">
            {Array.from({ length: totalProjects }).map((_, i) => {
              const activeIdx = currentIndex % totalProjects;
              return (
                <button
                  key={i}
                  onClick={() => { setWithTransition(true); setCurrentIndex(i); }}
                  className={`rounded-full transition-all duration-400 ${
                    i === activeIdx
                      ? 'w-8 h-2 bg-gradient-to-r from-purple-400 to-pink-400'
                      : 'w-2 h-2 bg-gray-200 hover:bg-purple-300'
                  }`}
                  aria-label={`Go to slide ${i + 1}`}
                />
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default AutomationShowcase;
