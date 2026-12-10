'use client';

import { usePathname } from 'next/navigation';
import Link from 'next/link';
import { DM_ADMIN_BASE_PATH } from '@/lib/digitalMarketingConstants';
import {
  LayoutDashboard,
  Code2,
  Globe,
  Smartphone,
  Search,
  Database,
  Zap,
  BookOpen,
  FolderKanban,
  ShoppingBag,
  ArrowLeft,
  X,
} from 'lucide-react';

const navItems = [
  { label: 'Dashboard', icon: LayoutDashboard, href: '/admin/dashboard' },
  { label: 'Software & Products', icon: Code2, href: '/admin/software' },
  { label: 'Websites', icon: Globe, href: '/admin/websites' },
  { label: 'Apps', icon: Smartphone, href: '/admin/apps' },
  { label: 'SEO + AEO', icon: Search, href: '/admin/seo' },
  { label: 'Odoo', icon: Database, href: '/admin/odoo' },
  { label: 'Digital Marketing', icon: BookOpen, href: '/admin/case-studies' },
  { label: 'Projects', icon: FolderKanban, href: `${DM_ADMIN_BASE_PATH}/projects`, indent: true },
  { label: 'E-commerce Marketplace Management', icon: ShoppingBag, href: `${DM_ADMIN_BASE_PATH}/ecommerce-marketplace-management`, indent: true },
  { label: 'Automation & QA', icon: Zap, href: '/admin/automation' },
];

export default function AdminSidebar({ isOpen, onClose }) {
  const pathname = usePathname();

  return (
    <>
      {/* Mobile overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/50 lg:hidden"
          onClick={onClose}
        />
      )}

      <aside
        className={`
          fixed top-0 left-0 z-50 h-full w-64 bg-gray-900 text-white
          flex flex-col transition-transform duration-300 ease-in-out
          lg:translate-x-0 lg:z-30
          ${isOpen ? 'translate-x-0' : '-translate-x-full'}
        `}
      >
        {/* Logo */}
        <div className="flex items-center justify-between px-6 py-5 border-b border-gray-800">
          <Link href="/admin/dashboard" className="text-xl font-bold">
            <span className="bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
              Adviciya
            </span>{' '}
            <span className="text-gray-300 font-normal text-sm">Admin</span>
          </Link>
          <button
            onClick={onClose}
            className="lg:hidden p-1 rounded-md text-gray-400 hover:text-white hover:bg-gray-800 transition-colors"
          >
            <X size={20} />
          </button>
        </div>

        {/* Navigation */}
        <nav className="flex-1 overflow-y-auto px-3 py-4 space-y-1">
          {navItems.map((item) => {
            const isActive =
              pathname === item.href || pathname.startsWith(item.href + '/');
            const Icon = item.icon;

            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={onClose}
                className={`
                  flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium
                  transition-all duration-200
                  ${item.indent ? 'ml-4' : ''}
                  ${
                    isActive
                      ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-lg shadow-blue-500/20'
                      : 'text-gray-400 hover:text-white hover:bg-gray-800'
                  }
                `}
              >
                <Icon size={20} className="shrink-0" />
                <span className="truncate">{item.label}</span>
              </Link>
            );
          })}
        </nav>

        {/* Bottom section */}
        <div className="px-3 py-4 border-t border-gray-800">
          <Link
            href="/"
            className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium text-gray-400 hover:text-white hover:bg-gray-800 transition-all duration-200"
          >
            <ArrowLeft size={20} className="shrink-0" />
            <span>Back to Site</span>
          </Link>
        </div>
      </aside>
    </>
  );
}
