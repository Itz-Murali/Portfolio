import { SITE_URL } from '$lib/config/site.svelte';
export const prerender = true;
export const GET = () => new Response(`User-Agent: *\nAllow: /\nDisallow: /api/\n\nHost: ${SITE_URL}\nSitemap: ${SITE_URL}/sitemap.xml\n`, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' }
});
