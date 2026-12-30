import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import fs from 'fs';
import path from 'path';
import {defineConfig} from 'vite';
import {CONTACT_DETAILS} from './src/config/contact';
import {applyContactDetailsToHtml, runSeoPrerender} from './scripts/prerender-seo.mjs';

export default defineConfig(() => {
  return {
    plugins: [
      react(),
      tailwindcss(),
      // Injects contact details, geo tags, social handles, and Organization
      // JSON-LD from src/config/contact.ts in both dev and production builds.
      {
        name: 'inject-contact-details',
        transformIndexHtml(html: string): string {
          return applyContactDetailsToHtml(html, CONTACT_DETAILS);
        },
      },
      // Copies src/assets into dist/ so root-relative URLs like
      // "/src/assets/images/..." (e.g. generate_image output) still resolve
      // in production builds. Do not remove.
      {
        name: 'copy-unbundled-src-assets',
        apply: 'build',
        closeBundle(error?: Error): void {
          if (error) {
            return;
          }
          const distDir = path.resolve(import.meta.dirname, 'dist');
          const srcAssets = path.resolve(import.meta.dirname, 'src/assets');
          const distAssets = path.resolve(distDir, 'src/assets');
          if (fs.existsSync(distDir) && fs.existsSync(srcAssets)) {
            fs.cpSync(srcAssets, distAssets, {recursive: true, force: true});
          }
        },
      },
      // Generates per-route static HTML (unique title, description, canonical,
      // hreflang, OpenGraph, Twitter, JSON-LD, and semantic body HTML), 404.html,
      // and synced sitemap.xml so non-JS crawlers (Yahoo/Bing/DuckDuckGo/Yandex)
      // index every public page accurately.
      {
        name: 'seo-prerender-routes',
        apply: 'build',
        async closeBundle(error?: Error): Promise<void> {
          if (error) {
            return;
          }
          const rootDir = import.meta.dirname;
          const distDir = path.resolve(rootDir, 'dist');
          await runSeoPrerender(rootDir, distDir);
        },
      },
    ],
    // Pre-bundle pre-installed React hook libraries at boot so lazy discovery
    // with HMR disabled cannot split React across mismatched .vite/deps hashes.
    optimizeDeps: {
      include: [
        'react',
        'react-dom',
        'react-dom/client',
        'lucide-react',
        'react-router-dom',
        'framer-motion',
        '@reduxjs/toolkit',
        '@reduxjs/toolkit/query/react',
        'react-redux',
        'react-hook-form',
        '@hookform/resolvers/zod',
        'zod',
      ],
    },
    resolve: {
      dedupe: ['react', 'react-dom'],
      alias: {
        '@': path.resolve(import.meta.dirname, '.'),
      },
    },
    build: {
      target: 'es2022',
      sourcemap: true,
      rollupOptions: {
        output: {
          manualChunks(id: string) {
            if (!id.includes('node_modules')) return undefined;
            if (id.includes('recharts') || id.includes('d3-')) {
              return 'vendor-charts';
            }
            if (id.includes('framer-motion') || id.includes('motion-')) {
              return 'vendor-motion';
            }
            if (id.includes('@reduxjs') || id.includes('react-redux')) {
              return 'vendor-redux';
            }
            if (
              id.includes('react-router') ||
              id.includes('react-dom') ||
              id.includes('node_modules/react/')
            ) {
              return 'vendor-react';
            }
            return undefined;
          },
        },
      },
    },
    server: {
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modify—file watching is disabled to prevent flickering during agent edits.
      hmr: process.env.DISABLE_HMR !== 'true',
      // Disable file watching when DISABLE_HMR is true to save CPU during agent edits.
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
