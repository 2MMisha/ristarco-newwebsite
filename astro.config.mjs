import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://ristar.co',
  trailingSlash: 'always',
  build: { format: 'directory' },
});
