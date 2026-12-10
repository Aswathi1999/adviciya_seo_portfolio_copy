'use client';

import { useState, useEffect, startTransition } from 'react';
import { preload } from 'react-dom';
import {
  softwareProjects as mockSoftware,
  websites as mockWebsites,
  apps as mockApps,
  seoProjects as mockSeo,
  odooProjects as mockOdoo,
  caseStudiesProjects as mockCaseStudies,
  automationProjects as mockAutomation,
} from '../data/mock';

const API_BASE = `${process.env.NEXT_PUBLIC_BACKEND_URL}/api`;

// Map API project to the shape each component expects
function mapSoftwareProject(p) {
  return {
    id: p.id,
    name: p.title,
    tagline: p.metadata?.category || '',
    description: p.description || '',
    tags: p.metadata?.tags || [],
    outcomes: p.metadata?.features || [],
    link: p.externalUrl || '#',
    image: p.image || 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=1200&q=80',
    category: 'software',
    featured: true,
    order: p.sortOrder || 1,
  };
}

function mapWebsite(p) {
  return {
    id: p.id,
    name: p.title,
    client: p.title,
    type: p.metadata?.type || 'Website',
    url: p.externalUrl || p.metadata?.websiteUrl || '#',
    tags: Array.isArray(p.metadata?.category) ? p.metadata.category : (p.metadata?.tags || []),
    description: p.description || '',
    image: p.image || 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=1200&q=80',
  };
}

function mapApp(p) {
  return {
    id: p.id,
    name: p.title,
    description: p.description || '',
    platforms: p.metadata?.platforms || [],
    tags: p.metadata?.categories || p.metadata?.tags || [],
    image: p.image || 'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=1200&q=80',
  };
}

function mapSeo(p) {
  return {
    id: p.id,
    name: p.title,
    clientName: p.metadata?.clientName || '',
    url: p.externalUrl || p.metadata?.websiteUrl || '#',
    country: p.metadata?.country || '',
    tags: p.metadata?.tags || [],
    outcome: p.description || '',
    projectOverview: p.metadata?.projectOverview || '',
    metric: p.metadata?.metric || '',
    resultsImages: p.metadata?.resultsImages || [],
    performanceImages: p.metadata?.performanceImages || [],
  };
}

function mapOdoo(p) {
  return {
    id: p.id,
    name: p.title,
    client: p.title,
    description: p.description || '',
    tags: p.metadata?.tags || [],
    modules: p.metadata?.modules || [],
    outcomes: p.metadata?.benefits || [],
    image: p.image || 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=1200&q=80',
  };
}

function mapCaseStudy(p) {
  return {
    id: p.id,
    slug: p.metadata?.slug || p.title?.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '') || '',
    name: p.title,
    client: p.metadata?.client || p.title,
    tags: p.metadata?.tags || [],
    featured: p.metadata?.featured === 'yes',
    shortDescription: p.metadata?.shortDescription || p.description || '',
    fullContent: p.metadata?.fullContent || '',
    link: p.externalUrl || '#',
    thumbnail: p.image || '',
  };
}

function mapAutomation(p) {
  return {
    id: p.id,
    name: p.title,
    description: p.description || '',
    tags: p.metadata?.categories || [],
    technologies: p.metadata?.techStack || [],
    outcomes: p.metadata?.features || [],
  };
}

const slugMap = {
  software: { slug: 'software-products', mapper: mapSoftwareProject, fallback: mockSoftware },
  websites: { slug: 'websites-digital-experiences', mapper: mapWebsite, fallback: mockWebsites },
  apps: { slug: 'apps', mapper: mapApp, fallback: mockApps },
  seo: { slug: 'seo-aeo', mapper: mapSeo, fallback: mockSeo },
  odoo: { slug: 'odoo-implementation', mapper: mapOdoo, fallback: mockOdoo },
  casestudies: { slug: 'case-studies', mapper: mapCaseStudy, fallback: mockCaseStudies },
  automation: { slug: 'qa-automation', mapper: mapAutomation, fallback: mockAutomation },
};

export default function usePortfolioData() {
  // Emits <link rel="preload" as="fetch"> in the server HTML so the request starts while the
  // page is still parsing; the fetch below then reuses that response instead of starting late.
  if (process.env.NEXT_PUBLIC_BACKEND_URL) {
    preload(`${API_BASE}/projects`, { as: 'fetch', crossOrigin: 'anonymous' });
  }

  const [data, setData] = useState({
    software: null,
    websites: null,
    apps: null,
    seo: null,
    odoo: null,
    casestudies: null,
    automation: null,
    loading: true,
  });

  useEffect(() => {
    const fetchAll = async () => {
      try {
        const res = await fetch(`${API_BASE}/projects`);
        if (!res.ok) throw new Error('API failed');
        const json = await res.json();
        const projects = json.data || [];

        // Group projects by service slug
        const grouped = {};
        for (const p of projects) {
          const serviceSlug = p.service?.slug || '';
          if (!grouped[serviceSlug]) grouped[serviceSlug] = [];
          grouped[serviceSlug].push(p);
        }

        // Map each group to the component's expected shape, fall back to mock if empty
        const result = {};
        for (const [key, config] of Object.entries(slugMap)) {
          const raw = grouped[config.slug] || [];
          result[key] = raw.length > 0
            ? raw.sort((a, b) => (a.sortOrder || 99) - (b.sortOrder || 99)).map(config.mapper)
            : config.fallback;
        }

        // Non-urgent: lets React render all sections in chunks instead of one long blocking task
        startTransition(() => setData({ ...result, loading: false }));
      } catch (err) {
        console.warn('Failed to fetch portfolio data from API, using mock data:', err.message);
        // On error, populate all categories with fallback mock data
        const fallbackResult = {};
        for (const [key, config] of Object.entries(slugMap)) {
          fallbackResult[key] = config.fallback;
        }
        startTransition(() => setData({ ...fallbackResult, loading: false }));
      }
    };

    fetchAll();
  }, []);

  return data;
}
