// Hosts known to block iframe embedding (e.g. X-Frame-Options: DENY / CSP frame-ancestors).
// Their live preview always falls back to the static screenshot instead of a broken/blank iframe.
export const PREVIEW_BLOCKED_HOSTS = ['app.139.84.155.231.nip.io', 'www.torabullion.com'];

export const isPreviewBlocked = (url) => {
  try {
    return PREVIEW_BLOCKED_HOSTS.includes(new URL(url).hostname);
  } catch {
    return false;
  }
};
