import { defineConfig } from 'astro/config';

const base = process.env.BASE_PATH || '/';

export default defineConfig({
  site: 'https://willowgslf-lgtm.github.io',
  base,
  output: 'static',
  build: {
    assets: 'assets'
  }
});
