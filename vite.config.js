import { defineConfig } from "vite";

// Static one-page site. `base: "/"` keeps asset URLs rooted at
// https://searchdeskhq.com/ for GitHub Pages, Cloudflare Pages, Vercel, and Netlify.
export default defineConfig({
  base: "/",
  root: ".",
  publicDir: "public",
  build: {
    outDir: "dist",
    emptyOutDir: true,
  },
});
