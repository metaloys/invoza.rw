import { defineConfig } from 'astro/config';

// 1. Import the sitemap
import sitemap from '@astrojs/sitemap';

// https://astro.build/config
export default defineConfig({
  // 2. Add your live domain name. This is CRITICAL.
  site: 'https://invoza.rw', 
  
  // 3. Add the sitemap integration
  integrations: [sitemap()]
});