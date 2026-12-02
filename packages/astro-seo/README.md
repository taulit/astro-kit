# @taulit/astro-seo

SEO building blocks for static Astro sites. Generic: every value comes in as a prop or argument, nothing reads site
config. Everything is plain HTML, no client JavaScript.

## Components

```astro
---
import Seo from '@taulit/astro-seo/Seo.astro'
import JsonLd from '@taulit/astro-seo/JsonLd.astro'
import { organization, softwareApplication } from '@taulit/astro-seo'
---

<head>
  <Seo
    title="Stone"
    description="..."
    canonical="https://example.com/"
    siteName="Stone"
    ogLocale="de_DE"
    alternates={[{ hreflang: 'de', href: 'https://example.com/' }, { hreflang: 'x-default', href: 'https://example.com/' }]}
    blockIndexing={import.meta.env.PUBLIC_SITE_ENV !== 'production'}
  />
  <JsonLd data={[organization({ name: 'taulit', url: 'https://taulit.de' })]} />
</head>
```

`Seo`: title, description, robots (`canonical` omitted: `noindex`; `noindex`: `noindex,follow`; `blockIndexing`:
`noindex,nofollow` for staging), canonical, hreflang alternates, Open Graph (with a second vertical image for
Pinterest), Twitter card, search console verification.

## Functions

- Structured data (schema.org): `softwareApplication`, `organization`, `webSite`, `breadcrumbList`, `article`,
  `definedTerm`, `definedTermSet`, `collectionPage`, `serializeJsonLd`.
- `sitemapXml(entries)` with hreflang alternates and `lastmod`, `sitemapIndexXml(sitemaps)`.
- `robotsTxt({ sitemap, disallowAll })`.
- `.well-known` files: `appleAppSiteAssociation(...)` (Universal Links, passkeys), `assetLinks(...)` (App Links,
  credential sharing).

Use them in endpoints, e.g. `src/pages/sitemap.xml.ts` returning `new Response(sitemapXml(entries))`.
