'use client';

import { useState } from 'react';
import { X } from 'lucide-react';
import { cn } from '@/lib/utils';

// Multi-value input: type a value and press Enter or comma to add it.
export default function TagInput({ value = [], onChange, placeholder, invalid }) {
  const [text, setText] = useState('');

  const add = (raw) => {
    const v = raw.trim();
    if (!v) return;
    if (!value.some((t) => t.toLowerCase() === v.toLowerCase())) onChange([...value, v]);
    setText('');
  };

  return (
    <div
      className={cn(
        'flex flex-wrap items-center gap-1.5 rounded-lg border bg-white px-2 py-1.5 focus-within:ring-2 focus-within:ring-blue-500/20 focus-within:border-blue-500',
        invalid ? 'border-red-400' : 'border-gray-200'
      )}
    >
      {value.map((tag) => (
        <span key={tag} className="inline-flex items-center gap-1 rounded-md bg-blue-50 border border-blue-200 px-2 py-0.5 text-xs text-blue-700">
          {tag}
          <button type="button" aria-label={`Remove ${tag}`} onClick={() => onChange(value.filter((t) => t !== tag))}>
            <X size={12} />
          </button>
        </span>
      ))}
      <input
        value={text}
        onChange={(e) => {
          const v = e.target.value;
          if (v.includes(',')) {
            v.split(',').forEach(add);
          } else {
            setText(v);
          }
        }}
        onKeyDown={(e) => {
          if (e.key === 'Enter') {
            e.preventDefault();
            add(text);
          } else if (e.key === 'Backspace' && !text && value.length) {
            onChange(value.slice(0, -1));
          }
        }}
        onBlur={() => add(text)}
        placeholder={value.length ? '' : placeholder}
        className="min-w-[140px] flex-1 border-0 bg-transparent px-1 py-1 text-sm outline-none"
      />
    </div>
  );
}
