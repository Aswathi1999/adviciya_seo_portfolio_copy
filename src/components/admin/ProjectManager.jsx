'use client';

import React, { useState, useEffect, useCallback } from 'react';
import { Plus, Pencil, Trash2, GripVertical, ExternalLink, Search, Image as ImageIcon } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useToast } from '@/hooks/use-toast';
import { getProjects, createProject, updateProject, deleteProject } from '@/lib/api';
import ImageUpload from './ImageUpload';
import FormModal from './FormModal';
import DeleteConfirmDialog from './DeleteConfirmDialog';

// Metadata field config per service type
const metadataFields = {
  'software-products': [
    { key: 'category', label: 'Category', type: 'text', placeholder: 'e.g. SaaS Platform' },
    { key: 'tags', label: 'Tags', type: 'tags', placeholder: 'React, Node.js, PostgreSQL' },
    { key: 'features', label: 'Key Features/Outcomes', type: 'tags', placeholder: 'AI Dashboard, Real-time Analytics' },
    { key: 'metric', label: 'Key Metric', type: 'text', placeholder: 'e.g. 99.9% uptime' },
  ],
  'websites-digital-experiences': [
    { key: 'category', label: 'Categories', type: 'tags', placeholder: 'E-Commerce, Retail' },
    { key: 'type', label: 'Website Type', type: 'text', placeholder: 'e.g. E-Commerce, Corporate' },
    { key: 'websiteUrl', label: 'Website URL', type: 'text', placeholder: 'https://example.com' },
  ],
  'apps': [
    { key: 'platforms', label: 'Platforms', type: 'tags', placeholder: 'iOS, Android' },
    { key: 'categories', label: 'Categories', type: 'tags', placeholder: 'Health, Fitness' },
  ],
  'seo-aeo': [
    { key: 'websiteUrl', label: 'Website Link', type: 'text', placeholder: 'https://client-site.com' },
    { key: 'projectOverview', label: 'Project Overview', type: 'textarea', placeholder: 'Brief 2-3 sentence overview of the SEO/marketing work delivered...' },
    { key: 'performanceImages', label: 'Performance Screenshot', type: 'images', placeholder: 'Upload analytics/performance chart' },
    { key: 'tags', label: 'Service Tags', type: 'tags', placeholder: 'SEO, AEO, Google Ads, GMB' },
  ],
  'case-studies': [
    { key: 'slug', label: 'URL Slug', type: 'text', placeholder: 'auto-generated from title' },
    { key: 'client', label: 'Client Name', type: 'text', placeholder: 'e.g. Quiz Premium League (QPL)' },
    { key: 'tags', label: 'Tags', type: 'tags', placeholder: 'Digital Marketing, Social Media, Lead Generation' },
    { key: 'shortDescription', label: 'Short Description', type: 'textarea', placeholder: 'Brief summary for card preview (2-3 lines)' },
    { key: 'fullContent', label: 'Full Content', type: 'textarea', placeholder: 'Full case study content with formatting' },
  ],
  'odoo-implementation': [
    { key: 'modules', label: 'Odoo Modules', type: 'tags', placeholder: 'Manufacturing, Inventory, Accounting' },
    { key: 'benefits', label: 'Benefits/Outcomes', type: 'tags', placeholder: '40% reduced manual work' },
    { key: 'tags', label: 'Tags', type: 'tags', placeholder: 'Odoo 17, Manufacturing' },
  ],
  'qa-automation': [
    { key: 'techStack', label: 'Tech Stack', type: 'tags', placeholder: 'Playwright, Jest, GitHub Actions' },
    { key: 'features', label: 'Features/Outcomes', type: 'tags', placeholder: '95% test coverage' },
    { key: 'categories', label: 'Categories', type: 'tags', placeholder: 'E2E Testing, CI/CD' },
  ],
};

const emptyForm = {
  title: '',
  description: '',
  image: '',
  externalUrl: '',
  sortOrder: 1,
  isActive: true,
  metadata: {},
};

export default function ProjectManager({ serviceSlug, serviceId, title }) {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [modalOpen, setModalOpen] = useState(false);
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [selectedProject, setSelectedProject] = useState(null);
  const [form, setForm] = useState(emptyForm);
  const [saving, setSaving] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const { toast } = useToast();

  const fetchProjects = useCallback(async () => {
    try {
      setLoading(true);
      const data = await getProjects({ serviceSlug });
      setProjects(data || []);
    } catch (err) {
      toast({ title: 'Error', description: 'Failed to load projects', variant: 'destructive' });
    } finally {
      setLoading(false);
    }
  }, [serviceSlug, toast]);

  useEffect(() => {
    fetchProjects();
  }, [fetchProjects]);

  const fields = metadataFields[serviceSlug] || [];
  const isCaseStudy = serviceSlug === 'case-studies';

  const openCreate = () => {
    setSelectedProject(null);
    setForm({ ...emptyForm, metadata: {} });
    setModalOpen(true);
  };

  const openEdit = (project) => {
    setSelectedProject(project);
    setForm({
      title: project.title || '',
      description: project.description || '',
      image: project.image || '',
      externalUrl: project.externalUrl || '',
      sortOrder: project.sortOrder || 1,
      isActive: project.isActive !== false,
      metadata: project.metadata || {},
    });
    setModalOpen(true);
  };

  const openDelete = (project) => {
    setSelectedProject(project);
    setDeleteDialogOpen(true);
  };

  const handleSave = async () => {
    if (!form.title.trim()) {
      toast({ title: 'Validation Error', description: 'Title is required', variant: 'destructive' });
      return;
    }

    setSaving(true);
    try {
      // Parse raw tag inputs into arrays before saving
      const parsedMetadata = { ...form.metadata };
      fields.forEach((field) => {
        if (field.type === 'tags' && tagInputs[field.key] !== undefined) {
          parsedMetadata[field.key] = parseTagsInput(tagInputs[field.key]);
        }
      });

      const payload = {
        ...form,
        metadata: parsedMetadata,
        serviceId: serviceId,
      };

      if (selectedProject) {
        await updateProject(selectedProject.id, payload);
        toast({ title: 'Updated', description: `${form.title} has been updated` });
      } else {
        await createProject(payload);
        toast({ title: 'Created', description: `${form.title} has been created` });
      }
      setModalOpen(false);
      fetchProjects();
    } catch (err) {
      toast({
        title: 'Error',
        description: err.response?.data?.message || 'Failed to save project',
        variant: 'destructive',
      });
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async () => {
    if (!selectedProject) return;
    setDeleting(true);
    try {
      await deleteProject(selectedProject.id);
      toast({ title: 'Deleted', description: `${selectedProject.title} has been deleted` });
      setDeleteDialogOpen(false);
      fetchProjects();
    } catch (err) {
      toast({ title: 'Error', description: 'Failed to delete project', variant: 'destructive' });
    } finally {
      setDeleting(false);
    }
  };

  const updateMetadata = (key, value) => {
    setForm((prev) => ({
      ...prev,
      metadata: { ...prev.metadata, [key]: value },
    }));
  };

  const parseTagsInput = (str) => str.split(',').map((s) => s.trim()).filter(Boolean);

  // Track raw input strings for tag fields so commas/spaces aren't stripped while typing
  const [tagInputs, setTagInputs] = useState({});

  // Initialize tagInputs when modal opens (from openCreate/openEdit)
  useEffect(() => {
    if (modalOpen) {
      const initial = {};
      fields.forEach((field) => {
        if (field.type === 'tags') {
          const val = form.metadata?.[field.key];
          initial[field.key] = Array.isArray(val) ? val.join(', ') : (val || '');
        }
      });
      setTagInputs(initial);
    }
  }, [modalOpen]);

  const handleTagInputChange = (key, rawValue) => {
    setTagInputs((prev) => ({ ...prev, [key]: rawValue }));
  };

  const filteredProjects = projects.filter((p) =>
    p.title?.toLowerCase().includes(searchQuery.toLowerCase()) ||
    p.description?.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">{title}</h1>
          <p className="text-gray-500 mt-1">{projects.length} project{projects.length !== 1 ? 's' : ''}</p>
        </div>
        <Button
          onClick={openCreate}
          className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white"
        >
          <Plus className="w-4 h-4 mr-2" />
          Add Project
        </Button>
      </div>

      {/* Search */}
      <div className="relative max-w-md">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
        <Input
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Search projects..."
          className="pl-10 bg-white border-gray-200"
        />
      </div>

      {/* Table */}
      <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-100 bg-gray-50/50">
                <th className="text-left text-xs font-semibold text-gray-500 uppercase tracking-wider px-6 py-3">Project</th>
                <th className="text-left text-xs font-semibold text-gray-500 uppercase tracking-wider px-6 py-3 hidden md:table-cell">Status</th>
                <th className="text-left text-xs font-semibold text-gray-500 uppercase tracking-wider px-6 py-3 hidden lg:table-cell">Order</th>
                <th className="text-right text-xs font-semibold text-gray-500 uppercase tracking-wider px-6 py-3">Actions</th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                [...Array(4)].map((_, i) => (
                  <tr key={i} className="border-b border-gray-50">
                    <td className="px-6 py-4"><div className="h-10 bg-gray-100 rounded animate-pulse w-3/4" /></td>
                    <td className="px-6 py-4 hidden md:table-cell"><div className="h-6 bg-gray-100 rounded animate-pulse w-16" /></td>
                    <td className="px-6 py-4 hidden lg:table-cell"><div className="h-6 bg-gray-100 rounded animate-pulse w-8" /></td>
                    <td className="px-6 py-4"><div className="h-8 bg-gray-100 rounded animate-pulse w-20 ml-auto" /></td>
                  </tr>
                ))
              ) : filteredProjects.length === 0 ? (
                <tr>
                  <td colSpan={4} className="px-6 py-12 text-center text-gray-400">
                    {searchQuery ? 'No projects match your search' : 'No projects yet. Click "Add Project" to create one.'}
                  </td>
                </tr>
              ) : (
                filteredProjects.map((project) => (
                  <tr key={project.id} className="border-b border-gray-50 hover:bg-gray-50/50 transition-colors">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        {project.image ? (
                          <img src={project.image} alt="" className="w-10 h-10 rounded-lg object-cover border border-gray-200" />
                        ) : (
                          <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-blue-50 to-purple-50 border border-gray-200 flex items-center justify-center">
                            <ImageIcon className="w-4 h-4 text-gray-300" />
                          </div>
                        )}
                        <div className="min-w-0">
                          <p className="font-medium text-gray-900 truncate">{project.title}</p>
                          <p className="text-sm text-gray-400 truncate max-w-xs">{project.description}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 hidden md:table-cell">
                      <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                        project.isActive !== false
                          ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                          : 'bg-red-50 text-red-700 border border-red-200'
                      }`}>
                        {project.isActive !== false ? 'Active' : 'Inactive'}
                      </span>
                    </td>
                    <td className="px-6 py-4 hidden lg:table-cell">
                      <span className="text-sm text-gray-500">{project.sortOrder || '-'}</span>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center justify-end gap-1">
                        {project.externalUrl && project.externalUrl !== '#' && (
                          <a
                            href={project.externalUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="p-2 text-gray-400 hover:text-blue-500 transition-colors"
                          >
                            <ExternalLink className="w-4 h-4" />
                          </a>
                        )}
                        <button onClick={() => openEdit(project)} className="p-2 text-gray-400 hover:text-blue-500 transition-colors">
                          <Pencil className="w-4 h-4" />
                        </button>
                        <button onClick={() => openDelete(project)} className="p-2 text-gray-400 hover:text-red-500 transition-colors">
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Create/Edit Modal */}
      <FormModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        title={selectedProject ? `Edit: ${selectedProject.title}` : (isCaseStudy ? 'Add New Case Study' : 'Add New Project')}
        onSubmit={handleSave}
        loading={saving}
        size="lg"
      >
        {isCaseStudy ? (
        /* ── Case Study Form - Clean document-like layout ── */
        <div className="space-y-6">
          {/* Case Study Title */}
          <div>
            <label className="block text-sm font-semibold text-gray-900 mb-1">Case Study Title *</label>
            <Input
              value={form.title}
              onChange={(e) => {
                const title = e.target.value;
                setForm({ ...form, title });
                if (!selectedProject) {
                  updateMetadata('slug', title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, ''));
                }
              }}
              placeholder="e.g. Republic Day Super Over Campaign – QPL"
              className="text-lg font-medium"
            />
          </div>

          {/* Client Name */}
          <div>
            <label className="block text-sm font-semibold text-gray-900 mb-1">Client Name *</label>
            <Input
              value={form.metadata?.client || ''}
              onChange={(e) => updateMetadata('client', e.target.value)}
              placeholder="e.g. Quiz Premium League (QPL)"
            />
          </div>

          {/* Thumbnail Image */}
          <div>
            <label className="block text-sm font-semibold text-gray-900 mb-1">Thumbnail Image</label>
            <ImageUpload
              value={form.image}
              onChange={(url) => setForm({ ...form, image: url })}
              folder="case-studies"
            />
          </div>

          {/* Short Description - for card preview */}
          <div>
            <label className="block text-sm font-semibold text-gray-900 mb-1">Short Description</label>
            <p className="text-xs text-gray-400 mb-1.5">Brief summary shown on the card (2-3 lines)</p>
            <textarea
              value={form.metadata?.shortDescription || ''}
              onChange={(e) => updateMetadata('shortDescription', e.target.value)}
              placeholder="A brief overview of this case study for the card preview..."
              rows={3}
              className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 resize-y"
            />
          </div>

          {/* Full Content - single field */}
          <div>
            <label className="block text-sm font-semibold text-gray-900 mb-1">Full Case Study Content</label>
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-3 mb-2">
              <p className="text-xs font-semibold text-blue-800 mb-1">Formatting Guide:</p>
              <ul className="text-xs text-blue-700 space-y-0.5">
                <li><code className="bg-blue-100 px-1 rounded">## Heading</code> — Section heading (bold & large)</li>
                <li><code className="bg-blue-100 px-1 rounded">### Sub Heading</code> — Sub heading (bold & medium)</li>
                <li><code className="bg-blue-100 px-1 rounded">**bold text**</code> — Bold text</li>
                <li><code className="bg-blue-100 px-1 rounded">- bullet point</code> — Bullet point</li>
                <li>Empty line — New paragraph</li>
              </ul>
            </div>
            <textarea
              value={form.metadata?.fullContent || ''}
              onChange={(e) => updateMetadata('fullContent', e.target.value)}
              placeholder={"## Client Overview\nQuiz Premium League (QPL) is an interactive fun learning app...\n\n## Campaign Overview\nAdviciya has been handling the digital marketing...\n\n## Challenges\n- The time period was really short\n- Initial lead generation did not perform as expected\n\n## Strategy & Execution\n- Created a social-media-first campaign strategy\n- Redirected traffic to WhatsApp channels\n\n## Results\n- 1,000+ users brought to the WhatsApp channel\n- 604 leads joined just by the WhatsApp Campaign\n\n## Conclusion\nWith careful strategy and social media ads..."}
              rows={20}
              className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 resize-y font-mono leading-relaxed"
            />
          </div>

          {/* Tags & External Link - compact row */}
          <div className="border-t border-gray-100 pt-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Tags</label>
                <Input
                  value={tagInputs['tags'] ?? (Array.isArray(form.metadata?.tags) ? form.metadata.tags.join(', ') : (form.metadata?.tags || ''))}
                  onChange={(e) => handleTagInputChange('tags', e.target.value)}
                  placeholder="Meta Ads, Social Media, Lead Gen"
                />
                <p className="text-xs text-gray-400 mt-0.5">Separate with commas</p>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Client Website</label>
                <Input
                  value={form.externalUrl}
                  onChange={(e) => setForm({ ...form, externalUrl: e.target.value })}
                  placeholder="https://example.com"
                />
              </div>
            </div>
          </div>
        </div>
        ) : (
        /* ── Default Project Form ── */
        <div className="space-y-5">
          {/* Title */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Title *</label>
            <Input value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} placeholder="Project title" />
          </div>

          {/* Description */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
            <textarea
              value={form.description}
              onChange={(e) => setForm({ ...form, description: e.target.value })}
              placeholder="Brief project description..."
              rows={3}
              className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 resize-none"
            />
          </div>

          {/* Image */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Image</label>
            <ImageUpload
              value={form.image}
              onChange={(url) => setForm({ ...form, image: url })}
              folder="projects"
            />
          </div>

          {/* External URL */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">External URL</label>
            <Input
              value={form.externalUrl}
              onChange={(e) => setForm({ ...form, externalUrl: e.target.value })}
              placeholder="https://example.com"
            />
          </div>

          {/* Sort Order & Status */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Sort Order</label>
              <Input
                type="number"
                value={form.sortOrder}
                onChange={(e) => setForm({ ...form, sortOrder: parseInt(e.target.value) || 1 })}
                min={1}
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Status</label>
              <select
                value={form.isActive ? 'active' : 'inactive'}
                onChange={(e) => setForm({ ...form, isActive: e.target.value === 'active' })}
                className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
              >
                <option value="active">Active</option>
                <option value="inactive">Inactive</option>
              </select>
            </div>
          </div>

          {/* Metadata Fields - Dynamic per service (skip for case-studies, handled above) */}
          {!isCaseStudy && fields.length > 0 && (
            <div className="border-t border-gray-100 pt-5">
              <h4 className="text-sm font-semibold text-gray-900 mb-4">Additional Details</h4>
              <div className="space-y-4">
                {fields.map((field) => (
                  <div key={field.key}>
                    <label className="block text-sm font-medium text-gray-700 mb-1">{field.label}</label>
                    {field.type === 'tags' ? (
                      <>
                        <Input
                          value={tagInputs[field.key] ?? (Array.isArray(form.metadata?.[field.key]) ? form.metadata[field.key].join(', ') : (form.metadata?.[field.key] || ''))}
                          onChange={(e) => handleTagInputChange(field.key, e.target.value)}
                          placeholder={field.placeholder}
                        />
                        <p className="text-xs text-gray-400 mt-1">Separate with commas</p>
                      </>
                    ) : field.type === 'textarea' ? (
                      <textarea
                        value={form.metadata?.[field.key] || ''}
                        onChange={(e) => updateMetadata(field.key, e.target.value)}
                        placeholder={field.placeholder}
                        rows={4}
                        className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 resize-none"
                      />
                    ) : field.type === 'images' ? (
                      <div className="space-y-3">
                        {(Array.isArray(form.metadata?.[field.key]) ? form.metadata[field.key] : []).map((imgUrl, imgIdx) => (
                          <div key={imgIdx} className="flex items-start gap-2">
                            <div className="relative h-24 w-40 overflow-hidden rounded-lg border border-gray-200 bg-gray-50 flex-shrink-0">
                              <img src={imgUrl} alt={`${field.label} ${imgIdx + 1}`} className="h-full w-full object-cover" />
                            </div>
                            <button
                              type="button"
                              onClick={() => {
                                const updated = [...(form.metadata[field.key] || [])];
                                updated.splice(imgIdx, 1);
                                updateMetadata(field.key, updated);
                              }}
                              className="p-1.5 text-red-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        ))}
                        <ImageUpload
                          value=""
                          onChange={(url) => {
                            if (url) {
                              const existing = Array.isArray(form.metadata?.[field.key]) ? form.metadata[field.key] : [];
                              updateMetadata(field.key, [...existing, url]);
                            }
                          }}
                          folder="seo-results"
                        />
                        <p className="text-xs text-gray-400">Upload multiple screenshots one by one</p>
                      </div>
                    ) : (
                      <Input
                        value={form.metadata?.[field.key] || ''}
                        onChange={(e) => updateMetadata(field.key, e.target.value)}
                        placeholder={field.placeholder}
                      />
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
        )}
      </FormModal>

      {/* Delete Confirmation */}
      <DeleteConfirmDialog
        isOpen={deleteDialogOpen}
        onClose={() => setDeleteDialogOpen(false)}
        onConfirm={handleDelete}
        title="Delete Project"
        message={`Are you sure you want to delete "${selectedProject?.title}"? This action cannot be undone.`}
        loading={deleting}
      />
    </div>
  );
}
