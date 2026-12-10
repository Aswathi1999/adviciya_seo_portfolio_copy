import axios from 'axios';
import { DM_USE_MOCK, DM_ADMIN_ENDPOINT, DM_PUBLIC_ENDPOINT } from './digitalMarketingConstants';
import { mockList, mockGet, mockSave, mockDelete } from './digitalMarketingMock';

const api = axios.create({
  baseURL: `${process.env.NEXT_PUBLIC_BACKEND_URL}/api`,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor - attach auth token
api.interceptors.request.use(
  (config) => {
    if (typeof window !== 'undefined') {
      const token = localStorage.getItem('admin-token');
      if (token) {
        config.headers.Authorization = `Bearer ${token}`;
      }
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Response interceptor - handle 401 with token refresh
let isRefreshing = false;
let failedQueue = [];

const processQueue = (error, token = null) => {
  failedQueue.forEach(({ resolve, reject }) => {
    if (error) reject(error);
    else resolve(token);
  });
  failedQueue = [];
};

api.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config;

    // Skip refresh logic for auth endpoints themselves
    if (
      error.response?.status !== 401 ||
      originalRequest._retry ||
      originalRequest.url?.includes('/auth/login') ||
      originalRequest.url?.includes('/auth/refresh')
    ) {
      // Only force logout if refresh itself failed with 401
      if (error.response?.status === 401 && originalRequest.url?.includes('/auth/refresh')) {
        if (typeof window !== 'undefined') {
          localStorage.removeItem('admin-token');
          window.location.href = '/admin/login';
        }
      }
      return Promise.reject(error);
    }

    // Try refreshing the token
    if (isRefreshing) {
      return new Promise((resolve, reject) => {
        failedQueue.push({ resolve, reject });
      }).then((token) => {
        originalRequest.headers.Authorization = `Bearer ${token}`;
        return api(originalRequest);
      });
    }

    originalRequest._retry = true;
    isRefreshing = true;

    try {
      const { data } = await api.post('/auth/refresh');
      const newToken = data?.data?.accessToken;
      if (newToken && typeof window !== 'undefined') {
        localStorage.setItem('admin-token', newToken);
        api.defaults.headers.Authorization = `Bearer ${newToken}`;
        originalRequest.headers.Authorization = `Bearer ${newToken}`;
        processQueue(null, newToken);
        return api(originalRequest);
      }
      throw new Error('No token in refresh response');
    } catch (refreshError) {
      processQueue(refreshError);
      if (typeof window !== 'undefined') {
        localStorage.removeItem('admin-token');
        window.location.href = '/admin/login';
      }
      return Promise.reject(refreshError);
    } finally {
      isRefreshing = false;
    }
  }
);

// Helper to unwrap API envelope { success, data, timestamp }
const unwrap = (response) => response.data.data;

// ─── Auth ────────────────────────────────────────────────────────────────────

export const login = async (email, password) => {
  const response = await api.post('/auth/login', { email, password });
  return unwrap(response);
};

export const logout = async () => {
  const response = await api.post('/auth/logout');
  return unwrap(response);
};

export const refreshToken = async () => {
  const response = await api.post('/auth/refresh');
  return unwrap(response);
};

export const getMe = async () => {
  const response = await api.get('/auth/me');
  return unwrap(response);
};

// ─── Services ────────────────────────────────────────────────────────────────

export const getServices = async () => {
  const response = await api.get('/services');
  return unwrap(response);
};

export const getService = async (idOrSlug) => {
  const response = await api.get(`/services/${idOrSlug}`);
  return unwrap(response);
};

export const createService = async (data) => {
  const response = await api.post('/services', data);
  return unwrap(response);
};

export const updateService = async (id, data) => {
  const response = await api.put(`/services/${id}`, data);
  return unwrap(response);
};

export const reorderService = async (id, sortOrder) => {
  const response = await api.patch(`/services/${id}/reorder`, { sortOrder });
  return unwrap(response);
};

export const deleteService = async (id) => {
  const response = await api.delete(`/services/${id}`);
  return unwrap(response);
};

// ─── Projects ────────────────────────────────────────────────────────────────

export const getProjects = async (params = {}) => {
  const response = await api.get('/projects', {
    params: {
      ...(params.serviceId && { serviceId: params.serviceId }),
      ...(params.serviceSlug && { serviceSlug: params.serviceSlug }),
      ...params,
    },
  });
  return unwrap(response);
};

export const getProject = async (idOrSlug) => {
  const response = await api.get(`/projects/${idOrSlug}`);
  return unwrap(response);
};

export const createProject = async (data) => {
  const response = await api.post('/projects', data);
  return unwrap(response);
};

export const updateProject = async (id, data) => {
  const response = await api.put(`/projects/${id}`, data);
  return unwrap(response);
};

export const reorderProject = async (id, sortOrder) => {
  const response = await api.patch(`/projects/${id}/reorder`, { sortOrder });
  return unwrap(response);
};

export const deleteProject = async (id) => {
  const response = await api.delete(`/projects/${id}`);
  return unwrap(response);
};

// ─── Digital Marketing Items (Projects / E-commerce Marketplace Management) ──
// Uses mock data while DM_USE_MOCK is true (see digitalMarketingConstants.js).

const normalizeList = (data, page, limit) => {
  const items = Array.isArray(data) ? data : data?.items || data?.data || [];
  const total = data?.total ?? data?.pagination?.total ?? items.length;
  return {
    items,
    total,
    page: data?.page ?? data?.pagination?.page ?? page,
    limit: data?.limit ?? data?.pagination?.limit ?? limit,
    totalPages: data?.totalPages ?? data?.pagination?.totalPages ?? Math.max(1, Math.ceil(total / (limit || 1))),
  };
};

export const getDigitalMarketingItems = async ({ admin = false, category, page = 1, limit = 10, search } = {}) => {
  if (DM_USE_MOCK) return mockList({ category, page, limit, search });
  const response = await api.get(admin ? DM_ADMIN_ENDPOINT : DM_PUBLIC_ENDPOINT, {
    params: { category, page, limit, ...(search && { search }) },
  });
  return normalizeList(unwrap(response), page, limit);
};

export const getDigitalMarketingItem = async (idOrSlug, { admin = false } = {}) => {
  if (DM_USE_MOCK) return mockGet(idOrSlug);
  const response = await api.get(`${admin ? DM_ADMIN_ENDPOINT : DM_PUBLIC_ENDPOINT}/${idOrSlug}`);
  return unwrap(response);
};

export const createDigitalMarketingItem = async (formData) => {
  if (DM_USE_MOCK) return mockSave(formData);
  const response = await api.post(DM_ADMIN_ENDPOINT, formData, { headers: { 'Content-Type': 'multipart/form-data' } });
  return unwrap(response);
};

export const updateDigitalMarketingItem = async (id, formData) => {
  if (DM_USE_MOCK) return mockSave(formData, id);
  const response = await api.put(`${DM_ADMIN_ENDPOINT}/${id}`, formData, { headers: { 'Content-Type': 'multipart/form-data' } });
  return unwrap(response);
};

export const deleteDigitalMarketingItem = async (id) => {
  if (DM_USE_MOCK) return mockDelete(id);
  const response = await api.delete(`${DM_ADMIN_ENDPOINT}/${id}`);
  return unwrap(response);
};

// ─── Upload ──────────────────────────────────────────────────────────────────

export const uploadImage = async (file, folder) => {
  const formData = new FormData();
  formData.append('file', file);
  const response = await api.post(`/upload${folder ? `?folder=${folder}` : ''}`, formData, {
    headers: { 'Content-Type': 'multipart/form-data' },
  });
  return unwrap(response);
};

export const uploadMultipleImages = async (files, folder) => {
  const formData = new FormData();
  files.forEach((file) => {
    formData.append('files', file);
  });
  const response = await api.post(`/upload/multiple${folder ? `?folder=${folder}` : ''}`, formData, {
    headers: { 'Content-Type': 'multipart/form-data' },
  });
  return unwrap(response);
};

export const deleteImage = async (key) => {
  const response = await api.delete('/upload', { data: { key } });
  return unwrap(response);
};

export default api;
