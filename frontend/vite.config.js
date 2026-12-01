import { defineConfig } from 'vite';
import { resolve } from 'node:path';

/**
 * Plugin ligero para servir templates/index.html como entrada SPA
 * en desarrollo y preview sin alterar las rutas relativas ../static/*.
 */
function trazaSpaTemplatesPlugin() {
  const spaMiddleware = (req, res, next) => {
    const url = req.url?.split('?')[0] ?? '/';
    const isStaticOrInternal =
      url.startsWith('/static/') ||
      url.startsWith('/@') ||
      url.startsWith('/node_modules/') ||
      url.includes('.');

    if (!isStaticOrInternal || url === '/') {
      req.url = '/templates/index.html';
    }
    next();
  };

  return {
    name: 'traza-spa-templates',
    configureServer(server) {
      server.middlewares.use(spaMiddleware);
    },
    configurePreviewServer(server) {
      server.middlewares.use(spaMiddleware);
    },
  };
}

export default defineConfig({
  plugins: [trazaSpaTemplatesPlugin()],
  build: {
    rollupOptions: {
      input: resolve(__dirname, 'templates/index.html'),
    },
  },
});
