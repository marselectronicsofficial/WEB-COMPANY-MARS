const production = new Set(['marselectronics.co.id','www.marselectronics.co.id']);
export function secureLocation(request) {
  const url = new URL(request.url);
  if (url.protocol !== 'http:' || !production.has(url.hostname)) return null;
  url.protocol = 'https:';
  url.port = '';
  return Response.redirect(url.href, ['GET','HEAD'].includes(request.method) ? 301 : 308);
}
