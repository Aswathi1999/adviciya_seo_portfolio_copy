'use client';

import React, { useState, useEffect, useMemo } from 'react';
import dynamic from 'next/dynamic';

// Above-fold — loaded immediately
import HeroNew from '../components/portfolio/HeroNew';
import FilterBar from '../components/portfolio/FilterBar';
import WebsiteShowcase from '../components/portfolio/WebsiteShowcase';
import HeaderNew from '../components/portfolio/HeaderNew';

// Compact placeholder used while a dynamic-import chunk is downloading.
// Each section's own loading state (rendered after the chunk loads) is also
// compact, so the visible shimmer never fills the screen.
const SectionSkeleton = ({ h = 'h-24' }) => (
  <div className={`${h} w-full animate-pulse bg-gray-100 dark:bg-gray-800/40`} />
);

// Below-fold — split into separate chunks, JS downloads as user scrolls
const FeaturedCaseStudiesNew = dynamic(() => import('../components/portfolio/FeaturedCaseStudiesNew'), { loading: () => <SectionSkeleton h="h-32" /> });
const AppsShowcase = dynamic(() => import('../components/portfolio/AppsShowcase'), { loading: () => <SectionSkeleton h="h-32" /> });
const SEOShowcase = dynamic(() => import('../components/portfolio/SEOShowcase'), { loading: () => <SectionSkeleton h="h-32" /> });
const OdooShowcase = dynamic(() => import('../components/portfolio/OdooShowcase'), { loading: () => <SectionSkeleton h="h-32" /> });
const CaseStudiesShowcase = dynamic(() => import('../components/portfolio/CaseStudiesShowcase'), { loading: () => <SectionSkeleton h="h-32" /> });
const AutomationShowcase = dynamic(() => import('../components/portfolio/AutomationShowcase'), { loading: () => <SectionSkeleton h="h-32" /> });
const ProcessSnapshot = dynamic(() => import('../components/portfolio/ProcessSnapshot'), { loading: () => <SectionSkeleton h="h-24" /> });
const CTASection = dynamic(() => import('../components/portfolio/CTASection'), { loading: () => <SectionSkeleton h="h-24" /> });
const Footer = dynamic(() => import('../components/portfolio/Footer'), { loading: () => <SectionSkeleton h="h-20" /> });

import { categories } from '../data/mock';
import usePortfolioData from '../hooks/usePortfolioData';
import usePauseOffscreenAnimations from '../hooks/usePauseOffscreenAnimations';

const PortfolioPage = () => {
  const [activeFilter, setActiveFilter] = useState('all');
  const portfolioData = usePortfolioData();
  usePauseOffscreenAnimations();

  useEffect(() => {
    window.scrollTo(0, 0);

    // IntersectionObserver replaces the previous scroll listener that read
    // offsetTop/offsetHeight on 7 sections every rAF tick (forced layout each
    // frame). The observer fires only when a section crosses the threshold,
    // off the scroll thread, with no layout reads.
    // Must match render order in JSX below so the early-break loop works.
    const sectionMap = [
      { id: 'websites', selector: 'websites-section' },
      { id: 'software', selector: 'featured-section' },
      { id: 'apps', selector: 'apps-section' },
      { id: 'seo', selector: 'seo-section' },
      { id: 'odoo', selector: 'odoo-section' },
      { id: 'casestudies', selector: 'casestudies-section' },
      { id: 'automation', selector: 'automation-section' },
    ];

    // Scroll-spy: pick the section whose top has crossed a trigger line just
    // under the sticky header + FilterBar. Direct geometry handles any section
    // size and works as next/dynamic chunks land in the DOM.
    let ticking = false;
    const update = () => {
      ticking = false;
      const trigger = 200; // header (80) + filter bar (~70) + margin
      let current = null;
      for (const { id, selector } of sectionMap) {
        const el = document.getElementById(selector);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top - trigger <= 0) current = id;
        else break;
      }
      // Bottom of page → force the last section active (so Automation
      // highlights when its tail is in view but its top is above the trigger).
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) {
        current = sectionMap[sectionMap.length - 1].id;
      }
      if (current) setActiveFilter(current);
    };

    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(update);
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });

    // Re-run as dynamically imported sections land in the DOM.
    const mutationObserver = new MutationObserver(onScroll);
    mutationObserver.observe(document.body, { childList: true, subtree: true });

    update();

    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      mutationObserver.disconnect();
    };
  }, []);

  const handleFilterChange = (filterId) => {
    setActiveFilter(filterId);
    const sectionMap = {
      software: 'featured-section',
      websites: 'websites-section',
      apps: 'apps-section',
      seo: 'seo-section',
      odoo: 'odoo-section',
      casestudies: 'casestudies-section',
      automation: 'automation-section'
    };
    
    if (sectionMap[filterId]) {
      const element = document.getElementById(sectionMap[filterId]);
      if (element) {
        const offset = 150; // header (80px) + filter bar (~70px)
        const elementPosition = element.getBoundingClientRect().top;
        const offsetPosition = elementPosition + window.pageYOffset - offset;

        window.scrollTo({
          top: offsetPosition,
          behavior: 'smooth'
        });
      }
    }
  };

  // Header/hero and the sections don't depend on activeFilter. Memoizing the elements means a
  // scroll-spy update re-renders only FilterBar instead of the whole page mid-scroll.
  const topSections = useMemo(() => (
    <>
      <HeaderNew />

      <HeroNew portfolioData={portfolioData} />
    </>
  ), [portfolioData]);

  const sections = useMemo(() => (
    <>
      <WebsiteShowcase websites={portfolioData.websites} loading={portfolioData.loading} />
      <div className="cv-auto"><FeaturedCaseStudiesNew projects={portfolioData.software} loading={portfolioData.loading} /></div>
      <div className="cv-auto"><AppsShowcase apps={portfolioData.apps} loading={portfolioData.loading} /></div>
      <div className="cv-auto"><SEOShowcase projects={portfolioData.seo} loading={portfolioData.loading} /></div>
      <div className="cv-auto"><OdooShowcase projects={portfolioData.odoo} loading={portfolioData.loading} /></div>
      <div className="cv-auto"><CaseStudiesShowcase projects={portfolioData.casestudies} loading={portfolioData.loading} /></div>
      <div className="cv-auto"><AutomationShowcase projects={portfolioData.automation} loading={portfolioData.loading} /></div>

      <div className="cv-auto"><ProcessSnapshot /></div>

      <div className="cv-auto"><CTASection /></div>

      <Footer />
    </>
  ), [portfolioData]);

  return (
    <div className="portfolio-page relative bg-background text-foreground overflow-hidden min-h-screen">
      {/* Animated background gradient - adapts to theme */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden opacity-40 dark:opacity-100">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-950/20 via-background to-purple-950/20" />
      </div>

      {topSections}

      <FilterBar
        categories={categories}
        activeFilter={activeFilter}
        onFilterChange={handleFilterChange}
      />

      {sections}
    </div>
  );
};

export default PortfolioPage;
