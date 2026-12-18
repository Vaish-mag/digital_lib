import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from 'tailwindcss';
import autoprefixer from 'autoprefixer';
import { fetchExamNews } from './api/news.js';

function localNewsApiPlugin() {
  return {
    name: 'edubharat-local-news-api',
    configureServer(server) {
      const env = loadEnv(server.config.mode, process.cwd(), '');

      server.middlewares.use((req, _res, next) => {
        const pathname = req.url?.split('?')[0];
        if (pathname === '/news.html' || pathname === '/news-detail.html') {
          const query = req.url.includes('?') ? `?${req.url.split('?')[1]}` : '';
          req.url = `/index.html${query}`;
        }
        next();
      });

      server.middlewares.use('/api/news', async (req, res) => {
        if (req.method && req.method !== 'GET') {
          res.statusCode = 405;
          res.setHeader('Content-Type', 'application/json; charset=utf-8');
          res.end(JSON.stringify({ status: 'error', message: 'Method Not Allowed' }));
          return;
        }

        try {
          const url = new URL(req.url || '/', 'http://localhost');
          const params = Object.fromEntries(url.searchParams.entries());
          const payload = await fetchExamNews({
            category: params.category,
            lang: params.lang,
            q: params.q,
            page: params.page,
            size: params.size,
            apiKey: env.NEWSDATA_API_KEY || process.env.NEWSDATA_API_KEY,
          });

          res.statusCode = 200;
          res.setHeader('Content-Type', 'application/json; charset=utf-8');
          res.end(JSON.stringify(payload));
        } catch (error) {
          console.error('[Vite Local News API Error]', error?.message || error);
          res.statusCode = 500;
          res.setHeader('Content-Type', 'application/json; charset=utf-8');
          res.end(
            JSON.stringify({
              status: 'error',
              message: 'Unable to load news bulletins.',
              results: [],
              next_page: null,
            }),
          );
        }
      });
    },
  };
}

export default defineConfig({
  plugins: [react(), localNewsApiPlugin()],
  css: {
    postcss: {
      plugins: [tailwindcss(), autoprefixer()],
    },
  },
});
