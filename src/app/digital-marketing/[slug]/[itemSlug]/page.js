'use client';

import React, { useState, useEffect, useCallback } from 'react';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import { ArrowLeft, RefreshCw } from 'lucide-react';
import { getDigitalMarketingItem } from '@/lib/api';
import { DM_SITE_LIST_PATH, getCategoryBySlug, getCategoryByValue } from '@/lib/digitalMarketingConstants';
import SafeHtml from '@/components/portfolio/SafeHtml';

export default function DigitalMarketingDetailPage() {
  const { slug: categorySlug, itemSlug: slug } = useParams();
  const urlCategory = getCategoryBySlug(categorySlug);
  const [item, setItem] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const load = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      setItem(await getDigitalMarketingItem(slug));
    } catch (err) {
      setError(err?.response?.status === 404 ? 'notfound' : 'error');
    } finally {
      setLoading(false);
    }
  }, [slug]);

  useEffect(() => {
    load();
  }, [load]);

  const category = getCategoryByValue(item?.category) || urlCategory;
  const backHref = `${DM_SITE_LIST_PATH}${category ? `?tab=${category.tab}` : ''}`;

  return (
    <div className="min-h-screen bg-white">
      <div className="sticky top-0 z-50 border-b border-white/10 bg-black/90 backdrop-blur-xl">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex h-16 items-center justify-between">
            <Link href={backHref} className="flex items-center gap-2 text-white/80 transition-colors hover:text-white">
              <ArrowLeft className="h-5 w-5" />
              <span className="font-medium">Back{category ? ` to ${category.label}` : ''}</span>
            </Link>
            <Link href="/">
              <img src="/images/adviciya logo 11 1.svg" alt="Adviciya" className="h-8 w-auto" />
            </Link>
          </div>
        </div>
      </div>

      <main className="container mx-auto max-w-4xl px-4 py-10 sm:px-6">
        {loading && (
          <div className="space-y-6">
            <div className="h-10 w-2/3 animate-pulse rounded bg-gray-200" />
            <div className="aspect-[16/9] animate-pulse rounded-2xl bg-gray-200" />
            <div className="h-40 animate-pulse rounded bg-gray-200" />
          </div>
        )}

        {!loading && error && (
          <div className="py-20 text-center">
            <p className="mb-4 text-gray-600">
              {error === 'notfound' ? 'This item could not be found.' : 'Something went wrong while loading this page.'}
            </p>
            {error === 'error' ? (
              <button onClick={load} className="inline-flex items-center gap-2 rounded-lg bg-orange-500 px-4 py-2 text-sm font-medium text-white hover:bg-orange-600">
                <RefreshCw className="h-4 w-4" /> Retry
              </button>
            ) : (
              <Link href={backHref} className="text-sm font-medium text-orange-600 hover:underline">
                Back to list
              </Link>
            )}
          </div>
        )}

        {!loading && item && (
          <article>
            {category && (
              <span className="mb-3 inline-block text-xs font-bold uppercase tracking-[0.2em] text-orange-600">{category.label}</span>
            )}
            <h1 className="mb-6 text-3xl font-black leading-tight text-gray-900 sm:text-4xl lg:text-5xl">{item.title}</h1>

            {item.image && (
              <img src={item.image} alt={item.title} className="mb-8 w-full rounded-2xl border border-gray-200 object-cover shadow-md" />
            )}

            <dl className="mb-8 grid gap-4 rounded-2xl border border-gray-200 bg-gray-50 p-5 sm:grid-cols-3">
              <div>
                <dt className="text-xs font-semibold uppercase tracking-wide text-gray-500">Industry</dt>
                <dd className="mt-1 font-medium text-gray-900">{item.industry}</dd>
              </div>
              <div>
                <dt className="text-xs font-semibold uppercase tracking-wide text-gray-500">Website Type</dt>
                <dd className="mt-1 font-medium text-gray-900">{item.websiteType}</dd>
              </div>
              <div>
                <dt className="text-xs font-semibold uppercase tracking-wide text-gray-500">Category</dt>
                <dd className="mt-1 font-medium text-gray-900">{category?.label || item.category}</dd>
              </div>
              <div className="sm:col-span-3">
                <dt className="text-xs font-semibold uppercase tracking-wide text-gray-500">Services</dt>
                <dd className="mt-2 flex flex-wrap gap-1.5">
                  {(item.services || []).map((s) => (
                    <span key={s} className="rounded-md border border-orange-200 bg-orange-50 px-2.5 py-1 text-xs font-medium text-orange-700">
                      {s}
                    </span>
                  ))}
                </dd>
              </div>
            </dl>

            <SafeHtml html={item.description} />

            <div className="mt-12 border-t border-gray-200 pt-6">
              <Link href={backHref} className="inline-flex items-center gap-2 text-sm font-semibold text-orange-600 hover:underline">
                <ArrowLeft className="h-4 w-4" /> Back{category ? ` to ${category.label}` : ''}
              </Link>
            </div>
          </article>
        )}
      </main>
    </div>
  );
}
