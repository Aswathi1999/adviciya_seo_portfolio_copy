'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, BookOpen, ExternalLink } from 'lucide-react';
import { caseStudiesProjects as mockProjects } from '@/data/mock';
import { useInView } from 'react-intersection-observer';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import useApiProjects from '@/hooks/useApiProjects';

const mapCaseStudy = (p) => ({
  id: p.id,
  slug: p.metadata?.slug || p.title?.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '') || '',
  name: p.title,
  client: p.metadata?.client || p.title,
  tags: p.metadata?.tags || [],
  shortDescription: p.metadata?.shortDescription || p.description || '',
  fullContent: p.metadata?.fullContent || '',
  link: p.externalUrl || '#',
  thumbnail: p.image || '',
});

/* ── Simple markdown renderer ── */
const RenderContent = ({ content }) => {
  if (!content) return null;

  const lines = content.split('\n');
  const elements = [];
  let bulletBuffer = [];
  let key = 0;

  const flushBullets = () => {
    if (bulletBuffer.length > 0) {
      elements.push(
        <ul key={key++} className="space-y-2 my-4 pl-1">
          {bulletBuffer.map((item, i) => (
            <li key={i} className="flex items-start gap-3 text-gray-700 leading-relaxed">
              <span className="w-2 h-2 rounded-full bg-orange-500 mt-2 flex-shrink-0" />
              <span dangerouslySetInnerHTML={{ __html: parseBold(item) }} />
            </li>
          ))}
        </ul>
      );
      bulletBuffer = [];
    }
  };

  const parseBold = (text) => {
    return text.replace(/\*\*(.+?)\*\*/g, '<strong class="font-semibold text-gray-900">$1</strong>');
  };

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];

    if (line.startsWith('## ')) {
      flushBullets();
      elements.push(
        <h2 key={key++} className="text-2xl font-black text-gray-900 mt-10 mb-4 first:mt-0 flex items-center gap-3">
          <span className="w-1 h-7 rounded-full bg-gradient-to-b from-orange-500 to-amber-500" />
          {line.slice(3)}
        </h2>
      );
    } else if (line.startsWith('### ')) {
      flushBullets();
      elements.push(
        <h3 key={key++} className="text-lg font-bold text-gray-800 mt-6 mb-3">
          {line.slice(4)}
        </h3>
      );
    } else if (line.startsWith('- ')) {
      bulletBuffer.push(line.slice(2));
    } else if (line.trim() === '') {
      flushBullets();
    } else {
      flushBullets();
      elements.push(
        <p key={key++} className="text-gray-700 leading-relaxed mb-4" dangerouslySetInnerHTML={{ __html: parseBold(line) }} />
      );
    }
  }
  flushBullets();

  return <>{elements}</>;
};

export default function CaseStudyDetailPage() {
  const { slug } = useParams();
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.05 });
  const { data: apiProjects, loading } = useApiProjects('case-studies', mockProjects, mapCaseStudy);

  const project = apiProjects?.find(p => p.slug === slug);

  if (loading) {
    return (
      <div className="min-h-screen bg-white">
        <div className="sticky top-0 z-50 bg-black/90 backdrop-blur-xl border-b border-white/10">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between h-16">
              <Link href="/case-studies-showcase" className="flex items-center gap-2 text-white/80 hover:text-white transition-colors">
                <ArrowLeft className="w-5 h-5" />
                <span className="font-medium">All Case Studies</span>
              </Link>
              <Link href="/"><img src="/images/adviciya logo 11 1.svg" alt="Adviciya" className="h-8 w-auto" /></Link>
            </div>
          </div>
        </div>
        <div className="bg-gradient-to-r from-orange-500 to-amber-500 py-16 sm:py-20 px-4">
          <div className="container mx-auto max-w-4xl">
            <div className="h-6 w-32 bg-white/20 rounded animate-pulse mb-4" />
            <div className="h-10 w-3/4 bg-white/20 rounded animate-pulse mb-3" />
            <div className="h-5 w-48 bg-white/20 rounded animate-pulse" />
          </div>
        </div>
        <div className="container mx-auto max-w-4xl px-4 py-12 space-y-6">
          <div className="h-4 w-full bg-gray-100 rounded animate-pulse" />
          <div className="h-4 w-5/6 bg-gray-100 rounded animate-pulse" />
          <div className="h-4 w-4/5 bg-gray-100 rounded animate-pulse" />
          <div className="h-4 w-full bg-gray-100 rounded animate-pulse" />
          <div className="h-4 w-3/4 bg-gray-100 rounded animate-pulse" />
        </div>
      </div>
    );
  }

  if (!project) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-4xl font-black text-gray-900 mb-4">Case Study Not Found</h1>
          <Link href="/case-studies-showcase" className="text-orange-600 hover:underline font-medium">
            View all case studies
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <div className="sticky top-0 z-50 bg-black/90 backdrop-blur-xl border-b border-white/10">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <Link href="/case-studies-showcase" className="flex items-center gap-2 text-white/80 hover:text-white transition-colors">
              <ArrowLeft className="w-5 h-5" />
              <span className="font-medium">All Case Studies</span>
            </Link>
            <Link href="/">
              <img src="/images/adviciya logo 11 1.svg" alt="Adviciya" className="h-8 w-auto" />
            </Link>
          </div>
        </div>
      </div>

      <article ref={ref} className="relative">
        {/* Hero banner */}
        <div className="bg-gradient-to-r from-orange-500 to-amber-500 py-16 sm:py-20 px-4">
          <div className="container mx-auto max-w-4xl">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7 }}
            >
              <div className="flex items-center gap-3 mb-3">
                <BookOpen className="w-5 h-5 text-white/80" />
                <span className="text-sm font-bold text-white/80 uppercase tracking-widest">Case Study</span>
              </div>
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white leading-tight mb-3">
                {project.name}
              </h1>
              <p className="text-lg text-white/80 mb-5">Client: {project.client}</p>
              <div className="flex flex-wrap gap-2">
                {project.tags.map((tag, idx) => (
                  <span key={idx} className="text-xs px-3 py-1 rounded-full font-semibold bg-white/20 text-white border border-white/30">
                    {tag}
                  </span>
                ))}
              </div>
            </motion.div>
          </div>
        </div>

        {/* Content */}
        <div className="container mx-auto max-w-4xl px-4 py-12">
          <div className="lg:grid lg:grid-cols-[1fr_200px] lg:gap-12">
            {/* Main article content */}
            <motion.div
              className="prose-custom"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              <RenderContent content={project.fullContent} />
            </motion.div>

            {/* Sidebar */}
            <aside className="hidden lg:block">
              <div className="sticky top-24">
                {project.link && project.link !== '#' && (
                  <a
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-sm font-semibold text-orange-600 hover:underline mb-6"
                  >
                    <ExternalLink className="w-4 h-4" />
                    Visit Project
                  </a>
                )}

                <div className="bg-orange-50 rounded-xl p-4 border border-orange-200">
                  <h3 className="text-xs font-bold text-orange-700 uppercase tracking-widest mb-2">Client</h3>
                  <p className="text-sm text-gray-800 font-medium">{project.client}</p>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </article>
    </div>
  );
}
