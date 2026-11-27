import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import { transformSync } from 'esbuild';
import fs from 'fs';
import path from 'path';
import { defineConfig } from 'vite';

export default defineConfig(() => {
  return {
    base: './',
    plugins: [
      react(),
      tailwindcss(),
      {
        name: 'export-singlefile-html',
        apply: 'build' as const,
        closeBundle(error?: Error): void {
          if (error) return;
          const distDir = path.resolve(__dirname, 'dist');
          const indexPath = path.join(distDir, 'index.html');
          if (!fs.existsSync(indexPath)) return;

          let html = fs.readFileSync(indexPath, 'utf-8');
          const assetsDir = path.join(distDir, 'assets');
          const assetDataUris = new Map<string, string>();

          if (fs.existsSync(assetsDir)) {
            for (const file of fs.readdirSync(assetsDir)) {
              if (file.endsWith('.webp')) {
                const b64 = fs.readFileSync(path.join(assetsDir, file)).toString('base64');
                const dataUri = `data:image/webp;base64,${b64}`;
                assetDataUris.set(`./assets/${file}`, dataUri);
                assetDataUris.set(`/assets/${file}`, dataUri);
                assetDataUris.set(`assets/${file}`, dataUri);
              }
            }
          }

          // Inline stylesheets
          html = html.replace(
            /<link\b[^>]*rel=["']stylesheet["'][^>]*href=["']([^"']+)["'][^>]*>/gi,
            (match, href: string) => {
              const filePath = path.join(distDir, href.replace(/^\.?\//, ''));
              if (!fs.existsSync(filePath)) return match;
              const css = fs.readFileSync(filePath, 'utf-8');
              return `<style>${css}</style>`;
            }
          );

          // Inline and minify bundled module scripts with embedded base64 WebP assets
          html = html.replace(
            /<script\b[^>]*type=["']module["'][^>]*src=["']([^"']+)["'][^>]*><\/script>/gi,
            (match, src: string) => {
              const filePath = path.join(distDir, src.replace(/^\.?\//, ''));
              if (!fs.existsSync(filePath)) return match;
              let js = fs.readFileSync(filePath, 'utf-8');
              for (const [assetPath, dataUri] of assetDataUris.entries()) {
                js = js.split(assetPath).join(dataUri);
              }
              js = transformSync(js, { minify: true, loader: 'js', target: 'es2020' }).code;
              js = js.replace(/<\/script/gi, '<\\/script');
              return `<script type="module">${js}</script>`;
            }
          );

          const singleFileName = 'paraguay-published.html';
          fs.writeFileSync(path.join(distDir, singleFileName), html, 'utf-8');

          const publicDir = path.resolve(__dirname, 'public');
          if (!fs.existsSync(publicDir)) fs.mkdirSync(publicDir, { recursive: true });
          fs.writeFileSync(path.join(publicDir, singleFileName), html, 'utf-8');
        },
      },
    ],
    build: {
      minify: 'esbuild' as const,
      cssMinify: true,
    },
    resolve: {
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },
    server: {
      hmr: process.env.DISABLE_HMR !== 'true',
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
