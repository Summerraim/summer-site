import { defineConfig } from 'astro/config';
import svelte from '@astrojs/svelte';
import swup from '@swup/astro';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  site: 'https://summerraim.github.io',
  base: '/summer-site/',
  trailingSlash: 'always',
  output: 'static',
  devToolbar: { enabled: false },
  integrations: [
    svelte(),
    swup({
      containers: ['main'],
      theme: false,
      animationClass: false,
      loadOnIdle: false,
      preload: false,
      smoothScrolling: false,
      updateBodyClass: false,
      updateHead: { persistAssets: true },
    }),
  ],
  vite: { plugins: [tailwindcss()] },
});
