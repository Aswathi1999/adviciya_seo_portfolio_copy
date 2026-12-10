'use client';

import { useState, useRef, useCallback } from 'react';
import { Upload, X, Loader2 } from 'lucide-react';
import { cn } from '@/lib/utils';
import { uploadImage } from '@/lib/api';
import { useToast } from '@/hooks/use-toast';
import { Button } from '@/components/ui/button';

const ACCEPTED_TYPES = [
  'image/jpeg',
  'image/png',
  'image/webp',
  'image/svg+xml',
  'image/gif',
];
const MAX_SIZE = 5 * 1024 * 1024; // 5MB

export default function ImageUpload({
  value,
  onChange,
  folder = 'projects',
}) {
  const [uploading, setUploading] = useState(false);
  const [dragOver, setDragOver] = useState(false);
  const inputRef = useRef(null);
  const { toast } = useToast();

  const handleFile = useCallback(
    async (file) => {
      if (!file) return;

      if (!ACCEPTED_TYPES.includes(file.type)) {
        toast({
          title: 'Invalid file type',
          description: 'Please upload a JPEG, PNG, WebP, SVG, or GIF image.',
          variant: 'destructive',
        });
        return;
      }

      if (file.size > MAX_SIZE) {
        toast({
          title: 'File too large',
          description: 'Image must be smaller than 5MB.',
          variant: 'destructive',
        });
        return;
      }

      try {
        setUploading(true);
        const data = await uploadImage(file, folder);
        // data could be { url, key } object or a string
        const imageUrl = typeof data === 'string' ? data : (data?.url || data?.imageUrl || '');
        if (imageUrl) {
          onChange?.(imageUrl);
        }
      } catch (error) {
        toast({
          title: 'Upload failed',
          description:
            error?.response?.data?.message ||
            error.message ||
            'Something went wrong while uploading the image.',
          variant: 'destructive',
        });
      } finally {
        setUploading(false);
      }
    },
    [folder, onChange, toast]
  );

  const handleDrop = useCallback(
    (e) => {
      e.preventDefault();
      setDragOver(false);
      const file = e.dataTransfer.files?.[0];
      handleFile(file);
    },
    [handleFile]
  );

  const handleDragOver = (e) => {
    e.preventDefault();
    setDragOver(true);
  };

  const handleDragLeave = (e) => {
    e.preventDefault();
    setDragOver(false);
  };

  const handleInputChange = (e) => {
    const file = e.target.files?.[0];
    handleFile(file);
    if (inputRef.current) {
      inputRef.current.value = '';
    }
  };

  const handleRemove = () => {
    onChange?.('');
  };

  if (value) {
    return (
      <div className="relative inline-block">
        <div className="relative h-40 w-40 overflow-hidden rounded-lg border border-gray-200 bg-gray-50">
          <img
            src={value}
            alt="Preview"
            className="h-full w-full object-cover"
            onError={(e) => {
              e.target.style.display = 'none';
              e.target.parentElement.innerHTML = `<div class="flex items-center justify-center h-full w-full text-xs text-gray-400 p-2 text-center">Image uploaded<br/>(preview unavailable)</div>`;
            }}
          />
        </div>
        <Button
          type="button"
          variant="destructive"
          size="icon"
          onClick={handleRemove}
          className="absolute -right-2 -top-2 h-6 w-6 rounded-full"
        >
          <X className="h-3 w-3" />
        </Button>
        <p className="mt-1 text-xs text-gray-400 truncate max-w-[160px]" title={value}>
          {value.split('/').pop()}
        </p>
      </div>
    );
  }

  return (
    <div
      onClick={() => !uploading && inputRef.current?.click()}
      onDrop={handleDrop}
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      className={cn(
        'flex cursor-pointer flex-col items-center justify-center rounded-lg border-2 border-dashed px-6 py-10 transition-colors',
        dragOver
          ? 'border-blue-400 bg-blue-50'
          : 'border-gray-300 hover:border-gray-400',
        uploading && 'pointer-events-none opacity-60'
      )}
    >
      {uploading ? (
        <Loader2 className="h-8 w-8 animate-spin text-gray-400" />
      ) : (
        <Upload className="h-8 w-8 text-gray-400" />
      )}
      <p className="mt-2 text-sm text-gray-500">
        {uploading
          ? 'Uploading...'
          : 'Drag & drop or click to upload'}
      </p>
      <p className="mt-1 text-xs text-gray-400">
        JPEG, PNG, WebP, SVG, GIF (max 5MB)
      </p>
      <input
        ref={inputRef}
        type="file"
        accept=".jpg,.jpeg,.png,.webp,.svg,.gif"
        onChange={handleInputChange}
        className="hidden"
      />
    </div>
  );
}
