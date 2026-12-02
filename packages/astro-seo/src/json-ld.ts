// Structured data (schema.org) for search engines. Generic: callers pass every value.

type Thing = Record<string, unknown>

/** A mobile app with its store pages. */
export const softwareApplication = (p: {
  name: string
  description: string
  url: string
  /** Store pages (App Store, Google Play); empty before the launch. */
  downloadUrls: string[]
  operatingSystem: string
  /** schema.org category, e.g. "LifestyleApplication". */
  category: string
  inLanguage: string
}): Thing => ({
  '@context': 'https://schema.org',
  '@type': 'MobileApplication',
  'name': p.name,
  'description': p.description,
  'url': p.url,
  ...(p.downloadUrls.length > 0 ? { downloadUrl: p.downloadUrls } : {}),
  'operatingSystem': p.operatingSystem,
  'applicationCategory': p.category,
  'inLanguage': p.inLanguage,
})

export const organization = (p: { name: string; url: string; email?: string }): Thing => ({
  '@context': 'https://schema.org',
  '@type': 'Organization',
  'name': p.name,
  'url': p.url,
  ...(p.email ? { email: p.email } : {}),
})

/** The trail from the home page to this page; the last item is the page itself. */
export const breadcrumbList = (items: { name: string; url: string }[]): Thing => ({
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  'itemListElement': items.map((item, i) => ({
    '@type': 'ListItem',
    'position': i + 1,
    'name': item.name,
    'item': item.url,
  })),
})

/** An article about one thing; `about`: that thing (e.g. a definedTerm()), `citation`: the sources. */
export const article = (p: {
  headline: string
  description: string
  url: string
  image?: string
  inLanguage: string
  about: Thing
  publisher?: { name: string; url: string }
  /** ISO date */
  dateModified?: string
  citation?: string[]
}): Thing => ({
  '@context': 'https://schema.org',
  '@type': 'Article',
  'headline': p.headline,
  'description': p.description,
  'url': p.url,
  'mainEntityOfPage': p.url,
  ...(p.image ? { image: p.image } : {}),
  'inLanguage': p.inLanguage,
  'about': withoutContext(p.about),
  ...(p.publisher
    ? {
        publisher: { '@type': 'Organization', ...p.publisher },
        author: { '@type': 'Organization', ...p.publisher },
      }
    : {}),
  ...(p.dateModified ? { dateModified: p.dateModified } : {}),
  ...(p.citation?.length ? { citation: p.citation } : {}),
})

const withoutContext = ({ '@context': _context, ...rest }: Thing) => rest

/**
 * A term of a glossary or catalog (a stone, a mineral): its names, a short definition and its pages elsewhere.
 * `inDefinedTermSet`: URL of the catalog it belongs to.
 */
export const definedTerm = (p: {
  name: string
  description: string
  url: string
  alternateName?: string[]
  sameAs?: string[]
  inDefinedTermSet?: string
  inLanguage: string
  image?: string
}): Thing => ({
  '@context': 'https://schema.org',
  '@type': 'DefinedTerm',
  'name': p.name,
  'description': p.description,
  'url': p.url,
  ...(p.alternateName?.length ? { alternateName: p.alternateName } : {}),
  ...(p.sameAs?.length ? { sameAs: p.sameAs } : {}),
  ...(p.inDefinedTermSet ? { inDefinedTermSet: p.inDefinedTermSet } : {}),
  'inLanguage': p.inLanguage,
  ...(p.image ? { image: p.image } : {}),
})

/** The catalog as a whole (the set its definedTerm()s point to). */
export const definedTermSet = (p: {
  name: string
  description: string
  url: string
  inLanguage: string
}): Thing => ({
  '@context': 'https://schema.org',
  '@type': 'DefinedTermSet',
  'name': p.name,
  'description': p.description,
  'url': p.url,
  'inLanguage': p.inLanguage,
})

/** The site itself (home page). No SearchAction: only for sites with a search results URL. */
export const webSite = (p: {
  name: string
  url: string
  inLanguage: string
  description: string
}): Thing => ({
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  'name': p.name,
  'url': p.url,
  'description': p.description,
  'inLanguage': p.inLanguage,
})

/** A page listing other pages (an index), with its items in order. */
export const collectionPage = (p: {
  name: string
  description: string
  url: string
  inLanguage: string
  items: { name: string; url: string }[]
}): Thing => ({
  '@context': 'https://schema.org',
  '@type': 'CollectionPage',
  'name': p.name,
  'description': p.description,
  'url': p.url,
  'inLanguage': p.inLanguage,
  'mainEntity': {
    '@type': 'ItemList',
    'numberOfItems': p.items.length,
    'itemListElement': p.items.map((item, i) => ({
      '@type': 'ListItem',
      'position': i + 1,
      'name': item.name,
      'url': item.url,
    })),
  },
})

/** JSON for a <script type="application/ld+json">; `<` is escaped so a value can't close the script. */
export const serializeJsonLd = (data: Thing | Thing[]) =>
  JSON.stringify(data).replaceAll('<', '\\u003c')
