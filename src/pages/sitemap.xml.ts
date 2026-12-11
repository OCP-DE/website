import type { APIRoute } from 'astro';
import { languagePages, siteOrigin } from '../lib/site-routes';

// The ten DE/EN content pages. Each entry names its other-language version, so search
// engines show German visitors the German page and English visitors the English one.
// Legal pages (noindex), the e-mail disclaimer and the legacy redirect paths are not listed.
export const GET: APIRoute = () => {
  const lastmod = new Date().toISOString().slice(0, 10);
  const pages = Object.keys(languagePages.de) as (keyof typeof languagePages.de)[];
  const alternates = (page: (typeof pages)[number]) =>
    [
      `<xhtml:link rel="alternate" hreflang="de" href="${siteOrigin}${languagePages.de[page]}"/>`,
      `<xhtml:link rel="alternate" hreflang="en" href="${siteOrigin}${languagePages.en[page]}"/>`,
      `<xhtml:link rel="alternate" hreflang="x-default" href="${siteOrigin}${languagePages.de[page]}"/>`,
    ].join('');
  const entries = pages.flatMap((page) =>
    (['de', 'en'] as const).map(
      (language) =>
        `  <url><loc>${siteOrigin}${languagePages[language][page]}</loc><lastmod>${lastmod}</lastmod>${alternates(page)}</url>`,
    ),
  );
  const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${entries.join('\n')}
</urlset>
`;
  return new Response(body, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};
