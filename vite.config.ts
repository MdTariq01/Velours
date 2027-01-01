import { defineConfig, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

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

export default defineConfig({
  plugins: [react(), tailwindcss(), googleVerificationPlugin()],
  envPrefix: ['VITE_', 'NEXT_PUBLIC_'],
})
