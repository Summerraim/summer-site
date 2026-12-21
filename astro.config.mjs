import { defineConfig } from 'astro/config';
import svelte from '@astrojs/svelte';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  site: 'https://summerraim.github.io',
  base: '/summer-site/',
  trailingSlash: 'always',
  output: 'static',
  integrations: [svelte()],
  vite: { plugins: [tailwindcss()] },
});
