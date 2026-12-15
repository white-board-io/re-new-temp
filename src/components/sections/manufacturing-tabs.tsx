"use client";

import Link from "next/link";
import { useSelectedLayoutSegment } from "next/navigation";
import { isPlantId, plantHref, plants } from "@/lib/manufacturing-plants";
import { scrollToTabContentStart, useLegacyHashRedirect } from "@/lib/route-tabs";

/** Tab bar for /manufacturing/[plant]: each tab links to its own page. */
export function ManufacturingTabs() {
  const segment = useSelectedLayoutSegment();
  const activeId = segment && isPlantId(segment) ? segment : null;

  useLegacyHashRedirect({
    activeId,
    isId: isPlantId,
    hrefFor: plantHref,
    anchorId: "plants",
    panelId: "plant-panel",
    tabsId: "manufacturing-tabs",
  });

  return (
    <>
      {/* Jump target for links into a plant from other pages (/manufacturing/<id>#plants).
          The sticky bar itself can't be the target: once stuck it already counts as in view. */}
      <div id="plants" aria-hidden className="scroll-mt-[88px] lg:scroll-mt-[138px]" />
      <nav
        id="manufacturing-tabs"
        aria-label="Manufacturing plants"
        className="sticky top-[88px] z-30 border-b border-neutral-200 bg-neutral-50 shadow-sm lg:top-[138px]"
      >
        <div className="mx-auto grid max-w-[1580px] grid-cols-3 px-2 sm:px-6">
          {plants.map((plant) => {
            const active = plant.id === activeId;
            return (
              <Link
                key={plant.id}
                href={plantHref(plant.id)}
                scroll={false}
                aria-current={active ? "page" : undefined}
                onClick={() => {
                  if (!active) scrollToTabContentStart("plant-panel", "manufacturing-tabs");
                }}
                className={`relative flex min-h-20 items-center justify-center gap-3 px-1 text-xs font-bold transition-colors sm:min-h-28 sm:px-2 sm:text-lg lg:text-2xl ${
                  active ? "text-primary-700" : "text-neutral-400 hover:text-primary-700"
                }`}
              >
                <span className="whitespace-pre-line leading-tight sm:hidden">
                  {plant.shortName}
                </span>
                <span className="hidden sm:inline">{plant.name}</span>
                <span
                  className={`absolute inset-x-0 bottom-0 h-3 origin-left bg-primary-400 transition-transform ${
                    active ? "scale-x-100" : "scale-x-0"
                  }`}
                />
              </Link>
            );
          })}
        </div>
      </nav>
    </>
  );
}
