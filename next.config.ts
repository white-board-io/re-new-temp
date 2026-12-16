import type { NextConfig } from "next";

// [old path, new path] for public files renamed to drop spaces (issue #21).
const renamedPublicFiles: [string, string][] = [
  [
    "/downloads/corporate-brochure/Brochure 2026 - 6pager - 10Nov_vertical layout.pdf",
    "/downloads/corporate-brochure/corporate-brochure-2026.pdf",
  ],
  [
    "/downloads/product-datasheets/G12R TOPCon DCR_132_Oct26.pdf",
    "/downloads/product-datasheets/g12r-topcon-dcr-132-cell.pdf",
  ],
  [
    "/downloads/product-datasheets/M10 R 156 Bifacial_datasheet_Oct26.pdf",
    "/downloads/product-datasheets/m10r-perc-bifacial-156-cell.pdf",
  ],
  // Was a byte-identical copy of m10r-perc.pdf, so the copy was removed.
  [
    "/downloads/product-datasheets/M10 R 144 Bifacial_datasheet_July26.pdf",
    "/downloads/product-datasheets/m10r-perc.pdf",
  ],
  [
    "/images/products/solar-module/M10R PERC.webp",
    "/images/products/solar-module/m10r-perc.webp",
  ],
  ["/videos/ReNew Banner1.webm", "/videos/renew-banner-1.webm"],
  ["/videos/ReNew banner2.webm", "/videos/renew-banner-2.webm"],
  [
    "/videos/channel-partners/Annual Distributor Meet FY202526.mp4",
    "/videos/channel-partners/annual-distributor-meet-fy2025-26.mp4",
  ],
];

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
      // These files used to have spaces in their names. The old URLs may have
      // been shared or indexed, so send them to the renamed files. Redirect
      // sources match the encoded path, so the spaces must be sent as %20.
      ...renamedPublicFiles.map(([source, destination]) => ({
        source: encodeURI(source),
        destination,
        permanent: true,
      })),
    ];
  },
};

export default nextConfig;
