// Mock implementation of the digital-marketing-items API (same response shape as the spec).
// Data lives in localStorage so admin edits show on the website in the same browser.
import { DM_CATEGORY } from './digitalMarketingConstants';

const KEY = 'dm-items-mock-v1';
const IMG = 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&q=80';
const IMG2 = 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=800&q=80';

const seed = [
  {
    id: 'mock-1', slug: 'fashion-brand-growth-campaign', category: DM_CATEGORY.PROJECTS,
    title: 'Fashion Brand Growth Campaign', industry: 'Fashion & Apparel', websiteType: 'E-commerce',
    services: ['SEO', 'Google Ads', 'Social Media'], image: IMG, createdAt: '2026-10-01T10:00:00.000Z',
    description: '<h2>Overview</h2><p>A full-funnel campaign that <strong>doubled</strong> organic traffic.</p><ul><li>SEO overhaul</li><li>Paid social</li></ul>',
  },
  {
    id: 'mock-2', slug: 'amazon-store-management', category: DM_CATEGORY.ECOMMERCE,
    title: 'Amazon Store Management', industry: 'Home & Kitchen', websiteType: 'Marketplace',
    services: ['Listing Optimization', 'Amazon Ads', 'Catalog Management'], image: IMG2, createdAt: '2026-10-05T10:00:00.000Z',
    description: '<h2>Overview</h2><p>End-to-end marketplace management across Amazon and Flipkart.</p>',
  },
];

const read = () => {
  try {
    const raw = typeof window !== 'undefined' && localStorage.getItem(KEY);
    if (raw) return JSON.parse(raw);
  } catch {
    /* ignore */
  }
  return seed.slice();
};
const write = (items) => {
  try {
    localStorage.setItem(KEY, JSON.stringify(items));
  } catch {
    /* ignore */
  }
};
const delay = (v) => new Promise((r) => setTimeout(() => r(v), 250));
const slugify = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
const notFound = () => Object.assign(new Error('Not found'), { response: { status: 404, data: { message: 'Item not found' } } });

const fileToDataUrl = (file) =>
  new Promise((resolve) => {
    const fr = new FileReader();
    fr.onload = () => resolve(fr.result);
    fr.readAsDataURL(file);
  });

export const mockList = async ({ category, page = 1, limit = 10, search } = {}) => {
  let items = read().filter((i) => !category || i.category === category);
  if (search) items = items.filter((i) => i.title.toLowerCase().includes(search.toLowerCase()));
  items.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
  const start = (page - 1) * limit;
  return delay({
    items: items.slice(start, start + limit),
    total: items.length,
    page,
    limit,
    totalPages: Math.max(1, Math.ceil(items.length / limit)),
  });
};

export const mockGet = async (idOrSlug) => {
  const item = read().find((i) => i.id === idOrSlug || i.slug === idOrSlug);
  if (!item) throw notFound();
  return delay(item);
};

export const mockSave = async (formData, id) => {
  const items = read();
  const file = formData.get('image');
  const image = file instanceof File && file.size ? await fileToDataUrl(file) : undefined;
  let services = [];
  try {
    services = JSON.parse(formData.get('services') || '[]');
  } catch {
    services = formData.getAll('services');
  }
  const fields = {
    title: formData.get('title'),
    industry: formData.get('industry'),
    category: formData.get('category'),
    websiteType: formData.get('websiteType'),
    description: formData.get('description'),
    services,
  };
  if (id) {
    const idx = items.findIndex((i) => i.id === id);
    if (idx < 0) throw notFound();
    items[idx] = { ...items[idx], ...fields, ...(image && { image }) };
    write(items);
    return delay(items[idx]);
  }
  const item = {
    id: `mock-${Date.now()}`,
    slug: `${slugify(fields.title)}-${Date.now().toString(36)}`,
    ...fields,
    image,
    createdAt: new Date().toISOString(),
  };
  write([item, ...items]);
  return delay(item);
};

export const mockDelete = async (id) => {
  write(read().filter((i) => i.id !== id));
  return delay({ id });
};
