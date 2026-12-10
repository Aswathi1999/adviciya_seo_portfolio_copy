'use client';

import React, { useState, useEffect } from 'react';
import optimizeImage from '@/lib/optimizeImage';
import { isPreviewBlocked } from '@/lib/previewBlocklist';
import { getScreenshotUrl, hasOwnImage } from '@/lib/previewUtils';
import useLivePreview from '@/hooks/useLivePreview';
import LivePreviewLayers from './LivePreviewLayers';

// Card image with an optional live website preview on hover.
// - Uses the project's own (stored) image whenever there is one; a screenshot is only the fallback.
// - Nothing external is requested until the user has hovered for HOVER_DELAY_MS (not on quick passes).
// - No iframe on touch devices, with Save-Data on, or for sites known to block embedding.
export default function ProjectPreviewImage({ project, isHovered }) {
  const hasLink = !!project.link && project.link !== '#';
  const [imgSrc, setImgSrc] = useState(project.image);
  const [intent, setIntent] = useState(false);
  const ownImage = hasOwnImage(project.image);
  const livePreview = hasLink && !isPreviewBlocked(project.link);
  const preview = useLivePreview(project.link, isHovered, hasLink, !livePreview);

  // Hover intent: only act once the pointer has stayed for a moment
  useEffect(() => {
    if (!isHovered) {
      setIntent(false);
      return undefined;
    }
    const t = setTimeout(() => setIntent(true), 300);
    return () => clearTimeout(t);
  }, [isHovered]);

  useEffect(() => {
    if (!intent || !hasLink) return;
    // Screenshot only as a fallback for projects without their own image
    if (!ownImage) {
      const shot = getScreenshotUrl(project.link);
      const img = new Image();
      img.onload = () => setImgSrc(shot);
      img.src = shot;
    }
  }, [intent, hasLink, ownImage, project.link]);

  const showIframe = preview.show;

  return (
    <div className="w-full h-full relative">
      <img
        {...optimizeImage(imgSrc, '(min-width: 1024px) 440px, (min-width: 768px) 50vw, 100vw')}
        decoding="async"
        loading="lazy"
        alt={project.name}
        className={`w-full h-full object-cover transition-all duration-500 ${showIframe ? 'opacity-0' : 'opacity-100 group-hover:scale-105'}`}
      />
      <LivePreviewLayers preview={preview} url={project.link} title={project.name} />
    </div>
  );
}
