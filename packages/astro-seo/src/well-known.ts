// Files under /.well-known that link the website to the app: Universal Links and passkeys on iOS, App Links and
// credential sharing on Android. Pure functions; the site passes its app's ids.

/** One rule of an apple-app-site-association `components` list, e.g. `{ '/': '/app/*' }`. */
type AppLinkComponent = { '/': string; 'exclude'?: boolean; 'comment'?: string }

/**
 * apple-app-site-association. `appIds`: "<Team ID>.<bundle id>". `components`: the paths that open the app, first
 * match wins. `webcredentials`: lets the app use the site's passkeys and saved passwords.
 */
export const appleAppSiteAssociation = (p: {
  appIds: string[]
  components: AppLinkComponent[]
  webcredentials: boolean
}) => ({
  applinks: { details: [{ appIDs: p.appIds, components: p.components }] },
  ...(p.webcredentials ? { webcredentials: { apps: p.appIds } } : {}),
})

/**
 * assetlinks.json (Digital Asset Links). `fingerprints`: SHA-256 of every certificate that signs the app.
 * `loginCredentials`: share saved passwords and passkeys between site and app.
 */
export const assetLinks = (p: {
  packageName: string
  fingerprints: string[]
  loginCredentials: boolean
}) => [
  {
    relation: [
      'delegate_permission/common.handle_all_urls',
      ...(p.loginCredentials ? ['delegate_permission/common.get_login_creds'] : []),
    ],
    target: {
      namespace: 'android_app',
      package_name: p.packageName,
      sha256_cert_fingerprints: p.fingerprints,
    },
  },
]
