import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://marwahaddadi.vercel.app',
  trailingSlash: 'ignore',
  build: { format: 'directory' },
  prefetch: { prefetchAll: false, defaultStrategy: 'hover' },
});
