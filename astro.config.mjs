import { defineConfig } from 'astro/config';

// https://astro.build/config
export default defineConfig({
  output: 'static',
  site: 'https://gtavi.ghostwebstudios.com',
  server: {
    host: true, // Exposes server to network / Tailscale (0.0.0.0)
    port: 4321
  }
});
