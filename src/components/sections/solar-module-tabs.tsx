"use client";

import Link from "next/link";
import { useSelectedLayoutSegment } from "next/navigation";
import { isModuleId, moduleRanges, solarModuleHref } from "@/lib/solar-modules";
import { scrollToTabContentStart, useLegacyHashRedirect } from "@/lib/route-tabs";

/** Tab bar for /products/solar-module/[module]: each tab links to its own page. */
export function SolarModuleTabs() {
  const segment = useSelectedLayoutSegment();
  const activeModuleId = segment && isModuleId(segment) ? segment : null;

  useLegacyHashRedirect({
    activeId: activeModuleId,
    isId: isModuleId,
    hrefFor: solarModuleHref,
    anchorId: "module-range",
    panelId: "module-panel",
    tabsId: "module-tabs",
  });

  return (
    <nav
      id="module-tabs"
      aria-label="Solar module range"
      className="sticky top-[88px] z-30 bg-neutral-100 shadow-[0_2px_12px_rgba(0,0,0,0.08)] lg:top-[138px]"
    >
      <div className="mx-auto grid max-w-content grid-cols-3 px-4 sm:px-6 xl:px-0">
        {moduleRanges.map((moduleRange) => {
          const active = activeModuleId === moduleRange.id;

          return (
            <Link
              key={moduleRange.id}
              href={solarModuleHref(moduleRange.id)}
              scroll={false}
              aria-current={active ? "page" : undefined}
              onClick={() => {
                if (!active) scrollToTabContentStart("module-panel", "module-tabs");
              }}
              className={`relative flex min-h-20 scroll-mt-[88px] items-center justify-center px-2 text-center text-sm font-normal leading-tight transition-colors sm:min-h-[108px] sm:text-xl lg:scroll-mt-[136px] lg:text-2xl xl:scroll-mt-[138px] ${
                active ? "text-primary-700" : "text-neutral-400 hover:text-primary-700"
              }`}
            >
              <span>{moduleRange.label}</span>
              <span
                className={`absolute inset-x-0 bottom-0 h-3.5 origin-left bg-primary-400 transition-transform ${
                  active ? "scale-x-100" : "scale-x-0"
                }`}
              />
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
