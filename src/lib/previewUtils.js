// Helpers for the live-preview (iframe + screenshot) on project cards.

// Screenshot is generated server-side (key stays in env) via /api/screenshot.
export const getScreenshotUrl = (url, { full = false } = {}) =>
  `/api/screenshot?url=${encodeURIComponent(url)}${full ? '&full=1' : ''}`;

// Cards fall back to a generic stock image when a project has no upload; that is not a "real" image.
export const hasOwnImage = (src) => !!src && !src.includes('images.unsplash.com');

// Live iframe previews only on devices that really hover, and never when the user asked to save data.
export const canLoadLivePreview = () => {
  if (typeof window === 'undefined') return false;
  if (navigator.connection?.saveData) return false;
  return window.matchMedia?.('(hover: hover) and (pointer: fine)').matches ?? false;
};
