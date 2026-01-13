import tailwindcss from "@tailwindcss/vite";
import { devtools } from "@tanstack/devtools-vite";
import { tanstackStart } from "@tanstack/react-start/plugin/vite";
import viteReact from "@vitejs/plugin-react";
import { defineConfig } from "vite";
import viteTsConfigPaths from "vite-tsconfig-paths";

const config = defineConfig({
	plugins: [
		devtools(),
		// this is the plugin that enables path aliases
		viteTsConfigPaths({
			projects: ["./tsconfig.json"],
		}),
		tailwindcss(),
		tanstackStart({
			prerender: {
				// Enable prerendering
				enabled: true,

				// Enable if you need pages to be at `/page/index.html` instead of `/page.html`
				autoSubfolderIndex: true,
			},
		}),
		viteReact(),
	],
	optimizeDeps: { exclude: ["impit"] },
});

export default config;
