'use client';

import { useState } from 'react';
import { usePathname } from 'next/navigation';
import { AuthProvider } from '@/context/AuthContext';
import ProtectedRoute from '@/components/admin/ProtectedRoute';
import AdminSidebar from '@/components/admin/AdminSidebar';
import AdminTopBar from '@/components/admin/AdminTopBar';

const pageTitles = {
  '/admin/dashboard': 'Dashboard',
  '/admin/software': 'Software & Products',
  '/admin/websites': 'Websites',
  '/admin/apps': 'Apps',
  '/admin/seo': 'SEO + AEO',
  '/admin/odoo': 'Odoo',
  '/admin/case-studies': 'Digital Marketing',
  '/admin/digital-marketing/projects': 'Digital Marketing · Projects',
  '/admin/digital-marketing/ecommerce-marketplace-management': 'Digital Marketing · E-commerce Marketplace Management',
  '/admin/automation': 'Automation & QA',
};

function AdminLayoutInner({ children }) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const pathname = usePathname();

  // Skip the layout shell for the login page
  if (pathname === '/admin/login') {
    return children;
  }

  const title =
    Object.entries(pageTitles).find(([path]) =>
      pathname.startsWith(path)
    )?.[1] || 'Admin';

  return (
    <ProtectedRoute>
      <div className="min-h-screen bg-gray-50 light" style={{ colorScheme: 'light', color: '#111827' }}>
        <AdminSidebar
          isOpen={sidebarOpen}
          onClose={() => setSidebarOpen(false)}
        />

        {/* Main content area offset by sidebar width on large screens */}
        <div className="lg:ml-64 flex flex-col min-h-screen">
          <AdminTopBar
            onMenuToggle={() => setSidebarOpen((prev) => !prev)}
            title={title}
          />

          <main className="flex-1 p-4 sm:p-6 lg:p-8">
            {children}
          </main>
        </div>
      </div>
    </ProtectedRoute>
  );
}

export default function AdminLayout({ children }) {
  return (
    <AuthProvider>
      <AdminLayoutInner>{children}</AdminLayoutInner>
    </AuthProvider>
  );
}
