// Each plant has its own page at /manufacturing/<id>, so the id is also the
// URL slug. Changing one breaks indexed URLs: add a redirect.

export type Plant = {
  id: "jaipur" | "dholera" | "vizag";
  name: string;
  shortName: string;
  map: string;
  mapAlt: string;
  mapLabelClassName: string;
  eyebrow: string;
  headline: string;
  video?: { src: string; title: string };
  gallery: Array<{ src: string; alt: string }>;
  sustainabilityImage: { src: string; alt: string };
  stats: Array<{
    label: string;
    value: string;
    details: string;
    icon: "capacity" | "area" | "output" | "date";
  }>;
  paragraphs: string[];
  sustainabilityTitle: string;
  sustainabilityBody: string;
};

export const plants: Plant[] = [
  {
    id: "jaipur",
    name: "Jaipur, Rajasthan",
    shortName: "Jaipur,\nRajasthan",
    map: "/images/manufacturing/dholera-tab.webp",
    mapAlt: "Jaipur manufacturing facility",
    mapLabelClassName: "text-2xl sm:text-[32px]",
    eyebrow: "4 GW module manufacturing capacity under a single roof",
    headline: "India's largest\nsingle-location module\nmanufacturing facility.",
    video: {
      src: "/videos/manufacturing/Jaipur-n.webm",
      title: "Jaipur manufacturing facility video",
    },
    gallery: [
      {
        src: "/images/partner-video-factory.webp",
        alt: "ReNew technicians inspecting a solar module on the Jaipur manufacturing line",
      },
      {
        src: "/images/figma-jaipur-manufacturing-line.png",
        alt: "ReNew engineer testing a solar module on the Jaipur manufacturing line",
      },
      {
        src: "/images/figma-jaipur-cleanroom.jpg",
        alt: "ReNew cleanroom team holding solar cells at the Jaipur facility",
      },
      {
        src: "/images/figma-jaipur-automation.jpg",
        alt: "ReNew technician monitoring automated solar equipment at the Jaipur facility",
      },
      {
        src: "/images/figma-jaipur-cell-inspection.jpg",
        alt: "ReNew technician inspecting a solar cell at the Jaipur facility",
      },
    ],
    sustainabilityImage: {
      src: "/images/figma-jaipur-aerial.jpg",
      alt: "Aerial view of the Jaipur plant and its rooftop solar installation",
    },
    stats: [
      {
        label: "Capacity",
        value: "4 GW",
        details: "4 GW module manufacturing",
        icon: "capacity",
      },
      {
        label: "Area",
        value: "22 acres",
        details: "22 acres",
        icon: "area",
      },
      {
        label: "Daily output",
        value: "23,000/day",
        details: "23000 modules produced every day.",
        icon: "output",
      },
      {
        label: "Commissioned",
        value: "August 2023",
        details:
          "August 2023, under the Government of India's PLI scheme for High Efficiency Solar PV Modules",
        icon: "date",
      },
    ],
    paragraphs: [
      "The Jaipur plant is ReNew Solar's flagship manufacturing facility, with 4 GW module manufacturing capacity under a single roof. Spread across 22 acres, it produces 23000 modules every day and is designed for high-volume, consistent output.",
      "The plant produces TOPCon and Mono PERC bifacial modules using advanced automation across the full production line, with rigorous inline quality control at every stage. An in-house NABL-Accredited PV Module Test Lab — accredited under ISO/IEC 17025:2017 — ensures every batch meets international performance and reliability standards before dispatch.",
      "The facility is LEED Gold certified and powered by a 7.2 MW rooftop solar system. It has been honoured with the British Safety Council's 5-Star Rating and Sword of Honour.",
    ],
    sustainabilityTitle:
      "The Jaipur plant is one of India's few LEED Gold certified solar module manufacturing facilities.",
    sustainabilityBody:
      "The facility runs on a 7.2 MW rooftop solar system, generating 10 million kWh annually. An internal sewage treatment plant recycles 80 to 90% of treated water within the premises. The plant has generated over 1,900 direct jobs, with a Centre of Excellence focused on women in STEM.",
  },
  {
    id: "dholera",
    name: "Dholera, Gujarat",
    shortName: "Dholera,\nGujarat",
    map: "/images/manufacturing/jaipur-tab.webp",
    mapAlt: "Dholera cell and module manufacturing facility",
    mapLabelClassName: "text-2xl sm:text-[32px]",
    eyebrow: "6.5 GW cell and 2.4\u00A0GW\u00A0module manufacturing capacity",
    headline: "Advanced solar cell and module\nmanufacturing at scale.",
    video: {
      src: "/videos/manufacturing/dholera.webm",
      title: "Dholera manufacturing facility video",
    },
    gallery: [
      {
        src: "/images/manufacturing-hero.png",
        alt: "Automated solar cell and module manufacturing equipment at Dholera",
      },
      {
        src: "/images/partner-video-factory.webp",
        alt: "Technicians inspecting a solar module on the production line",
      },
      {
        src: "/images/home-service-projects.jpg",
        alt: "Aerial view of a utility-scale solar installation",
      },
      {
        src: "/images/solar-module-landscape.webp",
        alt: "ReNew solar module ready for dispatch",
      },
      {
        src: "/images/solar-module-rooftop.webp",
        alt: "Solar modules installed on a rooftop",
      },
    ],
    sustainabilityImage: {
      src: "/images/manufacturing-hero.png",
      alt: "Automated solar manufacturing equipment at the Dholera facility",
    },
    stats: [
      {
        label: "Module capacity",
        value: "2.4 GW",
        details: "2.4 GW",
        icon: "capacity",
      },
      {
        label: "Cell capacity",
        value: "6.5 GW",
        details: "6.5 GW cell and 2.4 GW module manufacturing capacity",
        icon: "output",
      },
      {
        label: "Area",
        value: "55 acres",
        details: "55 acres",
        icon: "area",
      },
      {
        label: "Location",
        value: "Dholera",
        details: "Gujarat Special Investment Region (GIDC), Dholera",
        icon: "date",
      },
    ],
    paragraphs: [
      "Spread across 55 acres in Gujarat's Special Investment Region, ReNew Solar Panel's Dholera facility brings solar cell and module manufacturing together at one location, strengthening its vertically integrated manufacturing capabilities. The plant currently houses 2.5 GW of solar cell manufacturing capacity and 2.4 GW of solar module manufacturing capacity.",
      "Built for high levels of automation, the LEED Gold-certified facility uses AI-driven defect diagnostics, automated packing lines and advanced material handling systems across the production process. It is also among the first plants in India to deploy automatic material movement for heavy carrier lifting in the cell line, improving precision, efficiency and safety on the manufacturing floor.",
      "Dholera is also central to ReNew Solar Panel's next phase of solar manufacturing. A new 4 GW TOPCon cell facility is currently under development, designed to expand domestic production of high-efficiency solar cells and deepen ReNew's integration across the solar value chain. Once operational, the expansion will take ReNew Solar Panel's total solar cell manufacturing capacity to approximately 6.5 GW, further strengthening India's domestic solar supply chain.",
    ],
    sustainabilityTitle: "Designed to raise the efficiency standard for domestic solar manufacturing.",
    sustainabilityBody:
      "The Dholera facility pairs advanced automation with resource-efficient operations and a long-term commitment to responsible manufacturing in Gujarat's clean-energy corridor.",
  },
  {
    id: "vizag",
    name: "Visakhapatnam, Andhra Pradesh",
    shortName: "Visakhapatnam,\nAndhra Pradesh",
    map: "/images/manufacturing-detail.png",
    mapAlt: "Outline map for Visakhapatnam, Andhra Pradesh",
    mapLabelClassName: "text-xl sm:text-[26px]",
    eyebrow: "6.5 GW wafer and ingot manufacturing facility (upcoming)",
    headline: "A wafer and ingot facility strengthening India's solar value chain.",
    gallery: [
      {
        src: "/images/manufacturing-hero.png",
        alt: "Automated equipment for upstream solar manufacturing",
      },
      {
        src: "/images/partner-video-factory.webp",
        alt: "Technicians inspecting a solar module on the production line",
      },
      {
        src: "/images/home-service-projects.jpg",
        alt: "Aerial view of a utility-scale solar installation",
      },
      {
        src: "/images/solar-module-landscape.webp",
        alt: "ReNew solar module ready for dispatch",
      },
      {
        src: "/images/solar-module-rooftop.webp",
        alt: "Solar modules installed on a rooftop",
      },
    ],
    sustainabilityImage: {
      src: "/images/manufacturing-hero.png",
      alt: "Automated solar manufacturing equipment at the Visakhapatnam facility",
    },
    stats: [
      {
        label: "Capacity",
        value: "6.5 GW",
        details: "6.5 GW wafer and ingot manufacturing",
        icon: "capacity",
      },
      {
        label: "Status",
        value: "Upcoming",
        details: "Upcoming",
        icon: "area",
      },
      {
        label: "Location",
        value: "Visakhapatnam",
        details: "Visakhapatnam, Andhra Pradesh",
        icon: "date",
      },
    ],
    paragraphs: [
      "ReNew Solar Panel's third plant will complete the value chain from ingot to module, making it one of the leading integrated solar manufacturers in India.",
      "The upcoming Visakhapatnam facility is designed to manufacture wafers and ingots at 6.5 GW scale, adding critical upstream capacity to India's fast-growing solar manufacturing ecosystem.",
      "Its integrated production approach improves supply resilience and gives ReNew greater control over quality at the earliest stages of the module value chain.",
    ],
    sustainabilityTitle: "Building a more resilient and self-reliant solar manufacturing ecosystem.",
    sustainabilityBody:
      "The Visakhapatnam facility brings upstream manufacturing closer to India's end market, reducing supply-chain exposure while supporting skilled clean-energy employment in Andhra Pradesh.",
  },
];

export type PlantId = Plant["id"];

export const defaultPlantId: PlantId = "jaipur";

export function plantHref(id: PlantId) {
  return `/manufacturing/${id}`;
}

export function isPlantId(value: string): value is PlantId {
  return plants.some((plant) => plant.id === value);
}

export function getPlant(id: PlantId): Plant {
  return plants.find((plant) => plant.id === id) ?? plants[0];
}
