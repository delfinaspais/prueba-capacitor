import { sveltekit } from '@sveltejs/kit/vite';
import tailwindcss from '@tailwindcss/vite';
import { defineConfig } from 'vite';

export default defineConfig({
	plugins: [tailwindcss(), sveltekit()],
	define: {
		// Reemplaza en compile-time para que +layout.ts no acceda a `process` en el browser
		'process.env.BUILD_TARGET': JSON.stringify(process.env.BUILD_TARGET ?? '')
	}
});
