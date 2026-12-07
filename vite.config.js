import { defineConfig } from 'vite';

/**
 * GitHub Pages project site base path.
 * Change VITE_REPO_NAME (or the default below) if the GitHub repo is not named qe-study.
 * Expected URL: https://kencho51.github.io/<repo>/
 */
const repoName = (process.env.VITE_REPO_NAME || 'qe-study').replace(/^\/+|\/+$/g, '');

export default defineConfig(({ command }) => ({
  // Production builds use /qe-study/ so assets resolve on GitHub Pages.
  // Dev server keeps '/' so npm run dev works at http://127.0.0.1:5173/
  base: command === 'build' ? `/${repoName}/` : '/',
  server: { host: '127.0.0.1', port: 5173 },
  preview: { host: '127.0.0.1', port: 5173 },
}));
