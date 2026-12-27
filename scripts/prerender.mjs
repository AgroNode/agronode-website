// Runs after `vite build`: writes one static HTML page per language, plus robots.txt and sitemap.xml.
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { dirname, resolve } from 'node:path'
import { pathToFileURL } from 'node:url'

const dist = resolve(process.argv[2] ?? 'dist')
const { languagePath, languages, render, translations } = await import(
  pathToFileURL(resolve('node_modules/.tmp/ssr/entry-server.js')).href
)

const vercelHost = process.env.VERCEL_PROJECT_PRODUCTION_URL
const siteUrl = (
  process.env.VITE_SITE_URL?.trim() ||
  (vercelHost ? `https://${vercelHost}` : 'https://agronode-website.vercel.app')
).replace(/\/+$/, '')
if (!/^https?:\/\//.test(siteUrl)) throw new Error(`VITE_SITE_URL must start with http(s)://, got "${siteUrl}"`)

const repository = 'https://github.com/AgroNode/agronode'
const image = `${siteUrl}/og.png`
const locales = { en: 'en_US', de: 'de_DE', fr: 'fr_FR', es: 'es_ES', it: 'it_IT' }

const url = (language) => siteUrl + languagePath(language)
const escape = (text) =>
  text.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;')

const alternates = [...languages.map((language) => [language, url(language)]), ['x-default', url('en')]]

const structuredData = (language) => {
  const { meta, faq } = translations[language]
  return {
    '@context': 'https://schema.org',
    '@graph': [
      { '@type': 'WebSite', '@id': `${siteUrl}/#website`, name: 'AgroNode', url: `${siteUrl}/`, inLanguage: languages },
      {
        '@type': 'SoftwareApplication',
        '@id': `${siteUrl}/#software`,
        name: 'AgroNode',
        description: meta.description,
        url: url(language),
        image,
        applicationCategory: 'BusinessApplication',
        operatingSystem: 'Linux, Docker',
        license: 'https://opensource.org/license/mit',
        isAccessibleForFree: true,
        offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
        sameAs: [repository],
      },
      {
        '@type': 'FAQPage',
        '@id': `${url(language)}#faq`,
        inLanguage: language,
        mainEntity: faq.items.map(({ question, answer }) => ({
          '@type': 'Question',
          name: question,
          acceptedAnswer: { '@type': 'Answer', text: answer },
        })),
      },
    ],
  }
}

const head = (language) => {
  const { meta } = translations[language]
  const title = escape(meta.title)
  const description = escape(meta.description)
  return [
    `<title>${title}</title>`,
    `<meta name="description" content="${description}" />`,
    `<link rel="canonical" href="${url(language)}" />`,
    ...alternates.map(([code, href]) => `<link rel="alternate" hreflang="${code}" href="${href}" />`),
    '<meta property="og:type" content="website" />',
    '<meta property="og:site_name" content="AgroNode" />',
    `<meta property="og:title" content="${title}" />`,
    `<meta property="og:description" content="${description}" />`,
    `<meta property="og:url" content="${url(language)}" />`,
    `<meta property="og:locale" content="${locales[language]}" />`,
    ...languages
      .filter((other) => other !== language)
      .map((other) => `<meta property="og:locale:alternate" content="${locales[other]}" />`),
    `<meta property="og:image" content="${image}" />`,
    '<meta property="og:image:width" content="1200" />',
    '<meta property="og:image:height" content="630" />',
    '<meta property="og:image:alt" content="AgroNode: open-source greenhouse monitoring" />',
    '<meta name="twitter:card" content="summary_large_image" />',
    `<script type="application/ld+json">${JSON.stringify(structuredData(language)).replaceAll('<', '\\u003c')}</script>`,
  ].join('\n    ')
}

const template = readFileSync(resolve(dist, 'index.html'), 'utf8')
const fill = (html, marker, value) => {
  if (html.split(marker).length !== 2) throw new Error(`Expected exactly one ${marker} in index.html`)
  return html.replace(marker, () => value)
}

for (const language of languages) {
  let html = fill(template, '<html lang="en">', `<html lang="${language}">`)
  html = fill(html, '<title>AgroNode</title>', head(language))
  html = html.replace(/\n\s*<!-- scripts\/prerender[^>]*-->/, '')
  html = fill(html, '<div id="root"></div>', `<div id="root">${render(language)}</div>`)
  const file = resolve(dist, `.${languagePath(language)}`, 'index.html')
  mkdirSync(dirname(file), { recursive: true })
  writeFileSync(file, html)
}

const links = alternates
  .map(([code, href]) => `    <xhtml:link rel="alternate" hreflang="${code}" href="${href}"/>`)
  .join('\n')
const entries = languages.map((language) => `  <url>\n    <loc>${url(language)}</loc>\n${links}\n  </url>`).join('\n')
writeFileSync(
  resolve(dist, 'sitemap.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${entries}\n</urlset>\n`,
)
writeFileSync(resolve(dist, 'robots.txt'), `User-agent: *\nAllow: /\n\nSitemap: ${siteUrl}/sitemap.xml\n`)

console.log(`Prerendered ${languages.length} languages for ${siteUrl}`)
