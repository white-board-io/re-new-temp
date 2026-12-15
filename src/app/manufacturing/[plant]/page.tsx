import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { PlantPanel } from "@/components/sections/manufacturing-detail";
import { getPlant, isPlantId, plantHref, plants, type PlantId } from "@/lib/manufacturing-plants";

// Only the plants listed below exist; anything else is a 404.
export const dynamicParams = false;

export function generateStaticParams() {
  return plants.map((plant) => ({ plant: plant.id }));
}

async function resolvePlantId(params: PageProps<"/manufacturing/[plant]">["params"]): Promise<PlantId> {
  const { plant } = await params;
  if (!isPlantId(plant)) notFound();
  return plant;
}

export async function generateMetadata({
  params,
}: PageProps<"/manufacturing/[plant]">): Promise<Metadata> {
  const plant = getPlant(await resolvePlantId(params));
  const title = `Solar Manufacturing Plant in ${plant.name} | ReNew Solar`;
  const description = `ReNew's ${plant.name} facility: ${plant.eyebrow.replace(/ /g, " ")}. ${plant.headline.replace(/\n/g, " ")}`;

  return {
    title,
    description,
    keywords: [
      `solar manufacturing ${plant.id}`,
      "solar manufacturing india",
      "solar panel factory india",
      "solar module manufacturing plant",
      "made in india solar panels",
    ],
    alternates: { canonical: plantHref(plant.id) },
    openGraph: { title, description, url: plantHref(plant.id) },
  };
}

export default async function PlantPage({ params }: PageProps<"/manufacturing/[plant]">) {
  return <PlantPanel plantId={await resolvePlantId(params)} />;
}
