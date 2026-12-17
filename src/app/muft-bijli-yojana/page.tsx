import type { Metadata } from "next";

import { Contact } from "@/components/sections/contact";
import { Footer } from "@/components/sections/footer";
import { Header } from "@/components/sections/header";
import { MuftBijliYojana } from "@/components/sections/muft-bijli-yojana";
import { PriceListTab } from "@/components/sections/price-list-tab";

export const metadata: Metadata = {
  title: "PM Surya Ghar Solar Panels | Rooftop Solar Solutions by ReNew",
  description:
    "Choose ReNew Solar Panels for PM Surya Ghar Muft Bijli Yojana and maximize rooftop solar savings with reliable, high-efficiency panels.",
};

export default function MuftBijliYojanaPage() {
  return (
    <>
      <Header sectionPrefix="/" savingsHref="/#savings-calculator" />
      <PriceListTab />
      <main className="pt-[88px] lg:pt-[138px]">
        <MuftBijliYojana />
        <Contact />
      </main>
      <Footer sectionPrefix="/" />
    </>
  );
}
