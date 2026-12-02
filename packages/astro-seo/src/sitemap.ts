// Sitemaps with hreflang alternates (https://developers.google.com/search/docs/specialty/international/localized-versions#sitemap)
// and a sitemap index that points to them (https://www.sitemaps.org/protocol.html#index). Google and Bing read both.

type Alternate = { hreflang: string; href: string }
type SitemapEntry = { loc: string; alternates: Alternate[]; lastmod?: string }

const escape = (value: string) =>
  value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')

/** One <url> per entry (absolute URLs); every language version lists all alternates, itself included. */
export function sitemapXml(entries: SitemapEntry[]) {
  const urls = entries.map(({ loc, alternates, lastmod }) =>
    [
      '  <url>',
      `    <loc>${escape(loc)}</loc>`,
      ...(lastmod ? [`    <lastmod>${escape(lastmod)}</lastmod>`] : []),
      ...alternates.map(
        (a) =>
          `    <xhtml:link rel="alternate" hreflang="${escape(a.hreflang)}" href="${escape(a.href)}"/>`,
      ),
      '  </url>',
    ].join('\n'),
  )
  return [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">',
    ...urls,
    '</urlset>',
    '',
  ].join('\n')
}

/** The sitemap index: one <sitemap> per sitemap file (absolute URLs). */
export function sitemapIndexXml(sitemaps: { loc: string; lastmod?: string }[]) {
  return [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...sitemaps.map(({ loc, lastmod }) =>
      [
        '  <sitemap>',
        `    <loc>${escape(loc)}</loc>`,
        ...(lastmod ? [`    <lastmod>${escape(lastmod)}</lastmod>`] : []),
        '  </sitemap>',
      ].join('\n'),
    ),
    '</sitemapindex>',
    '',
  ].join('\n')
}
