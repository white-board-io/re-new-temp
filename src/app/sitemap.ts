import type { MetadataRoute } from "next";

import { plantHref, plants } from "@/lib/manufacturing-plants";
import { SITE_URL } from "@/lib/site";
import { moduleRanges, solarModuleHref } from "@/lib/solar-modules";

// Every indexable page. Add new routes here; /products/solar-module and
// /manufacturing are left out because they redirect to a module and a plant.
export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    "/",
    ...moduleRanges.map((moduleRange) => solarModuleHref(moduleRange.id)),
    "/products/solar-cell",
    ...plants.map((plant) => plantHref(plant.id)),
    "/projects",
    "/channel-partners",
    "/muft-bijli-yojana",
    "/downloads",
  ];

  return paths.map((path) => ({
    url: new URL(path, SITE_URL).toString(),
    changeFrequency: "monthly",
    priority: path === "/" ? 1 : 0.8,
  }));
}
