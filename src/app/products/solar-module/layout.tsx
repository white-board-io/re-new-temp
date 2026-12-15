import { Contact } from "@/components/sections/contact";
import { Footer } from "@/components/sections/footer";
import { Header } from "@/components/sections/header";
import { PriceListTab } from "@/components/sections/price-list-tab";
import { SolarModuleHero } from "@/components/sections/solar-module-detail";
import { SolarModuleTabs } from "@/components/sections/solar-module-tabs";
import { WhyRenew } from "@/components/sections/why-renew";

// Shared by every /products/solar-module/[module] page, so the hero and tab
// bar stay mounted while switching modules. /products/solar-module itself
// redirects to the default module (see next.config.ts).
export default function SolarModuleLayout({ children }: LayoutProps<"/products/solar-module">) {
  return (
    <>
      <Header sectionPrefix="/" savingsHref="/#savings-calculator" />
      <PriceListTab />
      <main className="pt-[88px] lg:pt-[136px] xl:pt-[138px]">
        <SolarModuleHero />
        <section
          id="module-range"
          className="relative scroll-mt-[88px] bg-white lg:scroll-mt-[136px] xl:scroll-mt-[138px]"
        >
          <SolarModuleTabs />
          {children}
        </section>
        <WhyRenew spaciousTop />
        <Contact />
      </main>
      <Footer sectionPrefix="/" />
    </>
  );
}
