'use client';

import { useEffect, useState } from 'react';
import DOMPurify from 'dompurify';

// Renders admin-authored HTML. Content is sanitized in the browser only after mount:
// DOMPurify cannot sanitize without a DOM, so nothing unsanitized is ever rendered during SSR.
export default function SafeHtml({ html, className = '' }) {
  const [clean, setClean] = useState('');

  useEffect(() => {
    setClean(DOMPurify.sanitize(html || '', { USE_PROFILES: { html: true } }));
  }, [html]);

  return <div className={`dm-prose ${className}`} dangerouslySetInnerHTML={{ __html: clean }} />;
}
