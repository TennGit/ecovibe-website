import type { APIRoute } from 'astro';
import { LANGS, HTML_LANG, abs } from '../i18n';
import { services } from '../data/services';
import { products } from '../data/products';
import { cases } from '../data/cases';
import { industries } from '../data/industries';

// One <url> per page and language, with hreflang alternates for every language.
const paths = [
    '',
    'services/',
    ...services.map((s) => `services/${s.slug}/`),
    'products/',
    ...products.map((p) => `products/${p.slug}/`),
    'case-studies/',
    ...cases.map((c) => `case-studies/${c.slug}/`),
    'industries/',
    ...industries.map((i) => `industries/${i.slug}/`),
    'white-label/',
    'bol-com-integration/',
    'about/',
    'how-we-work/',
    'contact/',
    'privacy/',
    'terms/',
];

export const GET: APIRoute = () => {
    const lastmod = new Date().toISOString().slice(0, 10);
    const urls = paths.flatMap((p) =>
        LANGS.map((lang) => {
            const alternates = LANGS.map((l) => `    <xhtml:link rel="alternate" hreflang="${HTML_LANG[l]}" href="${abs(l, p)}"/>`).join('\n');
            return `  <url>
    <loc>${abs(lang, p)}</loc>
    <lastmod>${lastmod}</lastmod>
${alternates}
    <xhtml:link rel="alternate" hreflang="x-default" href="${abs('en', p)}"/>
  </url>`;
        }),
    );
    const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${urls.join('\n')}
</urlset>
`;
    return new Response(xml, { headers: { 'Content-Type': 'application/xml' } });
};
