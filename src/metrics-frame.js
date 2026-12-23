// Only this empty document may be embedded by the same origin. All site pages stay DENY.
export function measurementFrame() {
  return new Response('<!doctype html><html><head><meta charset="utf-8"><title>Analytics</title><link rel="stylesheet" href="/metrics-frame.css"><script defer src="/metrics.js"></script></head><body></body></html>', {
    headers: {
      "Content-Type": "text/html; charset=utf-8",
      "Content-Security-Policy": "default-src 'none'; base-uri 'none'; form-action 'none'; frame-ancestors 'self'; script-src 'self' https://www.googletagmanager.com; style-src 'self'; connect-src https://*.google-analytics.com https://*.analytics.google.com https://www.googletagmanager.com; img-src https://*.google-analytics.com https://www.googletagmanager.com",
      "X-Frame-Options": "SAMEORIGIN",
      "X-Robots-Tag": "noindex, nofollow",
      "Referrer-Policy": "no-referrer",
      "Cache-Control": "no-store"
    }
  });
}
