const production = new Set(['marselectronics.co.id','www.marselectronics.co.id']);
export function secureLocation(request) {
  const url = new URL(request.url);
  if (url.protocol !== 'http:' || !production.has(url.hostname)) return null;
  url.protocol = 'https:';
  url.port = '';
  return Response.redirect(url.href, ['GET','HEAD'].includes(request.method) ? 301 : 308);
}

// Keep the Tag Assistant opener only on explicit homepage preview navigations.
export function isTagPreview(request) {
  const url = new URL(request.url);
  const source = request.headers.get('referer');
  return request.method === 'GET' && url.origin === 'https://marselectronics.co.id' &&
    ['/', '/en/'].includes(url.pathname) && /^\?gtm_debug=\d+$/.test(url.search) &&
    (!source || /^https:\/\/(tagassistant|tagmanager)\.google\.com\//.test(source) ||
      source === url.href);
}

// Both Astro's meta policy and the response header are enforced by the browser.
export function previewPolicy(policy) {
  return policy
    .replace("script-src 'self'", "script-src 'self' https://tagmanager.google.com")
    .replace("style-src 'self'", "style-src 'self' https://www.googletagmanager.com https://tagmanager.google.com https://fonts.googleapis.com")
    .replace("img-src 'self'", "img-src 'self' https://ssl.gstatic.com https://www.gstatic.com")
    .replace("font-src 'self'", "font-src 'self' https://fonts.gstatic.com data:")
    .replace("frame-src 'self'", "frame-src 'self' https://www.googletagmanager.com https://tagassistant.google.com");
}
