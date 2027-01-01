import { defineConfig, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import fs from 'node:fs'
import path from 'node:path'

const SITE_URL = 'https://velours-five.vercel.app'

function googleVerificationPlugin(): Plugin {
  return {
    name: 'google-site-verification',
    transformIndexHtml(html) {
      const token = process.env.GOOGLE_SITE_VERIFICATION?.trim()
      if (!token) return html
      return html.replace(
        '</head>',
        `  <meta name="google-site-verification" content="${token}" />\n  </head>`
      )
    },
  }
}

function seoStaticAssetsPlugin(): Plugin {
  return {
    name: 'velours-seo-static-assets',
    closeBundle() {
      const distDir = path.resolve(__dirname, 'dist')
      const baseHtmlPath = path.join(distDir, 'index.html')
      if (!fs.existsSync(baseHtmlPath)) return

      const baseHtml = fs.readFileSync(baseHtmlPath, 'utf-8')
      const articlesSrc = fs.readFileSync(
        path.resolve(__dirname, 'src/data/journalArticles.ts'),
        'utf-8'
      )

      // Extract published journal articles from source
      const articleMatches = Array.from(
        articlesSrc.matchAll(
          /slug:\s*'([^']+)'[\s\S]*?title:\s*'([^']+)'[\s\S]*?description:\s*'([^']+)'[\s\S]*?publishedAt:\s*'([^']+)'[\s\S]*?updatedAt:\s*'([^']+)'[\s\S]*?published:\s*(true|false)/g
        )
      )
        .filter((m) => m[6] === 'true')
        .map((m) => ({
          slug: m[1],
          title: m[2],
          description: m[3],
          publishedAt: m[4],
          updatedAt: m[5],
        }))

      // 1. Generate scalable sitemap.xml in dist/
      const staticRoutes = [
        { path: '/', changefreq: 'weekly', priority: '1.0' },
        { path: '/templates', changefreq: 'weekly', priority: '0.9' },
        { path: '/create', changefreq: 'weekly', priority: '0.9' },
        { path: '/bouquet/create', changefreq: 'weekly', priority: '0.9' },
        { path: '/journal', changefreq: 'weekly', priority: '0.8' },
        { path: '/about', changefreq: 'monthly', priority: '0.6' },
        { path: '/privacy', changefreq: 'monthly', priority: '0.4' },
        { path: '/terms', changefreq: 'monthly', priority: '0.4' },
        { path: '/contact', changefreq: 'monthly', priority: '0.5' },
      ]

      const urlEntries = [
        ...staticRoutes.map(
          (r) =>
            `  <url>\n    <loc>${SITE_URL}${r.path}</loc>\n    <changefreq>${r.changefreq}</changefreq>\n    <priority>${r.priority}</priority>\n  </url>`
        ),
        ...articleMatches.map(
          (a) =>
            `  <url>\n    <loc>${SITE_URL}/journal/${a.slug}</loc>\n    <lastmod>${a.updatedAt}</lastmod>\n    <changefreq>monthly</changefreq>\n    <priority>0.8</priority>\n  </url>`
        ),
      ].join('\n')

      fs.writeFileSync(
        path.join(distDir, 'sitemap.xml'),
        `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urlEntries}\n</urlset>\n`,
        'utf-8'
      )

      // 2. Prerender route-specific HTML metadata for social & search crawlers
      const routeMeta: { path: string; title: string; description: string }[] = [
        {
          path: '/templates',
          title: 'Letter Templates — Velours',
          description:
            'Explore 12 curated stationery templates including Classic Vintage, Love Notes, Minimal Elegance, Dark Academia, and Floral Garden.',
        },
        {
          path: '/create',
          title: 'Write a Letter — Velours Letter Studio',
          description:
            'Compose a personal digital letter with rich text formatting, animated typography, photos, videos, music, and voice notes.',
        },
        {
          path: '/bouquet/create',
          title: 'Digital Bouquet Atelier — Velours',
          description:
            'Arrange an illustrated botanical bouquet with roses, peonies, anemones, wrapping paper, and a ribbon bow, paired with a personal letter.',
        },
        {
          path: '/journal',
          title: 'The Velours Journal — Letter Writing & Creative Expression',
          description:
            'Essays, guides, and inspiration on letter writing, relationships, occasions, and digital correspondence.',
        },
        {
          path: '/about',
          title: 'About — Velours',
          description:
            'Learn about Velours, a digital letter atelier built for unhurried, meaningful correspondence and illustrated floral gifts.',
        },
        {
          path: '/privacy',
          title: 'Privacy Policy — Velours',
          description:
            'How Velours handles local browser drafts, shared letters, and attached media.',
        },
        {
          path: '/terms',
          title: 'Terms of Use — Velours',
          description:
            'Guidelines for creating and sharing digital letters and bouquets on Velours.',
        },
        {
          path: '/contact',
          title: 'Contact — Velours',
          description:
            'Get in touch with the Velours team for questions, feedback, or collaborations.',
        },
        ...articleMatches.map((a) => ({
          path: `/journal/${a.slug}`,
          title: `${a.title} — The Velours Journal`,
          description: a.description,
        })),
      ]

      for (const route of routeMeta) {
        const canonical = `${SITE_URL}${route.path}`
        let html = baseHtml
          .replace(/<title>[\s\S]*?<\/title>/, `<title>${route.title}</title>`)
          .replace(
            /<meta\s+name="description"\s+content="[^"]*"\s*\/>/,
            `<meta name="description" content="${route.description}" />`
          )
          .replace(
            /<link\s+rel="canonical"\s+href="[^"]*"\s*\/>/,
            `<link rel="canonical" href="${canonical}" />`
          )
          .replace(
            /<meta\s+property="og:title"\s+content="[^"]*"\s*\/>/,
            `<meta property="og:title" content="${route.title}" />`
          )
          .replace(
            /<meta\s+property="og:description"\s+content="[^"]*"\s*\/>/,
            `<meta property="og:description" content="${route.description}" />`
          )
          .replace(
            /<meta\s+property="og:url"\s+content="[^"]*"\s*\/>/,
            `<meta property="og:url" content="${canonical}" />`
          )
          .replace(
            /<meta\s+name="twitter:title"\s+content="[^"]*"\s*\/>/,
            `<meta name="twitter:title" content="${route.title}" />`
          )
          .replace(
            /<meta\s+name="twitter:description"\s+content="[^"]*"\s*\/>/,
            `<meta name="twitter:description" content="${route.description}" />`
          )

        const outDir = path.join(distDir, route.path.replace(/^\//, ''))
        fs.mkdirSync(outDir, { recursive: true })
        fs.writeFileSync(path.join(outDir, 'index.html'), html, 'utf-8')
      }
    },
  }
}

export default defineConfig({
  plugins: [react(), tailwindcss(), googleVerificationPlugin(), seoStaticAssetsPlugin()],
  envPrefix: ['VITE_', 'NEXT_PUBLIC_'],
})
