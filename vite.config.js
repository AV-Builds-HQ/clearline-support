import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { writeFile } from 'node:fs/promises';
import { pathToFileURL } from 'node:url';
import { resolve } from 'node:path';
import { PAGES, robots, sitemap } from './src/site.js';

const CLIENT = 'src/client.jsx', DOCUMENT = 'src/Document.jsx', RENDERER = 'node_modules/.prerender';

/** There are no .html files here: React writes each page, on request in dev and once into dist/ at build time. */
const pages = {
  name: 'pages',
  configureServer(server) {
    const send = async (page, status, req, res, next) => {
      try {
        const { render } = await server.ssrLoadModule(`/${DOCUMENT}`);
        const html = await server.transformIndexHtml(req.url, render({ page, script: `/${CLIENT}`, styles: ['/src/style.css'] }));
        res.writeHead(status, { 'content-type': 'text/html' }).end(html);
      } catch (e) { next(e); }
    };
    server.middlewares.use((req, res, next) => {
      const page = req.url.split('?')[0].slice(1).replace(/\.html$/, ''); // old links end in .html
      if (PAGES[page] || page === 'og-home') send(page, 200, req, res, next);
      else next();
    });
    return () => server.middlewares.use((req, res, next) => send('404', 404, req, res, next));
  },
};

async function buildApp(builder) {
  const { output } = await builder.build(builder.environments.client);
  await builder.build(builder.environments.ssr);
  const { base } = builder.config;
  const urls = (wanted) => output.filter(wanted).map((f) => base + f.fileName);
  const { render } = await import(pathToFileURL(resolve(RENDERER, 'Document.js')));
  const props = { script: urls((f) => f.isEntry)[0], styles: urls((f) => f.fileName.endsWith('.css')) };
  // Vercel answers /support with support.html (cleanUrls in vercel.json).
  const files = { 'sitemap.xml': sitemap(), 'robots.txt': robots() };
  for (const page of Object.keys(PAGES)) files[`${page || 'index'}.html`] = render({ page, ...props });
  await Promise.all(Object.entries(files).map(([name, text]) => writeFile(`dist/${name}`, text)));
}

export default defineConfig({
  appType: 'mpa',
  server: { port: 4180, strictPort: true },
  preview: { port: 4181 },
  plugins: [react(), pages],
  builder: { buildApp },
  environments: {
    client: { build: { rolldownOptions: { input: CLIENT } } },
    ssr: { build: { outDir: RENDERER, emptyOutDir: false, copyPublicDir: false, rolldownOptions: { input: DOCUMENT, output: { entryFileNames: '[name].js' } } } },
  },
});
