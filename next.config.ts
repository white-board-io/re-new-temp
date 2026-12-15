import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // No `output: "export"` — the enquiry form posts to a Node route handler at
  // /api/enquiry, which a static export cannot serve. See
  // docs/adr/0002-full-static-export.md.
  allowedDevOrigins: ["192.168.18.157"],
  images: {
    unoptimized: true,
    qualities: [75, 90],
  },
  reactCompiler: true,
  // Solar modules and manufacturing plants each have their own page now
  // (they used to be hash tabs on one page). The bare paths go to the default
  // tab; the browser keeps any old #hash across the redirect, and the tab bar
  // sends it on to the right page (useLegacyHashRedirect).
  async redirects() {
    return [
      {
        source: "/products/solar-module",
        destination: "/products/solar-module/g12r-topcon-bifacial",
        permanent: true,
      },
      {
        source: "/manufacturing",
        destination: "/manufacturing/jaipur",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
