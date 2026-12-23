import {measurementFrame} from "./metrics-frame.js";
import {handle} from '@astrojs/cloudflare/handler';
import {secureLocation, isTagPreview, previewPolicy} from './transport.js';

export default {
  async fetch(request, env, context) {
    const redirect = secureLocation(request);
    if (redirect) return redirect;
    const isFrame = new URL(request.url).pathname === "/metrics-frame/" && request.method === "GET";
    const response = isFrame ? measurementFrame() : await handle(request, env, context);
    const headers = new Headers(response.headers);
    if (!headers.has('Content-Security-Policy')) {
      headers.set('Content-Security-Policy', "default-src 'none'; frame-ancestors 'none'; object-src 'none'; base-uri 'none'; form-action 'none'");
    }
    headers.set('X-Content-Type-Options', 'nosniff');
    if (!isFrame) headers.set('X-Frame-Options', 'DENY');
    if (!isFrame) headers.set('Referrer-Policy','strict-origin-when-cross-origin');
    headers.set('Strict-Transport-Security','max-age=31536000; includeSubDomains');
    headers.set('Cross-Origin-Opener-Policy','same-origin');
    headers.set('Permissions-Policy','camera=(), microphone=(), geolocation=(), payment=(), usb=()');
    if (isTagPreview(request) && response.status === 200 && headers.get('content-type')?.startsWith('text/html')) {
      headers.set('Cross-Origin-Opener-Policy', 'unsafe-none');
      headers.set('Cache-Control', 'private, no-store');
      headers.set('Content-Security-Policy', previewPolicy(headers.get('Content-Security-Policy')));
      for (const name of ['content-length','content-encoding','etag','last-modified']) headers.delete(name);
      const html = (await response.text()).replace(
        /(<meta http-equiv="content-security-policy" content=")([^"]+)"/i,
        (_, prefix, policy) => prefix + previewPolicy(policy) + '"'
      );
      return new Response(html, {headers});
    }
    return new Response(response.body, {status:response.status,statusText:response.statusText,headers});
  }
};
