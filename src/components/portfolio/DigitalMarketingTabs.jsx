'use client';

import React from 'react';
import { cn } from '@/lib/utils';
import { DM_CATEGORIES, DM_TAB_CASE_STUDY } from '@/lib/digitalMarketingConstants';

export const DM_TABS = [
  { id: DM_TAB_CASE_STUDY, label: 'Case Study' },
  ...DM_CATEGORIES.map((c) => ({ id: c.tab, label: c.label })),
];

// Horizontally scrollable on small screens.
export default function DigitalMarketingTabs({ active, onChange }) {
  return (
    <div className="mb-10 -mx-4 overflow-x-auto px-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
      <div role="tablist" className="mx-auto flex w-max min-w-full justify-start gap-2 sm:justify-center">
        {DM_TABS.map((t) => (
          <button
            key={t.id}
            role="tab"
            aria-selected={active === t.id}
            onClick={() => onChange(t.id)}
            className={cn(
              'whitespace-nowrap rounded-full border px-5 py-2 text-sm font-semibold transition-all',
              active === t.id
                ? 'border-transparent bg-gradient-to-r from-orange-500 to-amber-500 text-white shadow-md shadow-orange-500/25'
                : 'border-gray-200 bg-white text-gray-600 hover:border-orange-300 hover:text-orange-700'
            )}
          >
            {t.label}
          </button>
        ))}
      </div>
    </div>
  );
}
