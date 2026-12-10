import { useState, useEffect } from 'react';
import { canLoadLivePreview, getScreenshotUrl } from '@/lib/previewUtils';

const HOVER_DELAY_MS = 300;
const embeddableCache = new Map(); // url -> Promise<boolean> (shared by every card)

const checkEmbeddable = (url) => {
  if (!embeddableCache.has(url)) {
    embeddableCache.set(
      url,
      fetch(`/api/embeddable?url=${encodeURIComponent(url)}`)
        .then((r) => (r.ok ? r.json() : { embeddable: false }))
        .then((d) => !!d.embeddable)
        .catch(() => false)
    );
  }
  return embeddableCache.get(url);
};

// Controls a hover iframe preview. The iframe is only mounted when:
//  - the pointer stayed on the card for HOVER_DELAY_MS (no work on quick passes),
//  - the device can really hover (not touch) and Save-Data is off,
//  - the server confirms the site allows embedding (otherwise a screenshot of the site is used).
// `knownBlocked`: site is known not to allow embedding -> skip the check and use the screenshot.
export default function useLivePreview(url, isHovered, enabled = true, knownBlocked = false) {
  const [intent, setIntent] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const [shotUrl, setShotUrl] = useState('');
  const [shotLoaded, setShotLoaded] = useState(false);

  useEffect(() => {
    if (!isHovered) {
      setIntent(false);
      return undefined;
    }
    const t = setTimeout(() => setIntent(true), HOVER_DELAY_MS);
    return () => clearTimeout(t);
  }, [isHovered]);

  useEffect(() => {
    if (!intent || mounted || shotUrl || !enabled || !url || url === '#' || !canLoadLivePreview()) return undefined;
    let cancelled = false;
    (knownBlocked ? Promise.resolve(false) : checkEmbeddable(url)).then((ok) => {
      if (cancelled) return;
      // Embeddable -> live iframe. Blocked sites -> scrolling full-page screenshot instead.
      if (ok) setMounted(true);
      else setShotUrl(getScreenshotUrl(url, { full: true }));
    });
    return () => {
      cancelled = true;
    };
  }, [intent, mounted, shotUrl, enabled, knownBlocked, url]);

  return {
    mounted,
    shotUrl,
    show: isHovered && (loaded || shotLoaded),
    onLoad: () => setLoaded(true),
    onShotLoad: () => setShotLoaded(true),
  };
}
