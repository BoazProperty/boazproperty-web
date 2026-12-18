import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://boazproperty.com',
  output: 'static',
  trailingSlash: 'always',
  build: { format: 'directory' },
});
