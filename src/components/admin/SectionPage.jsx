'use client';

import React, { useState, useEffect, useCallback } from 'react';
import { getServices, createService } from '@/lib/api';
import ProjectManager from './ProjectManager';
import { RefreshCw } from 'lucide-react';

export default function SectionPage({ serviceSlug, title }) {
  const [serviceId, setServiceId] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchOrCreateService = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const services = await getServices();
      const service = services?.find((s) => s.slug === serviceSlug);
      if (service) {
        setServiceId(service.id);
      } else {
        // Service doesn't exist in DB - try to create it
        try {
          const newService = await createService({
            title: title,
            slug: serviceSlug,
            description: `Manage ${title} projects`,
          });
          if (newService?.id) {
            setServiceId(newService.id);
          } else {
            setError(`Service "${serviceSlug}" could not be created. The backend may not support auto-creation. Please create a service with slug "${serviceSlug}" manually in the database.`);
          }
        } catch (createErr) {
          console.error('Failed to create service:', createErr);
          setError(`Service "${serviceSlug}" does not exist yet. Auto-creation failed: ${createErr?.response?.data?.message || createErr.message}. Please create it manually in the backend.`);
        }
      }
    } catch (err) {
      console.error('Failed to fetch services:', err);
      setError('Could not connect to the server. Please check your connection and try again.');
    } finally {
      setLoading(false);
    }
  }, [serviceSlug, title]);

  useEffect(() => {
    fetchOrCreateService();
  }, [fetchOrCreateService]);

  if (loading) {
    return (
      <div className="space-y-6">
        <div className="h-8 w-64 bg-gray-200 rounded animate-pulse" />
        <div className="h-96 bg-gray-200 rounded-xl animate-pulse" />
      </div>
    );
  }

  if (error || !serviceId) {
    return (
      <div className="text-center py-20 max-w-lg mx-auto">
        <div className="bg-red-50 border border-red-200 rounded-xl p-6 mb-4">
          <p className="text-red-700 text-sm">{error || 'Service not found.'}</p>
        </div>
        <button
          onClick={fetchOrCreateService}
          className="inline-flex items-center gap-2 px-4 py-2 bg-blue-600 text-white text-sm font-medium rounded-lg hover:bg-blue-700 transition-colors"
        >
          <RefreshCw className="w-4 h-4" />
          Retry
        </button>
      </div>
    );
  }

  return <ProjectManager serviceSlug={serviceSlug} serviceId={serviceId} title={title} />;
}
