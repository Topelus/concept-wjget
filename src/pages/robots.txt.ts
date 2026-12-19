import type { APIRoute } from 'astro';
import { site } from '../site.config';

/** robots.txt généré : bloque tout si le site est un concept non officiel. */
export const GET: APIRoute = () => {
  const body = site.concept.enabled
    ? 'User-agent: *\nDisallow: /\n'
    : `User-agent: *\nAllow: /\n\nSitemap: ${new URL('sitemap-index.xml', site.url + '/').href}\n`;
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
