/**
 * robots.txt. `sitemap`: absolute URL of the sitemap (index), named so crawlers find it. `disallowAll`: a staging or
 * preview build, nothing may be crawled and no sitemap is named.
 */
export function robotsTxt({
  sitemap,
  disallowAll = false,
}: {
  sitemap: string
  disallowAll?: boolean
}) {
  return disallowAll
    ? 'User-agent: *\nDisallow: /\n'
    : `User-agent: *\nAllow: /\n\nSitemap: ${sitemap}\n`
}
