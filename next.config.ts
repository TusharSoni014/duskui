import type { NextConfig } from "next";

import { legacyCategorySlugs } from "./lib/components-data";

const legacy = legacyCategorySlugs.join("|");

const nextConfig: NextConfig = {
  // Components used to live under /components/<category>/<slug>. Keep old links
  // (and anything search engines indexed) working with permanent redirects.
  async redirects() {
    // Keep links from the earlier local preview usable as well.
    const aliases: Record<string, string> = {
      "animated-dock": "dock",
      "animated-reveal": "blur-fade",
      "matrix-bg": "matrix-rain",
      "orbit-loader": "spinner#loaders",
      "copy-button": "button#copy-button",
      "file-drop": "file-upload",
      "code-input": "input#otp-input",
    };
    return [
      ...Object.entries(aliases).map(([from, to]) => ({
        source: "/components/" + from,
        destination: "/components/" + to,
        permanent: false,
      })),
      { source: "/docs/installation", destination: "/#install", permanent: false },
      {
        source: `/components/:category(${legacy})/:slug`,
        destination: "/components/:slug",
        permanent: true,
      },
      {
        source: `/components/:category(${legacy})`,
        destination: "/components",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
