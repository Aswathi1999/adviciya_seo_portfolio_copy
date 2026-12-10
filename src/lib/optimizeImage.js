import { getImageProps } from 'next/image';

// Remote hosts allowed in next.config.js `images.remotePatterns` that serve raw,
// full-size uploads. Anything else (local paths, screenshot API, '#', data: URIs)
// is returned untouched.
const OPTIMIZABLE_HOSTS = new Set([
  'adviciya-portfolio-uploads-dev.s3.ap-south-1.amazonaws.com',
  'images.unsplash.com',
]);

function isOptimizable(src) {
  if (typeof src !== 'string' || !src.startsWith('https://')) return false;
  try {
    return OPTIMIZABLE_HOSTS.has(new URL(src).hostname);
  } catch {
    return false;
  }
}

/**
 * Returns `src` / `srcSet` / `sizes` for a plain <img> so the browser downloads a
 * resized AVIF/WebP from the Next.js image optimizer instead of the original upload.
 * Spread the result onto the existing <img> — classes, alt and layout stay the same.
 *
 * @param {string} src - original image URL
 * @param {string} sizes - rendered width hint, e.g. '420px' or '(min-width: 1024px) 400px, 100vw'
 */
export default function optimizeImage(src, sizes) {
  if (!isOptimizable(src)) return { src };
  const { props } = getImageProps({ src, alt: '', fill: true, sizes, quality: 80 });
  return {
    src: props.src,
    srcSet: props.srcSet,
    sizes: props.sizes,
    // The optimizer must download the full original first and can time out on large uploads.
    // If the optimized URL fails, fall back once to the original image instead of a broken icon.
    onError: (e) => {
      const el = e.currentTarget;
      if (el.dataset.imgFallback) return;
      el.dataset.imgFallback = '1';
      el.removeAttribute('srcset');
      el.src = src;
    },
  };
}
