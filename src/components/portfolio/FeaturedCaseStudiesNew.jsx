'use client';

import React, { useState, useEffect, useRef, useCallback } from 'react';
import useTouchHover from '../../hooks/useTouchHover';
import { motion } from 'framer-motion';
import { softwareProjects as defaultProjects } from '../../data/mock';
import { Badge } from '../ui/badge';
import { Button } from '../ui/button';
import { ArrowRight } from 'lucide-react';
import { useInView } from 'react-intersection-observer';
import Link from 'next/link';
import ProjectPreviewImage from '@/components/portfolio/ProjectPreviewImage';

const cardVariants = {
  hidden: { opacity: 0, y: 60, scale: 0.95 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] },
  },
};

const CardWithHover = ({ project }) => {
  const { active: isHovered, handlers: touchHandlers, elementRef } = useTouchHover();

  return (
    <motion.div
      ref={elementRef}
      variants={cardVariants}
      className="group relative"
      {...touchHandlers}
    >
      <div className="h-full transition-transform duration-500 [transform-style:preserve-3d] group-hover:[transform:perspective(1000px)_rotateX(2deg)_rotateY(2deg)_scale(1.02)]">
        <div className="h-full rounded-2xl bg-white border border-gray-200/80 p-5 hover:border-blue-400 transition-all duration-500 hover:shadow-xl hover:shadow-blue-500/10 relative overflow-hidden">
          <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
            <div className="absolute inset-0 bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50" />
          </div>

          <div className="relative h-44 mb-5 rounded-xl overflow-hidden bg-gray-100">
            <ProjectPreviewImage project={project} isHovered={isHovered} />
          </div>

          <div className="relative z-10">
            <h3 className="text-xl font-bold mb-1.5 text-gray-900 group-hover:text-blue-600 transition-colors duration-300">
              {project.name}
            </h3>
            <p className="text-sm text-blue-600 mb-2 font-medium">{project.tagline}</p>
            <p className="text-gray-500 mb-4 text-sm leading-relaxed">{project.description}</p>

            <div className="flex flex-wrap gap-1.5 mb-4">
              {project.tags.map((tag, idx) => (
                <Badge
                  key={idx}
                  variant="secondary"
                  className="text-xs bg-blue-50 text-blue-700 border border-blue-200 hover:bg-blue-100 transition-colors"
                >
                  {tag}
                </Badge>
              ))}
            </div>

            <div className="mb-3 space-y-2">
              {project.outcomes.map((outcome, idx) => (
                <div key={idx} className="flex items-start space-x-2 text-sm">
                  <div className="w-1.5 h-1.5 rounded-full bg-gradient-to-r from-blue-500 to-purple-500 mt-2 flex-shrink-0" />
                  <span className="text-gray-600">{outcome}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

const INITIAL_COUNT = 6;

const FeaturedSkeleton = () => (
  <section className="pt-6 pb-4 px-4 relative bg-[#f0f2f5]" id="featured-section">
    <div className="container mx-auto">
      <div className="text-center mb-5">
        <div className="h-3 w-20 bg-gray-300 rounded animate-pulse mx-auto mb-2" />
        <div className="h-6 w-56 bg-gray-300 rounded animate-pulse mx-auto mb-2" />
        <div className="h-3 w-72 max-w-[80%] bg-gray-300 rounded animate-pulse mx-auto" />
      </div>
      {/* Compact placeholder — 3 short cards instead of 6 tall ones. */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 max-w-5xl mx-auto">
        {[0, 1, 2].map((i) => (
          <div key={i} className="h-[140px] sm:h-[180px] bg-gray-300 rounded-2xl animate-pulse" />
        ))}
      </div>
    </div>
  </section>
);

const FeaturedCaseStudiesNew = ({ projects, loading }) => {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.05 });

  if (loading || !projects) return <FeaturedSkeleton />;

  const allProjects = projects;
  const visibleProjects = allProjects.slice(0, INITIAL_COUNT);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.1 } },
  };

  return (
    <section ref={ref} className="pt-10 pb-8 px-4 relative bg-[#f0f2f5]" id="featured-section" style={{ scrollMarginTop: '80px' }}>
      <div className="absolute inset-0 bg-gradient-to-b from-blue-50/40 via-transparent to-purple-50/40 pointer-events-none" />

      <div className="container mx-auto relative z-10">
        <motion.div
          className="text-center mb-8"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <motion.div
            className="inline-block mb-4"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={inView ? { opacity: 1, scale: 1 } : {}}
            transition={{ delay: 0.2 }}
          >
            <span className="text-sm font-semibold text-blue-600 uppercase tracking-wider">
              Featured Work
            </span>
          </motion.div>
          <h2 className="text-5xl sm:text-6xl lg:text-7xl font-black mb-2 text-gray-900 pb-0" style={{ lineHeight: 1.3 }}>
            <motion.span
              className="inline-block"
              initial={{ x: -200, opacity: 0 }}
              animate={inView ? { x: 0, opacity: 1 } : {}}
              transition={{ delay: 0.3, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            >
              Software
            </motion.span>
            {' & '}
            <motion.span
              className="inline-block bg-gradient-to-r from-blue-600 via-purple-600 to-pink-500 bg-clip-text text-transparent"
              initial={{ x: 200, opacity: 0 }}
              animate={inView ? { x: 0, opacity: 1 } : {}}
              transition={{ delay: 0.5, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            >
              Web Application{' '}
            </motion.span>
          </h2>
          <p className="text-xl text-gray-500 max-w-3xl mx-auto">
            Custom platforms and products crafted for real-world performance and scalability.
          </p>
        </motion.div>

        <motion.div
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-7xl mx-auto"
          variants={containerVariants}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
        >
          {visibleProjects.map((project) => (
            <CardWithHover key={project.id} project={project} />
          ))}
        </motion.div>

        {allProjects.length > INITIAL_COUNT && (
          <motion.div
            className="text-center mt-12"
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            transition={{ delay: 0.5 }}
          >
            <Button
              variant="outline"
              size="lg"
              className="border-2 border-blue-500 text-blue-600 hover:bg-blue-50 hover:text-blue-700 px-8 py-4 rounded-xl font-semibold text-base group"
              asChild
            >
              <Link href="/case-studies">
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

export default FeaturedCaseStudiesNew;
