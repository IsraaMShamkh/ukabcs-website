import { defineConfig } from 'astro/config';
import fs from 'node:fs';

// News items with status: "preview" are review drafts: built at /news/<slug>/ but kept out of the sitemap.
const previewNews = fs.readdirSync('./src/content/news')
  .filter((f) => f.endsWith('.md') && /^status:\s*["']?preview/m.test(fs.readFileSync(`./src/content/news/${f}`, 'utf8')))
  .map((f) => `/news/${f.replace(/\.md$/, '')}/`);
import sitemap from '@astrojs/sitemap';
import react from '@astrojs/react';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  site: 'https://www.ukabcs.co.uk',
  integrations: [sitemap({ filter: (page) => !previewNews.some((p) => page.endsWith(p)) }), react()],
  output: 'static',
  redirects: {
    '/ip-innovation': '/copyright-registration',
  },
  vite: {
    plugins: [tailwindcss()],
    optimizeDeps: {
      include: [
        'react',
        'react-dom',
        'lucide-astro',
        'lucide-react',
        'motion',
        'class-variance-authority',
        'cn'
      ]
    }
  }
});
