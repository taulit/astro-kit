# @taulit/astro-ui

Small shared components for taulit websites (Astro, Tailwind). Every text comes in as a prop.

- `LanguageSwitch.astro`: links to this page in the other languages, the current one marked.
- `SmartBanner.astro`: Safari's Smart App Banner (into `<head>`), nothing without an App Store id.
- `StoreBadges.astro`: App Store / Google Play links as text badges; a badge without `href` is a "coming soon"
  placeholder.

```astro
---
import StoreBadges from '@taulit/astro-ui/StoreBadges.astro'
---
```

## Setup

The components use the site's Tailwind theme tokens: colors `fg`, `bg`, `muted`, `line` and the radius `ui`
(`rounded-ui`). Let Tailwind scan them:

```css
@source '../node_modules/@taulit/astro-ui/src';
```
