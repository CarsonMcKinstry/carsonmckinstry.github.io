// @ts-check

import react from '@astrojs/react';
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import prosePlugin from '@tailwindcss/typography';

// https://astro.build/config
export default defineConfig({
	// Enable React to support React JSX components.
	integrations: [
		react()
	],
	site: "https://carsonmckinstry.github.io",
	vite: {
		plugins: [
			tailwindcss(),
			prosePlugin
		]
	}
});
