import { defineConfig } from "astro/config";
// BASE_PATH is set only for the published copy.
export default defineConfig({ base: process.env.BASE_PATH || "/", build: { inlineStylesheets: "always" }, compressHTML: true });
