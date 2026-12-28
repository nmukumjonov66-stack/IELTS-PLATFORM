import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import fs from 'fs';
import path from 'path';
import {defineConfig} from 'vite';

export default defineConfig(() => {
  const isElectronBuild = process.env.ELECTRON_BUILD === 'true';
  return {
    base: isElectronBuild ? './' : '/',
    plugins: [
      react(),
      tailwindcss(),
      // Copies src/assets into dist/ and builds a self-contained single-file
      // HTML export of the entire platform at dist/nodirbeks-ielts-platform.html.
      {
        name: 'copy-unbundled-src-assets-and-standalone-html',
        closeBundle(error?: Error): void {
          if (error) {
            return;
          }
          const distDir = path.resolve(__dirname, 'dist');
          const srcAssets = path.resolve(__dirname, 'src/assets');
          const distAssets = path.resolve(distDir, 'src/assets');
          if (fs.existsSync(distDir) && fs.existsSync(srcAssets)) {
            fs.cpSync(srcAssets, distAssets, {recursive: true, force: true});
          }

          const distIndexHtmlPath = path.join(distDir, 'index.html');
          const distAssetsDir = path.join(distDir, 'assets');
          if (!fs.existsSync(distIndexHtmlPath) || !fs.existsSync(distAssetsDir)) {
            return;
          }

          const assetFiles = fs.readdirSync(distAssetsDir);
          const jsFile = assetFiles.find((f) => /^index-.*\.js$/.test(f));
          const cssFile = assetFiles.find((f) => /^index-.*\.css$/.test(f));
          if (!jsFile) {
            return;
          }

          let html = fs.readFileSync(distIndexHtmlPath, 'utf8');
          const jsContent = fs
            .readFileSync(path.join(distAssetsDir, jsFile), 'utf8')
            .replace(/<\/script/gi, '\\x3C/script');
          const cssContent = cssFile
            ? fs
                .readFileSync(path.join(distAssetsDir, cssFile), 'utf8')
                .replace(/<\/style/gi, '\\x3C/style')
            : '';

          // Inline local public map/diagram images so offline HTML works on file://
          const inlineAssets: Record<string, string> = {};
          const localImagePaths = [
            '/assets/lmock10-hospitality-map.png',
            '/assets/reading/drucker-hero.png',
            '/assets/reading/hargreaves-diagram.jpg',
            '/assets/reading/hargreaves-hero.jpg',
            '/assets/reading/marine-hero.jpg',
            '/assets/reading/pluto-hero.jpg',
            '/assets/reading/silk-hero.jpg',
            '/assets/reading/strizic-hero.jpg',
          ];
          for (const rel of localImagePaths) {
            const abs = path.resolve(__dirname, 'public', rel.replace(/^\//, ''));
            if (fs.existsSync(abs)) {
              const ext = path.extname(abs).toLowerCase();
              const mime = ext === '.png' ? 'image/png' : 'image/jpeg';
              inlineAssets[rel] = `data:${mime};base64,${fs.readFileSync(abs).toString('base64')}`;
            }
          }

          // Strip external bundle tags emitted by Vite
          html = html.replace(/<script[^>]+src="\/assets\/index-[^"]+\.js"[^>]*><\/script>\s*/gi, '');
          html = html.replace(/<link[^>]+href="\/assets\/index-[^"]+\.css"[^>]*>\s*/gi, '');

          if (cssContent) {
            html = html.replace('</head>', () => `    <style>\n${cssContent}\n    </style>\n  </head>`);
          }

          const bootPayload =
            `<script>` +
            `window.__NODIRBEK_STANDALONE_HTML__=true;` +
            `window.__NODIRBEK_INLINE_ASSETS__=${JSON.stringify(inlineAssets).replace(/</g, '\\u003c')};` +
            `</script>\n` +
            `<!-- NODIRBEK_SNAPSHOT_SLOT -->\n` +
            `<script type="module">\n${jsContent}\n</script>`;

          html = html.replace('</body>', () => `    ${bootPayload}\n  </body>`);
          fs.writeFileSync(path.join(distDir, 'nodirbeks-ielts-platform.html'), html, 'utf8');
        },
        configureServer(server) {
          server.middlewares.use('/nodirbeks-ielts-platform.html', (_req, res, next) => {
            const standalonePath = path.resolve(__dirname, 'dist/nodirbeks-ielts-platform.html');
            if (fs.existsSync(standalonePath)) {
              res.setHeader('Content-Type', 'text/html; charset=utf-8');
              res.setHeader('Cache-Control', 'no-store');
              res.end(fs.readFileSync(standalonePath, 'utf8'));
              return;
            }
            next();
          });
        },
      },
    ],
    resolve: {
      alias: {
        '@': path.resolve(__dirname, '.'),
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
