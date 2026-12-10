import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';

/**
 * Serves /privacy and /app (plus /app/...) from their own HTML pages in dev and
 * preview, the way Cloudflare Pages does in production (see public/_redirects).
 */
function pageRoutes(): Plugin {
  const rewrite = (req: { url?: string }, _res: unknown, next: () => void) => {
    const [path, query = ''] = (req.url ?? '').split('?');
    const target =
      path === '/privacy' || path === '/privacy/'
        ? '/privacy.html'
        : path === '/app' || path === '/app/' || path.startsWith('/app/')
          ? '/app.html'
          : null;
    if (target) req.url = target + (query ? `?${query}` : '');
    next();
  };
  return {
    name: 'page-routes',
    configureServer: (server) => void server.middlewares.use(rewrite),
    configurePreviewServer: (server) => void server.middlewares.use(rewrite),
  };
}

export default defineConfig({
  plugins: [react(), pageRoutes()],
  server: { port: 5175, host: '127.0.0.1' },
  build: {
    target: 'es2020',
    rollupOptions: {
      input: {
        main: 'index.html',
        privacy: 'privacy.html',
        app: 'app.html',
      },
    },
  },
});
