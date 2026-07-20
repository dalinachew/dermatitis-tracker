import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { VitePWA } from 'vite-plugin-pwa'

// https://vite.dev/config/
export default defineConfig({
  base: '/dermatitis-tracker/',
  plugins: [
    react(),
    VitePWA({
      registerType: 'autoUpdate',
      includeAssets: ['icon.svg'],
      manifest: {
        name: 'Contact Dermatitis Tracker',
        short_name: 'DermaTrack',
        description: 'Track exposures and symptom severity to spot palm dermatitis triggers.',
        theme_color: '#c17b4e',
        background_color: '#faf3ea',
        display: 'standalone',
        start_url: '/dermatitis-tracker/',
        scope: '/dermatitis-tracker/',
        icons: [
          {
            src: 'icon.svg',
            sizes: 'any',
            type: 'image/svg+xml',
            purpose: 'any maskable',
          },
        ],
      },
    }),
  ],
})
