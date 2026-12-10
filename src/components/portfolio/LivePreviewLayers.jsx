'use client';

import React from 'react';

// Hover layers for useLivePreview(): the live site in an iframe when it allows embedding,
// otherwise a scrolling full-page screenshot of the site.
export default function LivePreviewLayers({ preview, url, title }) {
  return (
    <>
      {preview.mounted && (
        <div className={`absolute inset-0 bg-white overflow-hidden transition-opacity duration-500 ${preview.show ? 'opacity-100' : 'opacity-0'}`}>
          <iframe
            src={url}
            title={`${title} preview`}
            className="border-0 pointer-events-none"
            style={{
              transform: 'scale(0.5)',
              transformOrigin: 'top left',
              width: '200%',
              height: '400%',
              animation: preview.show ? 'iframeScroll 12s ease-in-out 0.3s infinite alternate' : 'none',
            }}
            sandbox="allow-scripts allow-same-origin"
            onLoad={preview.onLoad}
          />
        </div>
      )}
      {preview.shotUrl && (
        <div className={`absolute inset-0 bg-white overflow-hidden transition-opacity duration-500 ${preview.show ? 'opacity-100' : 'opacity-0'}`}>
          <img
            src={preview.shotUrl}
            alt=""
            decoding="async"
            onLoad={preview.onShotLoad}
            className="absolute left-0 w-full h-auto"
            style={{ animation: preview.show ? 'shotScroll 16s ease-in-out 0.3s infinite alternate' : 'none' }}
          />
        </div>
      )}
    </>
  );
}
