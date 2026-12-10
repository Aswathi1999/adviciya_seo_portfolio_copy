'use client';

import { useEffect, useRef, useState } from 'react';
import { Upload, X } from 'lucide-react';
import { cn } from '@/lib/utils';
import { DM_IMAGE_TYPES, DM_IMAGE_MAX_BYTES } from '@/lib/digitalMarketingConstants';

// Selects a File (kept in form state, sent as multipart on submit) with a preview.
// `currentUrl` shows the already-saved image in edit mode.
export default function FileImageUpload({ file, currentUrl, onChange, onError, invalid }) {
  const inputRef = useRef(null);
  const [preview, setPreview] = useState('');

  useEffect(() => {
    if (!file) {
      setPreview('');
      return undefined;
    }
    const url = URL.createObjectURL(file);
    setPreview(url);
    return () => URL.revokeObjectURL(url);
  }, [file]);

  const pick = (f) => {
    if (!f) return;
    if (!DM_IMAGE_TYPES.includes(f.type)) return onError?.('Please upload a JPG, PNG or WebP image.');
    if (f.size > DM_IMAGE_MAX_BYTES) return onError?.('Image must be smaller than 5MB.');
    onChange(f);
  };

  const shown = preview || currentUrl;

  return (
    <div>
      <input
        ref={inputRef}
        type="file"
        accept=".jpg,.jpeg,.png,.webp,image/jpeg,image/png,image/webp"
        className="hidden"
        onChange={(e) => {
          pick(e.target.files?.[0]);
          e.target.value = '';
        }}
      />
      {shown ? (
        <div className="relative inline-block">
          <img src={shown} alt="Preview" className="h-40 w-auto max-w-full rounded-lg border border-gray-200 object-cover" />
          <div className="mt-2 flex gap-2">
            <button type="button" onClick={() => inputRef.current?.click()} className="text-xs font-medium text-blue-600 hover:underline">
              Replace image
            </button>
            {file && (
              <button type="button" onClick={() => onChange(null)} className="inline-flex items-center gap-1 text-xs text-gray-500 hover:text-red-600">
                <X size={12} /> Remove new selection
              </button>
            )}
          </div>
        </div>
      ) : (
        <button
          type="button"
          onClick={() => inputRef.current?.click()}
          onDragOver={(e) => e.preventDefault()}
          onDrop={(e) => {
            e.preventDefault();
            pick(e.dataTransfer.files?.[0]);
          }}
          className={cn(
            'flex w-full flex-col items-center justify-center gap-2 rounded-lg border-2 border-dashed px-4 py-8 text-sm text-gray-500 hover:border-blue-400 hover:bg-blue-50/40',
            invalid ? 'border-red-400' : 'border-gray-300'
          )}
        >
          <Upload size={22} />
          <span>Click or drag an image (JPG, PNG, WebP · max 5MB)</span>
        </button>
      )}
    </div>
  );
}
