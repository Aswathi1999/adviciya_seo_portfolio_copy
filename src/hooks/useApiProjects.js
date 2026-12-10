'use client';

import { useState, useEffect } from 'react';
import { preload } from 'react-dom';

const API_BASE = `${process.env.NEXT_PUBLIC_BACKEND_URL}/api`;

/**
 * Fetches projects from the API by service slug.
 * Falls back to the provided mock data if the API fails.
 * @param {string} serviceSlug - e.g. 'software-products'
 * @param {Array} fallbackData - mock data to use if API fails
 * @param {function} mapper - transforms API project to the shape the component expects
 */
export default function useApiProjects(serviceSlug, fallbackData, mapper) {
  // Start the request from the server HTML instead of after hydration (same URL as the fetch below)
  if (process.env.NEXT_PUBLIC_BACKEND_URL) {
    preload(`${API_BASE}/projects?serviceSlug=${serviceSlug}`, { as: 'fetch', crossOrigin: 'anonymous' });
  }

  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await fetch(`${API_BASE}/projects?serviceSlug=${serviceSlug}`);
        if (!res.ok) throw new Error('API failed');
        const json = await res.json();
        const projects = json.data || [];
        if (projects.length > 0) {
          setData(
            projects
              .sort((a, b) => (a.sortOrder || 99) - (b.sortOrder || 99))
              .map(mapper)
          );
        } else {
          setData(fallbackData);
        }
      } catch {
        setData(fallbackData);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [serviceSlug, mapper]);

  return { data, loading };
}
