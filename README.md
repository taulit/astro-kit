# taulit/astro-kit

Shared packages for taulit websites (Astro, static):

| Package                                   | What                                                                        |
| ----------------------------------------- | --------------------------------------------------------------------------- |
| [`@taulit/astro-seo`](packages/astro-seo) | head tags, structured data, sitemaps, robots.txt, `.well-known` files       |
| [`@taulit/astro-ui`](packages/astro-ui)   | shared website components (language switch, Smart App Banner, store badges) |

## Development

```sh
pnpm install
pnpm check      # format, build, lint, typecheck, tests
```

Try a change in a site before releasing it: `pnpm build` here, then in the site
`pnpm link ../astro-kit/packages/astro-seo` (and back with `pnpm install`).

## Releases

Changesets: every change gets one (`pnpm changeset`). `pnpm version` applies them; once that commit is on `main`,
the release workflow publishes the new versions to npm (with provenance). Sites get them as Renovate PRs. Breaking
changes are described in [`MIGRATION.md`](MIGRATION.md) so an agent can update a site.

MIT licensed.
