"use client";

import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { Reveal } from "@/components/reveal";
import { getPlant, type Plant, type PlantId } from "@/lib/manufacturing-plants";

function StatIcon({ icon }: { icon: Plant["stats"][number]["icon"] }) {
  const src =
    icon === "area"
      ? "/images/figma-stat-area.png"
      : icon === "date"
        ? "/images/figma-stat-commissioned.png"
        : "/images/figma-stat-capacity.png";

  return (
    <Image
      src={src}
      alt=""
      width={132}
      height={132}
      className="size-14 object-contain sm:size-[132px]"
    />
  );
}

/** Hero shared by every plant page; lives in the manufacturing layout. */
export function ManufacturingHero() {
  return (
    <section className="relative isolate flex min-h-[620px] items-center justify-center overflow-hidden text-white lg:min-h-[700px]">
      <video
        src="/videos/Manufacturing.webm"
        autoPlay
        muted
        loop
        playsInline
        className="absolute inset-0 -z-20 h-full w-full object-cover object-center"
      />
      <div className="absolute inset-0 -z-10 bg-primary-950/70" />
      <Reveal className="mx-auto max-w-content px-4 py-20 text-center sm:px-6">
        <p className="text-[28px] font-light leading-[1.14] tracking-wide sm:text-[34px] lg:text-[46px]">
          One of India&apos;s Largest
          <strong className="mt-2 block font-bold text-primary-400">
            Integrated Solar Manufacturing Networks
          </strong>
        </p>
        <p className="mx-auto mt-9 max-w-2xl text-xl leading-8 sm:text-2xl sm:leading-9">
          Three plants. One standard.
          <br />
          Built to power India&apos;s net zero future.
        </p>
      </Reveal>
    </section>
  );
}

/** Body of /manufacturing/[plant]. Remounts per plant, so the stats carousel starts at page 0. */
export function PlantPanel({ plantId }: { plantId: PlantId }) {
  const statsTrackRef = useRef<HTMLDivElement>(null);
  const [statsPage, setStatsPage] = useState(0);
  const [statsPageCount, setStatsPageCount] = useState(1);
  const activePlant = getPlant(plantId);
  const isDholera = activePlant.id === "dholera";
  const isVizag = activePlant.id === "vizag";
  const statsGridClass =
    activePlant.stats.length === 3
      ? "sm:grid-cols-3 xl:mx-auto xl:max-w-[1120px] xl:gap-[72px]"
      : "sm:grid-cols-2 xl:grid-cols-4 xl:gap-[72px]";
  const showSustainabilityMedia = activePlant.id !== "vizag";

  useEffect(() => {
    const track = statsTrackRef.current;
    if (!track) return;

    const update = () => {
      const pages = Math.max(1, Math.ceil(track.scrollWidth / track.clientWidth));
      setStatsPageCount(pages);
      setStatsPage(Math.min(pages - 1, Math.round(track.scrollLeft / track.clientWidth)));
    };

    update();
    track.addEventListener("scroll", update, { passive: true });
    const observer = new ResizeObserver(update);
    observer.observe(track);

    return () => {
      track.removeEventListener("scroll", update);
      observer.disconnect();
    };
  }, []);

  const scrollToStatsPage = (target: number) => {
    const track = statsTrackRef.current;
    if (!track) return;
    track.scrollTo({ left: target * track.clientWidth, behavior: "smooth" });
  };

  return (
    <div id="plant-panel" className="bg-white">
      <section className="mx-auto max-w-[1580px] px-4 py-20 sm:px-6 lg:py-24">
        <Reveal
          stagger
          className={`grid w-full items-start gap-14 pb-20 lg:items-stretch lg:gap-12 lg:pb-[150px] ${
            isVizag ? "justify-items-center" : "lg:grid-cols-2"
          }`}
        >
          <div
            className={`w-full max-w-none ${
              isVizag
                ? "text-center"
                : isDholera
                  ? "lg:flex lg:h-full lg:flex-col lg:justify-start"
                  : "lg:flex lg:h-full lg:flex-col lg:justify-between"
            }`}
          >
            <p
              className={`text-base font-bold uppercase tracking-[0.18em] text-primary-700 sm:text-xl md:text-2xl lg:hidden ${
                isVizag ? "mx-auto max-w-[760px]" : "max-w-[620px]"
              }`}
            >
              {activePlant.name}
            </p>
            <p
              className={`mt-5 text-2xl font-extrabold uppercase leading-[1.14] tracking-[0.03em] text-primary-700 sm:text-[34px] md:text-[48px] md:leading-[54px] lg:mt-0 ${
                isVizag ? "mx-auto max-w-[760px]" : "max-w-[620px]"
              }`}
            >
              {activePlant.eyebrow}
            </p>
            <h1
              className={`mt-7 whitespace-pre-line text-2xl font-normal leading-[1.16] tracking-[0.03em] text-primary-950 sm:text-[34px] md:text-[46px] md:leading-[54px] ${
                isVizag
                  ? "mx-auto max-w-[980px]"
                  : isDholera
                    ? "max-w-[660px] text-balance lg:mt-14"
                    : "max-w-[650px] lg:mt-0"
              }`}
            >
              {activePlant.headline}
            </h1>
          </div>
          {!isVizag ? (
            <div className="relative mx-auto flex aspect-[741/430] w-full max-w-none items-start justify-center overflow-hidden lg:mx-0">
              <Image
                src={activePlant.map}
                alt={activePlant.mapAlt}
                width={741}
                height={378}
                className="h-full w-full object-cover"
              />
              {/* <p
                className={`pointer-events-none absolute inset-0 flex items-center justify-center whitespace-pre-line px-10 text-center font-bold leading-tight text-white ${activePlant.mapLabelClassName}`}
              >
                {activePlant.shortName}
              </p> */}
            </div>
          ) : null}
        </Reveal>

        {/* Wrapper, not the track itself: the track owns statsTrackRef, and
            its cards carry a 3D flip that a per-card reveal would sit on
            top of. The row arrives as one block instead. */}
        <Reveal>
          <div
            ref={statsTrackRef}
            className={`flex snap-x snap-mandatory gap-5 overflow-x-auto pb-4 [scrollbar-width:none] sm:grid sm:gap-7 sm:overflow-visible sm:pb-0 [&::-webkit-scrollbar]:hidden ${statsGridClass}`}
          >
            {activePlant.stats.map((stat) => (
              <article
                key={stat.label}
                tabIndex={0}
                aria-label={`${stat.label}: ${stat.value}. ${stat.details}`}
                className="group h-[344px] w-[88%] shrink-0 snap-start rounded-md focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary-700 sm:w-auto sm:perspective-[1200px]"
              >
                <div className="flex h-full flex-col items-center justify-center rounded-md bg-primary-700 px-6 py-7 text-center text-white sm:hidden">
                  <StatIcon icon={stat.icon} />
                  <h3 className="mt-5 text-lg font-bold uppercase tracking-wide">
                    {stat.label}
                  </h3>
                  <p className="mt-3 text-4xl font-bold leading-none">
                    {stat.value}
                  </p>
                  <p className="mt-5 max-w-[250px] text-base font-bold leading-snug">
                    {stat.details}
                  </p>
                </div>

                <div className="hidden h-full transition-transform duration-700 transform-3d group-hover:rotate-y-180 group-focus-within:rotate-y-180 motion-reduce:transition-none sm:grid">
                  <div className="flex h-full flex-col items-center justify-center rounded-md bg-primary-700 px-7 py-10 text-center text-white [grid-area:1/1] backface-hidden">
                    <StatIcon icon={stat.icon} />
                    <h3 className="mt-10 text-2xl font-bold uppercase tracking-wide">
                      {stat.label}
                    </h3>
                  </div>

                  <div className="flex h-full rotate-y-180 flex-col items-center justify-center rounded-md bg-primary-950 px-7 py-10 text-center text-white [grid-area:1/1] backface-hidden">
                    <p className="text-2xl font-bold leading-snug">{stat.details}</p>
                    <h3 className="mt-5 text-xl font-bold uppercase tracking-wide">
                      {stat.label}
                    </h3>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </Reveal>

        <div className="mt-6 flex items-center justify-between sm:hidden">
          <div className="flex gap-3" role="tablist" aria-label="Manufacturing stats">
            {Array.from({ length: statsPageCount }, (_, i) => (
              <button
                key={i}
                type="button"
                role="tab"
                aria-selected={statsPage === i}
                aria-label={`Stat ${i + 1}`}
                onClick={() => scrollToStatsPage(i)}
                className={`size-2.5 rounded-full transition ${
                  statsPage === i ? "bg-neutral-500" : "bg-neutral-300"
                }`}
              />
            ))}
          </div>
          <div className="flex gap-4">
            <button
              type="button"
              aria-label="Previous manufacturing stat"
              disabled={statsPage === 0}
              onClick={() => scrollToStatsPage(statsPage - 1)}
              className="flex size-12 items-center justify-center rounded-md bg-neutral-200 text-neutral-600 transition enabled:hover:bg-neutral-300 disabled:opacity-40"
            >
              <ChevronLeft aria-hidden className="size-5" />
            </button>
            <button
              type="button"
              aria-label="Next manufacturing stat"
              disabled={statsPage >= statsPageCount - 1}
              onClick={() => scrollToStatsPage(statsPage + 1)}
              className="flex size-12 items-center justify-center rounded-md bg-neutral-200 text-neutral-600 transition enabled:hover:bg-neutral-300 disabled:opacity-40"
            >
              <ChevronRight aria-hidden className="size-5" />
            </button>
          </div>
        </div>

        <Reveal
          stagger
          className="mt-14 space-y-7 text-[16px] font-light leading-7 text-neutral-500 sm:mt-[120px] sm:space-y-10 sm:text-[26px] sm:leading-[1.55]"
        >
          {activePlant.paragraphs.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </Reveal>
      </section>

      <section className="relative overflow-hidden bg-surface-tint pb-8 pt-24 lg:py-32">
        <Image
          src="/images/sunburst.svg"
          alt=""
          width={560}
          height={300}
          className="pointer-events-none absolute -right-8 -top-10 w-56 opacity-60 sm:w-96 lg:-right-10 lg:-top-16 lg:w-[560px] lg:opacity-70"
        />
        <Reveal className="relative mx-auto max-w-6xl px-4 text-center sm:px-6">
          <p className="text-xl font-bold uppercase text-primary-700">Sustainability Credentials</p>
          <h2 className="mt-10 text-2xl font-bold leading-[1.14] text-primary-950 sm:mt-12 sm:text-[34px] md:text-[50px]">
            {activePlant.sustainabilityTitle}
          </h2>
          <p className="mx-auto mt-8 max-w-6xl text-[17px] font-light leading-6 text-neutral-500 sm:mt-12 sm:text-2xl sm:leading-10">
            {activePlant.sustainabilityBody}
          </p>
        </Reveal>

        {showSustainabilityMedia ? (
          <Reveal as="figure" className="relative mx-[calc(50%-50vw)] mt-16 w-screen lg:mx-auto lg:mt-20 lg:max-w-[1580px] lg:px-4 xl:px-0">
            <div className="relative aspect-[21/9] min-h-[260px] w-full overflow-hidden bg-primary-950 lg:aspect-[16/7] lg:min-h-0 lg:rounded-md">
              {activePlant.video ? (
                <video
                  key={activePlant.id}
                  src={activePlant.video.src}
                  autoPlay
                  controls
                  loop
                  muted
                  preload="metadata"
                  playsInline
                  className="absolute inset-0 h-full w-full object-cover"
                />
              ) : (
                <Image
                  src={activePlant.sustainabilityImage.src}
                  alt={activePlant.sustainabilityImage.alt}
                  fill
                  sizes="(min-width: 1532px) 1532px, 100vw"
                  className="object-cover"
                />
              )}
            </div>
            {activePlant.video ? (
              <figcaption className="sr-only">{activePlant.video.title}</figcaption>
            ) : null}
          </Reveal>
        ) : null}
      </section>

      <div className="overflow-hidden bg-accent py-5 text-white">
        <div className="flex w-max animate-marquee items-center gap-10 whitespace-nowrap text-lg font-bold motion-reduce:animate-none sm:text-xl">
          {[0, 1].map((run) => (
            <div key={run} aria-hidden={run === 1} className="flex shrink-0 items-center gap-10 pr-10">
              {[
                "LEED Gold Certified",
                "PLI Scheme Commissioned",
                "NABL Accredited PV Module Test Lab under ISO/IEC 17025:2017",
                "BIS Certified",
                "ALMM Approved",
              ].map((item) => (
                <span key={item} className="flex items-center gap-10 before:size-2 before:rounded-full before:bg-white">
                  {item}
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
