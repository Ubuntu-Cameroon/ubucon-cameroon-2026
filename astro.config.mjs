// @ts-check
import { defineConfig } from 'astro/config';
import { paraglideVitePlugin } from "@inlang/paraglide-js";
import react from '@astrojs/react';
import mdx from '@astrojs/mdx';

import sitemap from "@astrojs/sitemap";

// https://astro.build/config
export default defineConfig({
  integrations: [react(), mdx(), sitemap({
    // Leave out redirect pages and the Indico-only pages that are not linked yet.
    filter: (page) => !/\/(cfp|tickets|programs\/timetable|programs\/topics)\/$/.test(page)
      && page !== "https://2026.ubuntu-cm.org/",
  })],
  i18n: {
    defaultLocale: "en",
    locales: ["en", "fr"],
    routing: {
      prefixDefaultLocale: true
    }
  },
  vite: {
    plugins: [
      paraglideVitePlugin({
        project: "./project.inlang",
        outdir: "./src/paraglide",
        emitTsDeclarations: true,
      }),
    ],
  },
  image: {
    domains: ["events.canonical.com"],
    remotePatterns: [{ protocol: "https" }]
  },
  site: "https://2026.ubuntu-cm.org",
});