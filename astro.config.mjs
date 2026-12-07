// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// https://astro.build/config
export default defineConfig({
	// The live address. Used for canonical URLs and the sitemap.
	// Live on the client's own domain (DNS on Cloudflare since Dec 2026).
	site: 'https://shivsagarenterprise.com',
	integrations: [sitemap({ filter: (page) => !page.endsWith('/404/') })],
});
