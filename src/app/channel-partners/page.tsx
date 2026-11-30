import type { Metadata } from "next";

import { ChannelPartnersDetail } from "@/components/sections/channel-partners-detail";
import { Contact } from "@/components/sections/contact";
import { Footer } from "@/components/sections/footer";
import { Header } from "@/components/sections/header";
import { PriceListTab } from "@/components/sections/price-list-tab";

export const metadata: Metadata = {
  title: "Become a ReNew Solar Distributor or System Integrator | ReNew Solar",
  description:
    "Join ReNew Solar Panels' growing channel partner network. Become an exclusive distributor or system integrator backed by ReNew's scale, technology, training and marketing support.",
  keywords: [
    "solar distributor india",
    "solar panel dealership",
    "solar system integrator",
    "renew solar channel partner",
    "solar panel distributor",
  ],
};

export default function ChannelPartnersPage() {
  return (
    <>
      <Header sectionPrefix="/" savingsHref="/#savings-calculator" />
      <PriceListTab />
      <main className="pt-[88px] lg:pt-[138px]">
        <ChannelPartnersDetail />
        <Contact />
      </main>
      <Footer sectionPrefix="/" />
    </>
  );
}
