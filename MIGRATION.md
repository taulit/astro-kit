# Migration

Breaking changes per package and release, newest first, with the steps to update a site. Written for people and for
coding agents.

## 0.1.0: moving a site from the template's local folders

| Site folder | Package                                                                               |
| ----------- | ------------------------------------------------------------------------------------- |
| `src/seo/`  | `@taulit/astro-seo` (functions from the package root, `Seo.astro`, `JsonLd.astro`)    |
| `src/ui/`   | `@taulit/astro-ui` (`LanguageSwitch.astro`, `SmartBanner.astro`, `StoreBadges.astro`) |

1. Add the packages, switch the imports (`../seo/json-ld.ts` → `@taulit/astro-seo`, `../seo/Seo.astro` →
   `@taulit/astro-seo/Seo.astro`, `../ui/StoreBadges.astro` → `@taulit/astro-ui/StoreBadges.astro`).
2. Add `@source '../node_modules/@taulit/astro-ui/src'` to the site's CSS.
3. `Seo` takes images as objects now: `image={{ url, width, height, alt }}` instead of a URL string.
4. Delete `src/seo/` and `src/ui/`.
