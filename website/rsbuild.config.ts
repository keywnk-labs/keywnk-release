import { defineConfig } from "@rsbuild/core";
import { pluginReact } from "@rsbuild/plugin-react";
import { pluginTailwindcss } from "@rsbuild/plugin-tailwindcss";
import { tanstackStart } from "@tanstack/react-start/plugin/rsbuild";

export default defineConfig({
	server: {
		port: 3000,
		// Where the site is served from: "/" on a domain of its own, "/keywnk-release" on GitHub Pages.
		base: process.env.SITE_BASE || "/",
	},
	plugins: [
		pluginReact(),
		pluginTailwindcss(),
		tanstackStart({ prerender: { enabled: true } }),
	],
});
