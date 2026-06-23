import { Helmet } from 'react-helmet-async'

const BASE_TITLE = 'CareerAI'
const BASE_URL   = 'https://careerai.app'

/**
 * SEOHead — inject per-page <title>, meta description, Open Graph & Twitter tags.
 *
 * @param {string}  title        – Page title (appended with " | CareerAI")
 * @param {string}  description  – Meta description (max ~155 chars)
 * @param {string}  [path]       – Canonical URL path, e.g. "/resume-builder"
 * @param {string}  [ogImage]    – Absolute URL to Open Graph image (optional)
 */
export default function SEOHead({ title, description, path = '', ogImage }) {
  const fullTitle    = title ? `${title} | ${BASE_TITLE}` : `${BASE_TITLE} — AI-Powered Career Assistant`
  const canonicalUrl = `${BASE_URL}${path}`
  const image        = ogImage || `${BASE_URL}/og-default.png`

  return (
    <Helmet>
      {/* Primary */}
      <title>{fullTitle}</title>
      <meta name="description" content={description} />
      <link rel="canonical" href={canonicalUrl} />

      {/* Robots */}
      <meta name="robots" content="index, follow" />

      {/* Open Graph */}
      <meta property="og:type"        content="website" />
      <meta property="og:title"       content={fullTitle} />
      <meta property="og:description" content={description} />
      <meta property="og:url"         content={canonicalUrl} />
      <meta property="og:image"       content={image} />
      <meta property="og:site_name"   content={BASE_TITLE} />

      {/* Twitter / X */}
      <meta name="twitter:card"        content="summary_large_image" />
      <meta name="twitter:title"       content={fullTitle} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image"       content={image} />

      {/* Misc */}
      <meta name="application-name" content={BASE_TITLE} />
      <meta name="theme-color"      content="#0D0D0D" />
    </Helmet>
  )
}
