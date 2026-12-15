import { Contact } from "@/components/sections/contact";
import { Footer } from "@/components/sections/footer";
import { Header } from "@/components/sections/header";
import { ManufacturingHero } from "@/components/sections/manufacturing-detail";
import { ManufacturingTabs } from "@/components/sections/manufacturing-tabs";
import { WhyRenew } from "@/components/sections/why-renew";

// Shared by every /manufacturing/[plant] page, so the hero and tab bar stay
// mounted while switching plants. /manufacturing itself redirects to the
// default plant (see next.config.ts).
export default function ManufacturingLayout({ children }: LayoutProps<"/manufacturing">) {
  return (
    <>
      <Header sectionPrefix="/" savingsHref="/#savings-calculator" />
      <main className="pt-[88px] lg:pt-[138px]">
        <ManufacturingHero />
        <ManufacturingTabs />
        {children}
        <WhyRenew spaciousTop />
        <Contact />
      </main>
      <Footer sectionPrefix="/" />
    </>
  );
}
