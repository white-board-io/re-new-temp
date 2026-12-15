import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { SolarModulePanel } from "@/components/sections/solar-module-detail";
import {
  getSolarModule,
  isModuleId,
  moduleRanges,
  solarModuleHref,
  type ModuleId,
} from "@/lib/solar-modules";

// Only the modules listed below exist; anything else is a 404.
export const dynamicParams = false;

export function generateStaticParams() {
  return moduleRanges.map((moduleRange) => ({ module: moduleRange.id }));
}

async function resolveModuleId(params: PageProps<"/products/solar-module/[module]">["params"]): Promise<ModuleId> {
  const { module } = await params;
  if (!isModuleId(module)) notFound();
  return module;
}

export async function generateMetadata({
  params,
}: PageProps<"/products/solar-module/[module]">): Promise<Metadata> {
  const solarModule = getSolarModule(await resolveModuleId(params));
  const title = `${solarModule.title} Solar Module — ReNew Solar Panels`;
  const description = `ReNew ${solarModule.title} solar module: ${solarModule.range}, efficiency ${solarModule.efficiency.toLowerCase()}, ${solarModule.cellType}, ${solarModule.powerWarranty} power warranty. Made in India for utility, commercial, industrial and residential installations.`;

  return {
    title,
    description,
    alternates: { canonical: solarModuleHref(solarModule.id) },
    openGraph: {
      title,
      description,
      url: solarModuleHref(solarModule.id),
      images: [{ url: solarModule.imageSrc, alt: solarModule.imageAlt }],
    },
  };
}

export default async function SolarModulePage({
  params,
}: PageProps<"/products/solar-module/[module]">) {
  return <SolarModulePanel moduleId={await resolveModuleId(params)} />;
}
