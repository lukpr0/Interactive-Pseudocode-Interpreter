import adapter from '@sveltejs/adapter-static';
import { mdsvex } from "mdsvex";
import { vitePreprocess } from '@sveltejs/vite-plugin-svelte';

/// <reference types="vitest/config" />
import { sveltekit } from '@sveltejs/kit/vite';
import { defineConfig } from 'vite';

import interpreterVersion from '@interactive-pseudo/interpreter/package.json' with { type: 'json' }
import parserVersion from '@interactive-pseudo/parser/package.json' with { type: 'json' }
import frontendVersion from '@interactive-pseudo/frontend/package.json' with { type: 'json' }

export default defineConfig({
	build: { assetsInlineLimit: Infinity },
	plugins: [
		sveltekit({
			// Consult https://svelte.dev/docs/kit/integrations
			// for more information about preprocessors
			preprocess: [mdsvex({ extensions: ['.md'] }), vitePreprocess()],
			extensions: [".svelte", ".md"],
			// adapter-auto only supports some environments, see https://svelte.dev/docs/kit/adapter-auto for a list.
			// If your environment is not supported, or you settled on a specific environment, switch out the adapter.
			// See https://svelte.dev/docs/kit/adapters for more information about adapters.
			adapter: adapter(),

			paths: {
				base: process.argv.includes('dev') ? '' : process.env.BASE_PATH
			},
			output: { bundleStrategy: 'inline' },
			router: { type: 'hash' }
		})
	],
	test: {
		include: ["./test/**/*.{test,spec}.{js,ts}"],
        exclude: ['**/node_modules', '**/dist'],
	},

	define: {
		__INTERPRETER_VERSION__: JSON.stringify(interpreterVersion.version),
		__PARSER_VERSION__: JSON.stringify(parserVersion.version),
		__FRONTEND_VERSION__: JSON.stringify(frontendVersion.version)
	}
});
