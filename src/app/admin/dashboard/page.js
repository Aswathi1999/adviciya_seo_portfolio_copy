'use client';

import React, { useEffect, useState } from 'react';
import { Code2, Globe, Smartphone, Search, Database, Zap, BookOpen, FolderOpen, TrendingUp } from 'lucide-react';
import { getServices, getProjects } from '@/lib/api';
import Link from 'next/link';

const serviceRoutes = {
  'software-products': '/admin/software',
  'websites-digital-experiences': '/admin/websites',
  'apps': '/admin/apps',
  'seo-aeo': '/admin/seo',
  'odoo-implementation': '/admin/odoo',
  'case-studies': '/admin/case-studies',
  'qa-automation': '/admin/automation',
};

const serviceIcons = {
  'software-products': Code2,
  'websites-digital-experiences': Globe,
  'apps': Smartphone,
  'seo-aeo': Search,
  'odoo-implementation': Database,
  'case-studies': BookOpen,
  'qa-automation': Zap,
};

const serviceColors = {
  'software-products': 'from-blue-500 to-purple-500',
  'websites-digital-experiences': 'from-purple-500 to-pink-500',
  'apps': 'from-cyan-500 to-blue-500',
  'seo-aeo': 'from-emerald-500 to-teal-500',
  'odoo-implementation': 'from-purple-600 to-pink-500',
  'case-studies': 'from-orange-500 to-amber-500',
  'qa-automation': 'from-indigo-500 to-purple-500',
};

export default function DashboardPage() {
  const [services, setServices] = useState([]);
  const [totalProjects, setTotalProjects] = useState(0);
  const [projectCounts, setProjectCounts] = useState({});
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [servicesData, projectsData] = await Promise.all([
          getServices(),
          getProjects(),
        ]);
        setServices(servicesData || []);
        setTotalProjects(projectsData?.length || 0);

        // Count projects per service
        const counts = {};
        (projectsData || []).forEach((p) => {
          const slug = p.service?.slug || p.serviceSlug || '';
          counts[slug] = (counts[slug] || 0) + 1;
        });
        setProjectCounts(counts);
      } catch (err) {
        console.error('Failed to fetch dashboard data:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  if (loading) {
    return (
      <div className="space-y-6">
        <div className="h-8 w-48 bg-gray-200 rounded animate-pulse" />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {[...Array(6)].map((_, i) => (
            <div key={i} className="h-40 bg-gray-200 rounded-xl animate-pulse" />
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
        <p className="text-gray-500 mt-1">Overview of your portfolio content</p>
      </div>

      {/* Total Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        <div className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-500 to-purple-500 flex items-center justify-center">
              <FolderOpen className="w-6 h-6 text-white" />
            </div>
            <div>
              <p className="text-sm text-gray-500">Total Projects</p>
              <p className="text-3xl font-bold text-gray-900">{totalProjects}</p>
            </div>
          </div>
        </div>
        <div className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-emerald-500 to-teal-500 flex items-center justify-center">
              <TrendingUp className="w-6 h-6 text-white" />
            </div>
            <div>
              <p className="text-sm text-gray-500">Service Categories</p>
              <p className="text-3xl font-bold text-gray-900">{services.length}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Services Grid */}
      <div>
        <h2 className="text-lg font-semibold text-gray-900 mb-4">Manage Sections</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service) => {
            const Icon = serviceIcons[service.slug] || FolderOpen;
            const color = serviceColors[service.slug] || 'from-gray-500 to-gray-600';
            const route = serviceRoutes[service.slug] || '/admin/dashboard';
            const projectCount = projectCounts[service.slug] || service.projects?.length || service._count?.projects || 0;

            return (
              <Link
                key={service.id}
                href={route}
                className="group bg-white rounded-xl border border-gray-200 p-6 shadow-sm hover:shadow-lg hover:border-blue-300 transition-all duration-300 hover:-translate-y-0.5"
              >
                <div className="flex items-start justify-between mb-4">
                  <div className={`w-11 h-11 rounded-xl bg-gradient-to-br ${color} flex items-center justify-center shadow-lg`}>
                    <Icon className="w-5 h-5 text-white" />
                  </div>
                  <span className="text-2xl font-bold text-gray-900">{projectCount}</span>
                </div>
                <h3 className="font-semibold text-gray-900 group-hover:text-blue-600 transition-colors mb-1">
                  {service.title}
                </h3>
                <p className="text-sm text-gray-400 line-clamp-2">
                  {service.description || `Manage ${service.title} projects`}
                </p>
              </Link>
            );
          })}
        </div>
      </div>
    </div>
  );
}
