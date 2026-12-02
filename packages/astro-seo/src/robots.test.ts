import { expect, test } from 'vitest'
import { robotsTxt } from './robots.ts'

const sitemap = 'https://example.com/sitemap.xml'

test('production allows everything and names the sitemap', () => {
  expect(robotsTxt({ sitemap })).toBe(`User-agent: *\nAllow: /\n\nSitemap: ${sitemap}\n`)
})

test('staging disallows everything and names no sitemap', () => {
  expect(robotsTxt({ sitemap, disallowAll: true })).toBe('User-agent: *\nDisallow: /\n')
})
