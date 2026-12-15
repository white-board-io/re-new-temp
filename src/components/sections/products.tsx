"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { Reveal } from "@/components/reveal";

const DEFAULT_PRODUCT = 0;

interface ProductFeature {
  lead: string;
  href: string;
  rest: string;
  details?: string[];
}

interface Product {
  title: string;
  image: string;
  expandedImage: string;
  position: string;
  contentPosition?: string;
  alt: string;
  href: string;
  features: ProductFeature[];
}

const products: Product[] = [
  {
    title: "Solar Modules",
    image: "/images/Solarmodule-s.webp",
    expandedImage: "/images/solarmodule-e.webp",
    position: "object-center",
    alt: "Two ReNew solar modules standing in a grassy valley at sunrise",
    href: "/products/solar-module/g12r-topcon-bifacial",
    features: [
      {
        lead: "G12R TOPCon",
        href: "/products/solar-module/g12r-topcon-bifacial#module-range",
        rest: "Range up to 640 Wp | Efficiency up to 23.69%",
      },
      {
        lead: "M10R TOPCon",
        href: "/products/solar-module/m10r-topcon#module-range",
        rest: "Range up to 610Wp | Efficiency up to 23.61%",
      },
      {
        lead: "M10R PERC",
        href: "/products/solar-module/m10r-perc#module-range",
        rest: "Range up to 615Wp | Efficiency up to 22%",
      },
    ],
  },
  {
    title: "Solar Cells",
    image: "/images/solarcell-s.webp",
    expandedImage: "/images/Solarcell-e.webp",
    position: "object-center",
    contentPosition: "top-32 md:top-[130px]",
    alt: "A ReNew solar cell standing in a misty field at sunrise",
    href: "/products/solar-cell",
    features: [
      {
        lead: "M10R PERC Cell P-Type",
        href: "/products/solar-cell#cell-range",
        rest: "",
        details: [
          "High conversion efficiency bifacial PERC cell",
          "High efficiency bifacial PERC",
        ],
      },
    ],
  },
];

// Expanded content exits fast and together, then re-enters with a gentle rise
// once the card is most of the way open.
const contentIn = (isActive: boolean, delay: string) =>
  `md:transition-[opacity,transform,background-color] md:ease-out ${
    isActive
      ? `md:translate-y-0 md:opacity-100 md:duration-500 ${delay}`
      : "md:translate-y-2 md:opacity-0 md:duration-200"
  }`;

export function Products() {
  const [active, setActive] = useState(DEFAULT_PRODUCT);

  const columns = products
    .map((_, i) => (i === active ? "2fr" : "1fr"))
    .join(" ");

  return (
    <section id="products" className="relative overflow-hidden md:pt-section">
      {/* End the section artwork at the midpoint of the product cards:
          half the card height + the grid's bottom section spacing. */}
      <div className="pointer-events-none absolute inset-x-0 bottom-[402px] top-0 -z-10 hidden overflow-hidden md:block lg:bottom-[471px]">
        <Image
          src="/images/products-bg1.png"
          alt=""
          width={1920}
          height={887}
          className="h-auto w-full object-cover"
          sizes="100vw"
        />
        <div className="absolute inset-x-0 top-0 h-1/2 bg-gradient-to-b from-white via-white/70 to-transparent" />
      </div>

      <div className="mx-auto max-w-content px-4 sm:px-6">
        <Reveal className="text-left md:text-center">
          <p className="text-2xl font-bold uppercase leading-8 text-primary-700">Products</p>
          <h2 className="mt-8 max-w-3xl text-[28px] font-bold leading-[1.14] text-primary-950 sm:text-[34px] md:mx-auto md:text-[54px] md:leading-[62px]">
            The <span className="text-primary-700">right panel</span> for your home,
            your business, your project.
          </h2>
        </Reveal>

        <Reveal
          stagger
          delay={150}
          className="mt-12 grid gap-6 pb-24 md:mt-56 md:grid-cols-[var(--product-cols)] md:gap-12 md:pb-[calc(var(--spacing-section)*2)] md:transition-[grid-template-columns] md:duration-700 md:ease-[cubic-bezier(0.4,0,0.2,1)]"
          style={{ "--product-cols": columns } as React.CSSProperties}
          onMouseLeave={() => setActive(DEFAULT_PRODUCT)}
        >
          {products.map((product, i) => {
            const isActive = i === active;
            const isCollapsedSolarModule = !isActive && product.title === "Solar Modules";
            const contentPosition = product.contentPosition ?? "top-[104px] md:top-[106px]";
            return (
              <article
                key={product.title}
                onMouseEnter={() => setActive(i)}
                onFocus={() => setActive(i)}
                className="relative h-[420px] overflow-hidden rounded-md lg:h-[558px]"
              >
                <Image
                  src={product.image}
                  alt={product.alt}
                  fill
                  className={`object-cover md:hidden ${product.position}`}
                  sizes="100vw"
                />
                <Image
                  src={isActive ? product.expandedImage : product.image}
                  alt={product.alt}
                  fill
                  className={`hidden object-cover md:block ${product.position}`}
                  sizes="(min-width: 768px) 62vw, 50vw"
                />
                <div className="absolute inset-0 bg-primary-950/55 md:hidden" />
                <div
                  className={`pointer-events-none absolute inset-0 hidden bg-gradient-to-b from-primary-950/55 via-primary-950/15 to-primary-950/70 transition-opacity duration-300 md:block ${
                    isActive ? "opacity-0" : "opacity-100"
                  }`}
                />
                <h3
                  className={`absolute left-8 top-8 z-10 whitespace-nowrap text-left text-2xl font-bold uppercase leading-8 text-white md:top-10 md:whitespace-normal ${
                    isActive
                      ? "md:left-10 md:text-primary-950"
                      : "md:left-1/2 md:-translate-x-1/2 md:text-center md:text-white md:[text-shadow:0_2px_8px_rgba(0,0,0,0.45)]"
                  }`}
                >
                  {product.title}
                </h3>
                <div
                  className={`absolute inset-x-10 top-[104px] z-10 max-w-[22rem] text-left text-white transition-opacity duration-300 md:left-1/2 md:right-auto md:w-[calc(100%-5rem)] md:-translate-x-1/2 md:text-center ${
                    !isActive ? "md:top-36 lg:top-40" : ""
                  } ${
                    isActive ? "hidden" : "hidden opacity-100 md:block"
                  }`}
                >
                  {product.features.map((feature) => (
                    <Link
                      key={feature.lead}
                      href={feature.href}
                      className={`block border-b border-white/35 text-lg font-extrabold leading-6 underline-offset-4 [text-shadow:0_2px_8px_rgba(0,0,0,0.45)] first:pt-0 last:border-b-0 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white lg:text-xl lg:leading-7 ${
                        isCollapsedSolarModule ? "py-4 lg:py-5" : "py-3"
                      }`}
                    >
                      {feature.lead}
                    </Link>
                  ))}
                </div>
                <div
                  className={`absolute inset-x-8 bottom-8 ${contentPosition} z-10 flex flex-col items-start text-left ${
                    isActive
                      ? "md:bottom-12 md:left-[47%] md:right-12 md:items-stretch"
                      : "md:!top-auto md:inset-x-10 md:bottom-10 md:items-center md:text-center"
                  }`}
                >
                  <div
                    className={`${contentIn(isActive, "md:delay-[350ms]")} ${
                      isActive ? "" : "md:hidden"
                    }`}
                  >
                    {product.features.map((feature) => (
                      <Link
                        key={feature.lead}
                        href={feature.href}
                        className="group mt-3 block rounded-sm border-b border-white/30 pb-3 text-sm leading-5 text-white transition hover:text-white/90 first:mt-0 last:border-b-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white md:mt-6 md:pb-6 md:text-base md:leading-6 lg:text-xl lg:leading-7"
                      >
                        <strong className="whitespace-nowrap text-lg font-extrabold leading-6 underline-offset-4 group-hover:underline md:whitespace-normal md:text-xl md:leading-7 lg:text-2xl lg:leading-8">
                          {feature.lead}
                        </strong>
                        {feature.rest ? (
                          <>
                            <br />
                            {feature.rest}
                          </>
                        ) : null}
                        {feature.details ? (
                          <span className="mt-3 block border-t border-white/40 pt-3 font-normal">
                            {feature.details.map((detail) => (
                              <span key={detail} className="block">
                                {detail}
                              </span>
                            ))}
                          </span>
                        ) : null}
                      </Link>
                    ))}
                  </div>
                  <Link
                    href={product.href}
                    className={`mb-8 mt-auto inline-flex min-h-10 min-w-[168px] items-center justify-center self-start rounded-full bg-accent px-8 py-0 text-base font-medium text-white hover:bg-primary-400 md:mb-0 md:px-8 md:py-2.5 md:text-xl md:transition-[opacity,transform,background-color] md:ease-out ${
                      isActive
                        ? "md:translate-y-0 md:opacity-100 md:duration-500 md:delay-[450ms]"
                        : "md:self-center md:translate-y-0 md:opacity-100 md:duration-300"
                    }`}
                  >
                    Know More
                  </Link>
                </div>
              </article>
            );
          })}
        </Reveal>
      </div>
    </section>
  );
}
