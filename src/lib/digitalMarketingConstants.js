// Shared constants for the Digital Marketing "Projects" and
// "E-commerce Marketplace Management" categories.
// (Case Studies use the existing /projects API and are not part of this file.)

export const DM_ADMIN_ENDPOINT = '/admin/digital-marketing-items';
export const DM_PUBLIC_ENDPOINT = '/digital-marketing-items';

// Backend category values
export const DM_CATEGORY = {
  PROJECTS: 'projects',
  ECOMMERCE: 'ecommerce_marketplace_management',
};

// `slug` is the URL segment used in admin + website routes, `tab` is the ?tab= value
export const DM_CATEGORIES = [
  { value: DM_CATEGORY.PROJECTS, slug: 'projects', label: 'Projects', tab: 'projects' },
  {
    value: DM_CATEGORY.ECOMMERCE,
    slug: 'ecommerce-marketplace-management',
    label: 'E-commerce Marketplace Management',
    tab: 'ecommerce',
  },
];

export const getCategoryByValue = (value) => DM_CATEGORIES.find((c) => c.value === value);
export const getCategoryBySlug = (slug) => DM_CATEGORIES.find((c) => c.slug === slug);
export const getCategoryByTab = (tab) => DM_CATEGORIES.find((c) => c.tab === tab);

// Website tabs (Case Study keeps its existing implementation)
export const DM_TAB_CASE_STUDY = 'case-study';

export const DM_ADMIN_BASE_PATH = '/admin/digital-marketing';
export const DM_SITE_BASE_PATH = '/digital-marketing';
export const DM_SITE_LIST_PATH = '/case-studies-showcase';

export const DM_PAGE_SIZE_ADMIN = 10;
export const DM_PAGE_SIZE_SITE = 9;

export const DM_IMAGE_TYPES = ['image/jpeg', 'image/png', 'image/webp'];
export const DM_IMAGE_MAX_BYTES = 5 * 1024 * 1024;

// The real API is used by default. Set NEXT_PUBLIC_DM_USE_MOCK=true
// to use local mock data instead (development only).
export const DM_USE_MOCK = process.env.NEXT_PUBLIC_DM_USE_MOCK === 'true';
