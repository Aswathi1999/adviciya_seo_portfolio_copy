'use client';

import { Menu, LogOut } from 'lucide-react';
import { useAuth } from '@/context/AuthContext';

export default function AdminTopBar({ onMenuToggle, title }) {
  const { admin, logout } = useAuth();

  return (
    <header className="sticky top-0 z-20 flex items-center justify-between h-16 px-4 sm:px-6 bg-white border-b border-gray-200">
      {/* Left side */}
      <div className="flex items-center gap-3">
        <button
          onClick={onMenuToggle}
          className="lg:hidden p-2 rounded-md text-gray-500 hover:text-gray-700 hover:bg-gray-100 transition-colors"
        >
          <Menu size={22} />
        </button>
        <h1 className="text-lg font-semibold text-gray-800 truncate">
          {title || 'Dashboard'}
        </h1>
      </div>

      {/* Right side */}
      <div className="flex items-center gap-4">
        <span className="hidden sm:inline text-sm text-gray-600 truncate max-w-[200px]">
          {admin?.email || admin?.name || 'Admin'}
        </span>
        <button
          onClick={logout}
          className="flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium text-gray-500 hover:text-red-600 hover:bg-red-50 transition-colors"
        >
          <LogOut size={18} />
          <span className="hidden sm:inline">Logout</span>
        </button>
      </div>
    </header>
  );
}
