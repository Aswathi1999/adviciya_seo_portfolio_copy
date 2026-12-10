'use client';

import React, { useState, useEffect, useCallback } from 'react';
import Link from 'next/link';
import { Plus, Pencil, Trash2, Search, ChevronLeft, ChevronRight, ImageOff } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useToast } from '@/hooks/use-toast';
import { getDigitalMarketingItems, deleteDigitalMarketingItem } from '@/lib/api';
import { DM_ADMIN_BASE_PATH, DM_PAGE_SIZE_ADMIN } from '@/lib/digitalMarketingConstants';
import DeleteConfirmDialog from './DeleteConfirmDialog';

const formatDate = (d) =>
  d ? new Date(d).toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' }) : '—';

export default function DigitalMarketingList({ category }) {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [debounced, setDebounced] = useState('');
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [toDelete, setToDelete] = useState(null);
  const [deleting, setDeleting] = useState(false);
  const { toast } = useToast();

  useEffect(() => {
    const t = setTimeout(() => {
      setDebounced(search.trim());
      setPage(1);
    }, 350);
    return () => clearTimeout(t);
  }, [search]);

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const res = await getDigitalMarketingItems({
        admin: true,
        category: category.value,
        page,
        limit: DM_PAGE_SIZE_ADMIN,
        search: debounced,
      });
      setItems(res.items);
      setTotalPages(res.totalPages);
    } catch {
      toast({ title: 'Error', description: 'Failed to load items', variant: 'destructive' });
    } finally {
      setLoading(false);
    }
  }, [category.value, page, debounced, toast]);

  useEffect(() => {
    load();
  }, [load]);

  const confirmDelete = async () => {
    setDeleting(true);
    try {
      await deleteDigitalMarketingItem(toDelete.id);
      toast({ title: 'Deleted', description: `"${toDelete.title}" was deleted.` });
      setToDelete(null);
      if (items.length === 1 && page > 1) setPage(page - 1);
      else load();
    } catch (err) {
      toast({
        title: 'Delete failed',
        description: err?.response?.data?.message || 'Could not delete the item.',
        variant: 'destructive',
      });
    } finally {
      setDeleting(false);
    }
  };

  const base = `${DM_ADMIN_BASE_PATH}/${category.slug}`;

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">{category.label}</h2>
          <p className="text-sm text-gray-500">Manage {category.label} shown in the Digital Marketing section.</p>
        </div>
        <Link href={`${base}/new`}>
          <Button className="bg-blue-600 hover:bg-blue-700 text-white">
            <Plus className="mr-2 h-4 w-4" /> Add New
          </Button>
        </Link>
      </div>

      <div className="relative max-w-sm">
        <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
        <Input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search by title..." className="pl-9" />
      </div>

      <div className="overflow-x-auto rounded-xl border border-gray-200 bg-white">
        <table className="w-full min-w-[820px] text-left text-sm">
          <thead className="border-b border-gray-200 bg-gray-50 text-xs uppercase tracking-wide text-gray-500">
            <tr>
              <th className="px-4 py-3">Image</th>
              <th className="px-4 py-3">Title</th>
              <th className="px-4 py-3">Industry</th>
              <th className="px-4 py-3">Website Type</th>
              <th className="px-4 py-3">Services</th>
              <th className="px-4 py-3">Created</th>
              <th className="px-4 py-3 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {loading &&
              [0, 1, 2, 3].map((i) => (
                <tr key={i}>
                  <td colSpan={7} className="px-4 py-4">
                    <div className="h-10 animate-pulse rounded bg-gray-100" />
                  </td>
                </tr>
              ))}
            {!loading && items.length === 0 && (
              <tr>
                <td colSpan={7} className="px-4 py-16 text-center text-gray-500">
                  {debounced ? `No results for "${debounced}".` : `No ${category.label} yet. Click "Add New" to create one.`}
                </td>
              </tr>
            )}
            {!loading &&
              items.map((item) => (
                <tr key={item.id} className="hover:bg-gray-50">
                  <td className="px-4 py-3">
                    {item.image ? (
                      <img src={item.image} alt={item.title} className="h-12 w-16 rounded-md object-cover" />
                    ) : (
                      <div className="flex h-12 w-16 items-center justify-center rounded-md bg-gray-100 text-gray-400">
                        <ImageOff size={16} />
                      </div>
                    )}
                  </td>
                  <td className="px-4 py-3 font-medium text-gray-900">{item.title}</td>
                  <td className="px-4 py-3 text-gray-600">{item.industry}</td>
                  <td className="px-4 py-3 text-gray-600">{item.websiteType}</td>
                  <td className="px-4 py-3">
                    <div className="flex flex-wrap gap-1">
                      {(item.services || []).map((s) => (
                        <span key={s} className="rounded bg-blue-50 px-1.5 py-0.5 text-xs text-blue-700">
                          {s}
                        </span>
                      ))}
                    </div>
                  </td>
                  <td className="whitespace-nowrap px-4 py-3 text-gray-500">{formatDate(item.createdAt)}</td>
                  <td className="px-4 py-3">
                    <div className="flex justify-end gap-1">
                      <Link href={`${base}/${item.id}/edit`} aria-label="Edit" className="rounded-md p-2 text-gray-500 hover:bg-blue-50 hover:text-blue-600">
                        <Pencil size={16} />
                      </Link>
                      <button type="button" aria-label="Delete" onClick={() => setToDelete(item)} className="rounded-md p-2 text-gray-500 hover:bg-red-50 hover:text-red-600">
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
          </tbody>
        </table>
      </div>

      {totalPages > 1 && (
        <div className="flex items-center justify-end gap-3 text-sm text-gray-600">
          <span>
            Page {page} of {totalPages}
          </span>
          <Button variant="outline" size="sm" disabled={page <= 1 || loading} onClick={() => setPage(page - 1)}>
            <ChevronLeft className="h-4 w-4" />
          </Button>
          <Button variant="outline" size="sm" disabled={page >= totalPages || loading} onClick={() => setPage(page + 1)}>
            <ChevronRight className="h-4 w-4" />
          </Button>
        </div>
      )}

      <DeleteConfirmDialog
        isOpen={!!toDelete}
        onClose={() => setToDelete(null)}
        onConfirm={confirmDelete}
        loading={deleting}
        title="Delete Item"
        message={`Are you sure you want to delete "${toDelete?.title}"? This action cannot be undone.`}
      />
    </div>
  );
}
