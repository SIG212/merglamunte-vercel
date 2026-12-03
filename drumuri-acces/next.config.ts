import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    rules: {
      // Scoped to globals.css by filename (not "*.css"): a wildcard here
      // would also intercept every *.module.css file (cabane, avalansa),
      // routing them through the Tailwind loader instead of Turbopack's
      // native CSS Modules pipeline — the imported `styles` object would
      // then have no class mappings at all, silently rendering every
      // `styles['x']` as undefined. Only globals.css actually uses
      // `@import "tailwindcss"` / `@theme`, so only it needs this loader.
      "globals.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  async redirects() {
    return [
      // generator-trasee/index.html is an older, pre-design-system build of
      // the exact same trail generator feature (identical trasee.json,
      // identical JS logic/markup) that was already superseded by
      // trasee/index.html, which is what was ported to /trasee. Rather than
      // duplicating the feature, any traffic to the old path is redirected
      // to the canonical one to preserve existing links/SEO.
      {
        source: "/generator-trasee",
        destination: "/trasee",
        permanent: true,
      },
      // URL-ul public al secțiunii "Starea drumurilor" a devenit /drumuri
      // (era /drumuri-acces). Păstrăm un redirect permanent ca linkurile
      // vechi distribuite/indexate să nu se rupă.
      {
        source: "/drumuri-acces",
        destination: "/drumuri",
        permanent: true,
      },
      {
        source: "/drumuri-acces/:path*",
        destination: "/drumuri/:path*",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
