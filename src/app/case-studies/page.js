'use client';

import React, { useState, useEffect } from 'react';
import useTouchHover from '@/hooks/useTouchHover';
import { motion } from 'framer-motion';
import { softwareProjects as mockProjects } from '@/data/mock';
import { Badge } from '@/components/ui/badge';
import { ArrowLeft } from 'lucide-react';
import { useInView } from 'react-intersection-observer';
import Link from 'next/link';
import useApiProjects from '@/hooks/useApiProjects';
import ProjectPreviewImage from '@/components/portfolio/ProjectPreviewImage';

const cardVariants = {
  hidden: { opacity: 0, y: 60, scale: 0.95 },
  visible: {
    opacity: 1, y: 0, scale: 1,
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
      <div className="h-full rounded-2xl bg-white border border-gray-200/80 p-4 hover:border-blue-400 transition-all duration-500 hover:shadow-xl hover:shadow-blue-500/10 relative overflow-hidden">
        <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
          <div className="absolute inset-0 bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50" />
        </div>

        <div className="relative h-36 mb-4 rounded-xl overflow-hidden bg-gray-100">
          <ProjectPreviewImage project={project} isHovered={isHovered} />
        </div>

        <div className="relative z-10">
          <h3 className="text-lg font-bold mb-1 text-gray-900 group-hover:text-blue-600 transition-colors duration-300">
            {project.name}
          </h3>
          <p className="text-xs text-blue-600 mb-2 font-medium">{project.tagline}</p>
          <p className="text-gray-500 mb-3 text-xs leading-relaxed">{project.description}</p>

          <div className="flex flex-wrap gap-1.5 mb-3">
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

          <div className="mb-3 space-y-1.5">
            {project.outcomes.map((outcome, idx) => (
              <div key={idx} className="flex items-start space-x-2 text-xs">
                <div className="w-1.5 h-1.5 rounded-full bg-gradient-to-r from-blue-500 to-purple-500 mt-1.5 flex-shrink-0" />
                <span className="text-gray-600">{outcome}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </motion.div>
  );
};

const mapSoftware = (p) => ({
  id: p.id, name: p.title, tagline: p.metadata?.category || '',
  description: p.description || '', tags: p.metadata?.tags || [],
  outcomes: p.metadata?.features || [], link: p.externalUrl || '#',
  image: p.image || 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=1200&q=80',
  category: 'software', featured: true, order: p.sortOrder || 1,
});

export default function CaseStudiesPage() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.05 });
  const { data: softwareProjects, loading } = useApiProjects('software-products', mockProjects, mapSoftware);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.1 } },
  };

  return (
    <div className="min-h-screen bg-[#f0f2f5]">
      <div className="sticky top-0 z-50 bg-black/90 backdrop-blur-xl border-b border-white/10">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <Link href="/" className="flex items-center gap-2 text-white/80 hover:text-white transition-colors">
              <ArrowLeft className="w-5 h-5" />
              <span className="font-medium">Back to Home</span>
            </Link>
            <Link href="/">
              <img src="/images/adviciya logo 11 1.svg" alt="Adviciya" className="h-8 w-auto" />
            </Link>
          </div>
        </div>
      </div>

      <section ref={ref} className="pt-6 pb-24 px-4 relative">
        <div className="absolute inset-0 bg-gradient-to-b from-blue-50/40 via-transparent to-purple-50/40 pointer-events-none" />

        <div className="container mx-auto relative z-10">
          <motion.div
            className="text-center mb-20"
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
            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-black mb-6 text-gray-900 pb-2" style={{ lineHeight: 1.3 }}>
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
                Digital Products
              </motion.span>
            </h1>
            <p className="text-xl text-gray-500 max-w-3xl mx-auto">
              Custom platforms and products crafted for real-world performance and scalability.
            </p>
          </motion.div>

          {(loading || !softwareProjects) ? (
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 max-w-5xl mx-auto">
              {[0, 1, 2].map((i) => (
                <div key={i} className="rounded-2xl bg-gray-300 animate-pulse h-[140px] sm:h-[180px]" />
              ))}
            </div>
          ) : (
            <motion.div
              className="grid md:grid-cols-2 lg:grid-cols-3 gap-5 max-w-7xl mx-auto"
              variants={containerVariants}
              initial="hidden"
              animate={inView ? 'visible' : 'hidden'}
            >
              {softwareProjects.map((project) => (
                <CardWithHover key={project.id} project={project} />
              ))}
            </motion.div>
          )}
        </div>
      </section>
    </div>
  );
}
