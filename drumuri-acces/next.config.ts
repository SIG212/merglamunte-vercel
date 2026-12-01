import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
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
    ];
  },
};

export default nextConfig;
