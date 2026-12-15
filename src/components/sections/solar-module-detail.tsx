import Image from "next/image";
import type { ComponentType } from "react";
import { Factory, House, Warehouse, type LucideProps } from "lucide-react";
import { ContactModalTrigger } from "@/components/contact-modal";
import { PowerOutputChart } from "@/components/power-output-chart";
import { Reveal } from "@/components/reveal";
import { featuresByModule, getSolarModule, type ModuleId } from "@/lib/solar-modules";

const applications = [
  {
    line1: "Utility-scale solar",
    line2: "power plants",
    icon: Warehouse,
  },
  {
    line1: "High capacity commercial and",
    line2: "industrial installations",
    icon: Factory,
  },
  {
    line1: "High power requirement",
    line2: "residential units",
    icon: House,
  },
];

function FeatureIcon({ icon: Icon }: { icon: ComponentType<LucideProps> }) {
  return (
    <span
      aria-hidden
      className="mx-auto flex size-14 shrink-0 items-center justify-center text-primary-700 lg:mx-0 lg:mt-1 lg:size-11"
    >
      <Icon className="size-12 lg:size-10" strokeWidth={1.7} />
    </span>
  );
}

/** Hero shared by every module page; lives in the solar-module layout. */
export function SolarModuleHero() {
  return (
    <section className="relative flex min-h-[360px] items-start justify-center overflow-hidden px-4 pb-12 pt-14 text-center sm:min-h-[560px] sm:px-6 sm:pb-20 sm:pt-20 lg:min-h-[704px] lg:pt-[114px]">
      <Image
        src="/images/solarmodule.webp"
        alt="A large solar farm across green hills at sunrise"
        fill
        priority
        sizes="100vw"
        className="object-cover object-top"
      />
      <div className="absolute inset-0 bg-white/15" />
      <Reveal className="relative max-w-5xl text-primary-950">
        <p className="text-2xl font-bold leading-[1.14] sm:text-[34px] lg:text-[60px] lg:leading-[64px] lg:tracking-hero">
          Engineered for performance.
          <br />
          Built for the long run.
        </p>
        <p className="mx-auto mt-5 max-w-2xl text-base font-normal leading-6 sm:mt-8 sm:text-xl sm:leading-8 lg:mt-7 lg:text-2xl">
          Three module offerings built for homes, businesses, and{" "}
          <br className="hidden lg:inline" />
          large-scale utility projects across India.
        </p>
      </Reveal>
    </section>
  );
}

/** Body of /products/solar-module/[module]: specs, features, chart and video. */
export function SolarModulePanel({ moduleId }: { moduleId: ModuleId }) {
  const activeModuleId = moduleId;
  const activeModule = getSolarModule(moduleId);
  const activeModuleFeatures = featuresByModule[moduleId];

  return (
    <>
        <Reveal
          stagger
          id="module-panel"
          className="mx-auto grid max-w-content gap-8 px-4 py-12 sm:gap-14 sm:px-6 sm:py-20 lg:grid-cols-[1.08fr_1fr] lg:gap-24 lg:py-28 xl:px-0"
        >
        <div>
          <div className="relative mx-auto h-[360px] max-w-[860px] sm:mt-6 sm:h-[720px] lg:mt-8 lg:h-[820px]">
            <Image
              src={activeModule.imageSrc}
              alt={activeModule.imageAlt}
              fill
              sizes="(min-width: 1024px) 46vw, 90vw"
              className="object-contain"
            />
          </div>
        </div>

        <div className="text-center text-primary-950 lg:pt-10 lg:text-left">
          <h1 className="text-[28px] font-bold leading-[1.14] sm:text-4xl">{activeModule.title}</h1>
          <p className="mt-3 text-xl font-bold text-primary-700 sm:mt-4 sm:text-2xl">{activeModule.tagline}</p>

          <dl className="mt-6 grid grid-cols-2 border-t border-neutral-200 text-left text-sm leading-5 sm:mt-16 sm:grid-cols-6 sm:text-xl sm:leading-normal">
            <div className="col-span-1 border-b border-neutral-200 py-4 pr-2 sm:col-span-3 sm:py-8 sm:pr-4">
              <dt>Range</dt>
              <dd className="mt-1 text-neutral-500 sm:mt-2">{activeModule.range}</dd>
            </div>
            <div className="col-span-1 border-b border-neutral-200 py-4 pl-2 text-right sm:col-span-3 sm:py-8 sm:pl-4 sm:text-left">
              <dt>Efficiency</dt>
              <dd className="mt-1 text-neutral-500 sm:mt-2">{activeModule.efficiency}</dd>
            </div>
            <div className="col-span-2 border-b border-neutral-200 py-4 sm:col-span-6 sm:py-8">
              <dt>Cell Type</dt>
              <dd className="mt-1 text-neutral-500 sm:mt-2">{activeModule.cellType}</dd>
            </div>
            <div className="col-span-1 border-b border-neutral-200 py-4 pr-2 sm:col-span-2 sm:py-8 sm:pr-4">
              <dt>Bifaciality Factor</dt>
              <dd className="mt-1 text-neutral-500 sm:mt-2">{activeModule.bifacialityFactor}</dd>
            </div>
            <div className="col-span-1 border-b border-neutral-200 py-4 pl-2 text-right sm:col-span-2 sm:px-2 sm:py-8 sm:text-left">
              <dt>Power Warranty</dt>
              <dd className="mt-1 text-neutral-500 sm:mt-2">{activeModule.powerWarranty}</dd>
            </div>
            <div className="col-span-1 border-b border-neutral-200 py-4 pr-2 sm:col-span-2 sm:py-8 sm:pl-4 sm:pr-0">
              <dt>Product Warranty</dt>
              <dd className="mt-1 text-neutral-500 sm:mt-2">{activeModule.productWarranty}</dd>
            </div>
            <div className="col-span-1 border-b border-neutral-200 py-4 pl-2 text-right sm:col-span-3 sm:py-8 sm:pl-0 sm:pr-4 sm:text-left">
              <dt>First Year Degradation</dt>
              <dd className="mt-1 text-neutral-500 sm:mt-2">{activeModule.firstYearDegradation}</dd>
            </div>
            <div className="col-span-1 border-b border-neutral-200 py-4 pr-2 sm:col-span-3 sm:py-8 sm:pl-4 sm:pr-0">
              <dt>Annual Power Attenuation</dt>
              <dd className="mt-1 text-neutral-500 sm:mt-2">
                {activeModule.annualPowerAttenuation}
              </dd>
            </div>
            <div className="col-span-1 border-b border-neutral-200 py-4 pl-2 text-right sm:col-span-3 sm:py-8 sm:pl-0 sm:pr-4 sm:text-left">
              <dt>Dimensions</dt>
              <dd className="mt-1 text-neutral-500 sm:mt-2">{activeModule.dimensions}</dd>
            </div>
            <div className="col-span-1 border-b border-neutral-200 py-4 pr-2 sm:col-span-3 sm:py-8 sm:pl-4 sm:pr-0">
              <dt>Weight</dt>
              <dd className="mt-1 text-neutral-500 sm:mt-2">{activeModule.weight}</dd>
            </div>
            {activeModule.almmApproved ? (
              <div className="col-span-1 border-b border-neutral-200 py-4 pl-2 text-right sm:col-span-6 sm:py-8 sm:pl-0 sm:text-left">
                <dt>ALMM Approved</dt>
                <dd className="mt-1 text-neutral-500 sm:mt-2">{activeModule.almmApproved}</dd>
              </div>
            ) : null}
          </dl>

          <div className="mt-8 flex flex-wrap justify-center gap-4 sm:mt-16 sm:gap-6 lg:justify-start">
            <ContactModalTrigger
              className="inline-flex min-h-10 w-[220px] items-center justify-center rounded-full bg-primary-400 px-6 py-0 text-base font-bold text-white transition hover:bg-primary-500 md:min-h-[60px] md:w-auto md:min-w-[168px] md:px-12 md:py-4 md:text-xl"
            >
              Enquire Now
            </ContactModalTrigger>
            <a
              href={activeModule.datasheetHref}
              download
              className="inline-flex min-h-10 w-[220px] items-center justify-center rounded-full bg-primary-950 px-6 py-0 text-base font-bold text-white transition hover:bg-primary-900 md:min-h-[60px] md:w-auto md:min-w-[168px] md:px-12 md:py-4 md:text-xl"
            >
              Download Datasheet
            </a>
          </div>
        </div>
      </Reveal>

      <div className="bg-[linear-gradient(180deg,#F0F6F3_0%,rgba(240,246,243,0)_30%,#FFFFFF_100%)]">
        <Reveal
          stagger
          className="mx-auto grid max-w-content gap-10 px-4 pb-20 pt-10 sm:gap-16 sm:px-6 sm:pb-44 sm:pt-16 lg:grid-cols-[0.98fr_1fr] lg:gap-24 lg:pb-64 lg:pt-24 xl:px-0"
        >
          <div className="pt-0">
            <p className="mb-8 text-center text-base font-semibold uppercase leading-6 tracking-normal text-primary-700 sm:mb-14 sm:text-[20px] sm:leading-[40px] lg:text-left">
              What goes into every ReNew solar panel
            </p>
            <div className="space-y-8 sm:space-y-12 lg:h-[580px] xl:h-[460px]">
              {activeModuleFeatures.map((feature) => {
                return (
                  <div
                    key={`${activeModuleId}-${feature.title}`}
                    className="grid w-full gap-3 text-center lg:grid-cols-[44px_minmax(0,540px)] lg:items-start lg:gap-7 lg:text-left"
                  >
                    <FeatureIcon icon={feature.icon} />
                    <span
                      className="group mx-auto w-full max-w-[540px] lg:mx-0 lg:cursor-default lg:focus-visible:outline lg:focus-visible:outline-2 lg:focus-visible:outline-offset-4 lg:focus-visible:outline-primary-700"
                      tabIndex={0}
                    >
                      <span className="block text-xl font-bold leading-tight text-[#143b58] sm:text-3xl">
                        {feature.title}
                      </span>
                      <span className="grid pt-3 text-xs leading-6 text-[#143b58] sm:pt-4 sm:text-lg sm:leading-7 lg:grid-rows-[0fr] lg:pt-0 lg:translate-y-2 lg:opacity-0 lg:transition-[grid-template-rows,opacity,padding-top,transform] lg:duration-[900ms] lg:ease-[cubic-bezier(0.25,0.1,0.25,1)] lg:group-focus-within:grid-rows-[1fr] lg:group-focus-within:pt-4 lg:group-focus-within:translate-y-0 lg:group-focus-within:opacity-100 lg:group-hover:grid-rows-[1fr] lg:group-hover:pt-4 lg:group-hover:translate-y-0 lg:group-hover:opacity-100 motion-reduce:transition-none motion-reduce:transform-none">
                        <span className="overflow-hidden">
                          {feature.description}
                        </span>
                      </span>
                    </span>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="pt-2 lg:pt-0">
            <div className="mx-auto max-w-[560px]">
              <p className="mb-8 text-left text-base font-semibold uppercase leading-6 tracking-normal text-primary-700 sm:mb-14 sm:text-[20px] sm:leading-[40px]">
                Performance you can count on
              </p>
              <PowerOutputChart
                annualAttenuation={activeModule.annualAttenuation}
                firstYearOutput={activeModule.firstYearOutput}
                replayKey={activeModuleId}
              />
            </div>
          </div>
        </Reveal>
      </div>

      <div className="relative overflow-hidden bg-[#F2F2F2] py-16 text-center sm:py-20 lg:py-24">
        <div className="pointer-events-none absolute left-4 top-0 w-40 -translate-y-1/2 opacity-20 sm:left-12 sm:w-56 lg:left-[7%] lg:w-[360px]">
          <Image
            src="/images/sunburst_full.svg"
            alt=""
            width={702}
            height={701}
            className="w-full animate-sunburst motion-reduce:animate-none"
          />
        </div>
        <div className="relative mx-auto max-w-content px-4 sm:px-6 xl:px-0">
          <Reveal>
            <p className="text-xl font-bold uppercase leading-8 text-primary-700 sm:text-2xl">
              Ideal Applications
            </p>
          </Reveal>
          <Reveal stagger className="mt-10 grid grid-cols-3 gap-3 sm:mt-14 sm:gap-14 md:gap-8">
            {applications.map((application) => (
              <div key={application.line1} className="flex flex-col items-center">
                <span className="flex size-16 items-center justify-center rounded-full bg-primary-700 sm:size-32">
                  <application.icon
                    aria-hidden
                    className="size-8 text-white sm:size-16"
                    strokeWidth={1.8}
                  />
                </span>
                <p className="mt-4 max-w-sm text-[11px] font-bold leading-4 text-[#143b58] sm:mt-10 sm:text-2xl sm:leading-8">
                  {application.line1}
                  <br />
                  {application.line2}
                </p>
              </div>
            ))}
          </Reveal>
        </div>
      </div>

      {activeModule.video ? (
        <Reveal
          as="figure"
          className="relative mx-[calc(50%-50vw)] mt-10 w-screen lg:mx-auto lg:mt-20 lg:max-w-[1580px] lg:px-4 xl:px-0"
        >
          <div className="w-full overflow-hidden bg-primary-950 lg:rounded-md">
            <video
              key={activeModule.id}
              src={activeModule.video.src}
              autoPlay
              controls
              loop
              muted
              preload="metadata"
              playsInline
              className="h-auto w-full"
            />
          </div>
          <figcaption className="sr-only">{activeModule.video.title}</figcaption>
        </Reveal>
      ) : null}
    </>
  );
}
