'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { ArrowLeft, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useToast } from '@/hooks/use-toast';
import { getDigitalMarketingItem, createDigitalMarketingItem, updateDigitalMarketingItem } from '@/lib/api';
import { DM_ADMIN_BASE_PATH, DM_CATEGORIES } from '@/lib/digitalMarketingConstants';
import FileImageUpload from './FileImageUpload';
import RichTextEditor from './RichTextEditor';
import TagInput from './TagInput';

const emptyForm = (category) => ({
  title: '',
  industry: '',
  category,
  websiteType: '',
  services: [],
  description: '',
});

const Field = ({ label, error, children, hint }) => (
  <div>
    <label className="mb-1 block text-sm font-semibold text-gray-900">{label} *</label>
    {hint && <p className="mb-1.5 text-xs text-gray-400">{hint}</p>}
    {children}
    {error && <p className="mt-1 text-xs text-red-600">{error}</p>}
  </div>
);

// Server errors may be { errors: { field: msg } }, { errors: [{ field|path, message }] } or just { message }
const parseServerErrors = (err) => {
  const data = err?.response?.data;
  const out = {};
  const list = data?.errors || data?.error?.details || data?.details;
  if (Array.isArray(list)) {
    list.forEach((e) => {
      const key = e.field || e.path || e.param;
      if (key) out[key] = e.message || e.msg || 'Invalid value';
    });
  } else if (list && typeof list === 'object') {
    Object.entries(list).forEach(([k, v]) => {
      out[k] = Array.isArray(v) ? v[0] : String(v);
    });
  }
  return out;
};

export default function DigitalMarketingForm({ category, itemId }) {
  const isEdit = !!itemId;
  const router = useRouter();
  const { toast } = useToast();
  const [form, setForm] = useState(emptyForm(category.value));
  const [imageFile, setImageFile] = useState(null);
  const [currentImage, setCurrentImage] = useState('');
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(isEdit);
  const [loadError, setLoadError] = useState('');
  const [saving, setSaving] = useState(false);

  const listPath = `${DM_ADMIN_BASE_PATH}/${category.slug}`;

  useEffect(() => {
    if (!isEdit) return;
    let cancelled = false;
    (async () => {
      try {
        const item = await getDigitalMarketingItem(itemId, { admin: true });
        if (cancelled) return;
        setForm({
          title: item.title || '',
          industry: item.industry || '',
          category: item.category || category.value,
          websiteType: item.websiteType || '',
          services: item.services || [],
          description: item.description || '',
        });
        setCurrentImage(item.image || '');
      } catch {
        if (!cancelled) setLoadError('Could not load this item.');
      } finally {
        if (!cancelled) setLoading(false);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [isEdit, itemId, category.value]);

  const set = (key, value) => {
    setForm((f) => ({ ...f, [key]: value }));
    setErrors((e) => ({ ...e, [key]: undefined }));
  };

  const validate = () => {
    const e = {};
    if (!form.title.trim()) e.title = 'Title is required';
    if (!form.industry.trim()) e.industry = 'Industry is required';
    if (!form.category) e.category = 'Category is required';
    if (!form.websiteType.trim()) e.websiteType = 'Website type is required';
    if (!form.services.length) e.services = 'Add at least one service';
    if (!imageFile && !currentImage) e.image = 'Image is required';
    const text = form.description.replace(/<[^>]*>/g, '').trim();
    if (!text) e.description = 'Description is required';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = async (ev) => {
    ev.preventDefault();
    if (saving) return;
    if (!validate()) {
      toast({ title: 'Please fix the highlighted fields', variant: 'destructive' });
      return;
    }
    const fd = new FormData();
    fd.append('title', form.title.trim());
    fd.append('industry', form.industry.trim());
    fd.append('category', form.category);
    fd.append('websiteType', form.websiteType.trim());
    fd.append('services', JSON.stringify(form.services));
    fd.append('description', form.description);
    if (imageFile) fd.append('image', imageFile);

    setSaving(true);
    try {
      if (isEdit) await updateDigitalMarketingItem(itemId, fd);
      else await createDigitalMarketingItem(fd);
      toast({ title: 'Saved', description: isEdit ? 'Item updated successfully.' : 'Item created successfully.' });
      router.push(listPath);
    } catch (err) {
      const serverErrors = parseServerErrors(err);
      if (Object.keys(serverErrors).length) setErrors((prev) => ({ ...prev, ...serverErrors }));
      toast({
        title: 'Save failed',
        description: err?.response?.data?.message || err.message || 'Something went wrong.',
        variant: 'destructive',
      });
      setSaving(false);
    }
  };

  if (loading) {
    return <div className="mx-auto h-96 max-w-3xl animate-pulse rounded-xl bg-gray-200" />;
  }
  if (loadError) {
    return (
      <div className="mx-auto max-w-lg py-20 text-center">
        <p className="mb-4 text-sm text-red-700">{loadError}</p>
        <Link href={listPath} className="text-sm text-blue-600 hover:underline">
          Back to list
        </Link>
      </div>
    );
  }

  const inputCls = (name) => (errors[name] ? 'border-red-400' : '');

  return (
    <form onSubmit={handleSubmit} noValidate className="mx-auto max-w-3xl space-y-6">
      <div>
        <Link href={listPath} className="mb-3 inline-flex items-center gap-1 text-sm text-gray-500 hover:text-gray-900">
          <ArrowLeft size={14} /> Back to {category.label}
        </Link>
        <h2 className="text-2xl font-bold text-gray-900">
          {isEdit ? 'Edit' : 'Add New'} — {category.label}
        </h2>
      </div>

      <div className="space-y-6 rounded-xl border border-gray-200 bg-white p-5 sm:p-6">
        <Field label="Title" error={errors.title}>
          <Input value={form.title} onChange={(e) => set('title', e.target.value)} className={inputCls('title')} placeholder="e.g. Fashion Brand Growth Campaign" />
        </Field>

        <div className="grid gap-6 sm:grid-cols-2">
          <Field label="Industry" error={errors.industry}>
            <Input value={form.industry} onChange={(e) => set('industry', e.target.value)} className={inputCls('industry')} placeholder="e.g. Fashion & Apparel" />
          </Field>
          <Field label="Website Type" error={errors.websiteType}>
            <Input value={form.websiteType} onChange={(e) => set('websiteType', e.target.value)} className={inputCls('websiteType')} placeholder="e.g. E-commerce" />
          </Field>
        </div>

        <Field label="Category" error={errors.category}>
          <select
            value={form.category}
            onChange={(e) => set('category', e.target.value)}
            className={`h-10 w-full rounded-lg border bg-white px-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 ${errors.category ? 'border-red-400' : 'border-gray-200'}`}
          >
            {DM_CATEGORIES.map((c) => (
              <option key={c.value} value={c.value}>
                {c.label}
              </option>
            ))}
          </select>
        </Field>

        <Field label="Image" error={errors.image} hint={isEdit ? 'Leave unchanged to keep the current image.' : undefined}>
          <FileImageUpload
            file={imageFile}
            currentUrl={currentImage}
            invalid={!!errors.image}
            onChange={(f) => {
              setImageFile(f);
              setErrors((e) => ({ ...e, image: undefined }));
            }}
            onError={(msg) => setErrors((e) => ({ ...e, image: msg }))}
          />
        </Field>

        <Field label="Services" error={errors.services} hint="Type a service and press Enter or comma to add it.">
          <TagInput value={form.services} onChange={(v) => set('services', v)} invalid={!!errors.services} placeholder="e.g. SEO, Google Ads" />
        </Field>

        <Field label="Description" error={errors.description}>
          <RichTextEditor value={form.description} onChange={(v) => set('description', v)} invalid={!!errors.description} placeholder="Describe the work..." />
        </Field>
      </div>

      <div className="flex items-center justify-end gap-3">
        <Link href={listPath}>
          <Button type="button" variant="outline" disabled={saving}>
            Cancel
          </Button>
        </Link>
        <Button type="submit" disabled={saving} className="bg-blue-600 text-white hover:bg-blue-700">
          {saving && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
          {saving ? 'Saving...' : 'Save'}
        </Button>
      </div>
    </form>
  );
}
