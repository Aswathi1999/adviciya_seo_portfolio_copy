import { NextResponse } from 'next/server';

// Tells the browser whether a site can be shown in an <iframe>. Sites that send
// X-Frame-Options / CSP frame-ancestors (or are unreachable) render a broken "page" icon in the
// iframe, but still fire its onLoad - so this can't be detected client-side.
const PRIVATE_HOST = /^(localhost|.*\.local|.*\.internal|127\.|10\.|192\.168\.|169\.254\.|172\.(1[6-9]|2\d|3[01])\.|0\.|\[?::1\]?$)/i;

const reply = (embeddable) =>
  NextResponse.json({ embeddable }, { headers: { 'Cache-Control': 'public, max-age=43200, s-maxage=43200' } });

export async function GET(request) {
  let target;
  try {
    target = new URL(new URL(request.url).searchParams.get('url'));
  } catch {
    return NextResponse.json({ error: 'Invalid url' }, { status: 400 });
  }
  if (!['http:', 'https:'].includes(target.protocol) || PRIVATE_HOST.test(target.hostname)) {
    return NextResponse.json({ error: 'Invalid url' }, { status: 400 });
  }

  try {
    const res = await fetch(target.href, {
      redirect: 'follow',
      signal: AbortSignal.timeout(6000),
      headers: { 'User-Agent': 'Mozilla/5.0 (compatible; PreviewCheck/1.0)' },
    });
    // Only headers are needed - don't download the page
    res.body?.cancel?.().catch(() => {});

    if (res.status >= 400) return reply(false);

    const xfo = (res.headers.get('x-frame-options') || '').toLowerCase();
    if (xfo.includes('deny') || xfo.includes('sameorigin')) return reply(false);

    const csp = res.headers.get('content-security-policy') || '';
    const fa = csp.split(';').map((d) => d.trim()).find((d) => d.toLowerCase().startsWith('frame-ancestors'));
    if (fa && !/\*(\s|$)/.test(fa.slice('frame-ancestors'.length))) return reply(false);

    return reply(true);
  } catch {
    return reply(false); // unreachable / too slow -> use the static image
  }
}
