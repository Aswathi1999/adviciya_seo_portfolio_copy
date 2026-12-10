import { NextResponse } from 'next/server';

// Server-side proxy for screenshotone so the access key never ships to the browser.
// Usage: /api/screenshot?url=https://example.com  -> 302 to the screenshot image.
export async function GET(request) {
  const key = process.env.SCREENSHOTONE_ACCESS_KEY;
  const params = new URL(request.url).searchParams;
  const target = params.get('url');
  const full = params.get('full') === '1';

  let parsed;
  try {
    parsed = new URL(target);
  } catch {
    return NextResponse.json({ error: 'Invalid url' }, { status: 400 });
  }
  if (!['http:', 'https:'].includes(parsed.protocol)) {
    return NextResponse.json({ error: 'Invalid url' }, { status: 400 });
  }
  if (!key) {
    return NextResponse.json({ error: 'Screenshot service not configured' }, { status: 503 });
  }

  const shot =
    `https://api.screenshotone.com/take?url=${encodeURIComponent(parsed.href)}` +
    '&viewport_width=1920&viewport_height=1080&device_scale_factor=1&format=jpg&image_quality=80' +
    '&block_ads=true&block_cookie_banners=true&block_trackers=true&delay=3&cache=true' +
    (full ? '&full_page=true&full_page_max_height=5000' : '') +
    `&access_key=${encodeURIComponent(key)}`;

  return NextResponse.redirect(shot, {
    status: 302,
    headers: { 'Cache-Control': 'public, max-age=86400, s-maxage=86400' },
  });
}
