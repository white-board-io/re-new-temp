import type { ComponentType } from "react";
import {
  Cpu,
  Gauge,
  ShieldCheck,
  ThermometerSun,
  type LucideProps,
} from "lucide-react";

// Each module has its own page at /products/solar-module/<id>, so the id is
// also the URL slug. Changing one breaks indexed URLs: add a redirect.
export type ModuleId = "g12r-topcon-bifacial" | "m10r-topcon" | "m10r-perc";

export type ModuleFeature = {
  title: string;
  description: string;
  icon: ComponentType<LucideProps>;
};

export const featuresByModule: Record<ModuleId, ModuleFeature[]> = {
  "g12r-topcon-bifacial": [
    {
      title: "Advanced TOPCon Technology",
      description:
        "16 busbars to minimise micro-crack impacts. Half cut. G12R cell. Smart soldering. Zero LID.",
      icon: Cpu,
    },
    {
      title: "Tough Modules for Harsh Weather",
      description:
        "Tested to withstand wind load of 2400 Pa and snow load of 5400 Pa.",
      icon: ThermometerSun,
    },
    {
      title: "Robust Performance",
      description: "1% first year degradation. Excellent PID resistance performance.",
      icon: ShieldCheck,
    },
    {
      title: "High Performance Tolerance",
      description:
        "Excellent low-light performance on cloudy or rainy days. Low temperature coefficient for stable performance in hot climates.",
      icon: Gauge,
    },
  ],
  "m10r-topcon": [
    {
      title: "Advanced TOPCon Technology",
      description:
        "16 busbars to minimise micro-crack impacts. Half cut. M10 cell. Smart soldering. Zero LID.",
      icon: Cpu,
    },
    {
      title: "Tough Modules for Harsh Weather",
      description:
        "Tested to withstand wind load of 2400 Pa and snow load of 5400 Pa.",
      icon: ThermometerSun,
    },
    {
      title: "Robust Performance",
      description: "1% first year degradation. Excellent PID resistance performance.",
      icon: ShieldCheck,
    },
    {
      title: "High Performance Tolerance",
      description:
        "Excellent low-light performance on cloudy or rainy days. Low temperature coefficient for stable performance in hot climates.",
      icon: Gauge,
    },
  ],
  "m10r-perc": [
    {
      title: "Advanced Technologies",
      description: "Multi-bus bar. PERC. Ga Doped. Half cut. M10 cell. Smart soldering.",
      icon: Cpu,
    },
    {
      title: "Heavy Snow, Hail and Wind-Load Resistant",
      description:
        "Enhanced mechanical load up to 2400 Pascals of snow load and up to 2400 Pascals of wind load.",
      icon: ThermometerSun,
    },
    {
      title: "Reliable Modules with Longer Lifespan",
      description:
        "Hotspot resistant. Micro-cracking resistant. 0.45% linear degradation over 30 years.",
      icon: ShieldCheck,
    },
    {
      title: "Excellent Low Light Performance",
      description:
        "More power output in weak light conditions including early morning, sunset and cloudy days. Suitable for large-scale utility and ground-mount projects.",
      icon: Gauge,
    },
  ],
};

export type ModuleRange = {
  id: ModuleId;
  label: string;
  title: string;
  tagline: string;
  range: string;
  efficiency: string;
  cellType: string;
  bifacialityFactor: string;
  powerWarranty: string;
  productWarranty: string;
  firstYearDegradation: string;
  annualPowerAttenuation: string;
  firstYearOutput: number;
  annualAttenuation: number;
  dimensions: string;
  weight: string;
  almmApproved?: string;
  video?: { src: string; title: string };
  imageSrc: string;
  imageAlt: string;
  datasheetHref: string;
};

export const moduleRanges: ModuleRange[] = [
  {
    id: "g12r-topcon-bifacial",
    label: "G12R TOPCon",
    title: "G12R TOPCon",
    tagline: "Right. Reliable. Ready.",
    range: "605 to 640 Wp",
    efficiency: "Up to 23.69%",
    cellType: "N-type TOPCon, 132 half-cut G12R cells",
    bifacialityFactor: "Up to 80%",
    powerWarranty: "30 years",
    productWarranty: "12 years",
    firstYearDegradation: "1%",
    annualPowerAttenuation: "0.40%",
    firstYearOutput: 99,
    annualAttenuation: 0.4,
    dimensions: "2382 × 1134 × 30 mm",
    weight: "33.5 kg",
    almmApproved: "Yes",
    video: {
      src: "/videos/products/solar-module/g12r.webm",
      title: "G12R TOPCon solar module video",
    },
    imageSrc: "/images/products/solar-module/g12r-topcon.webp",
    imageAlt: "G12R TOPCon 132 cell solar module",
    datasheetHref: "/downloads/product-datasheets/G12R TOPCon DCR_132_Oct26.pdf",
  },
  {
    id: "m10r-topcon",
    label: "M10R TOPCon",
    title: "M10R TOPCon",
    tagline: "Durable. Adaptable.",
    range: "580 to 610 Wp",
    efficiency: "Up to 23.61%",
    cellType: "N-type TOPCon, 144 half-cut M10R cells",
    bifacialityFactor: "Up to 80%",
    powerWarranty: "30 years",
    productWarranty: "12 years",
    firstYearDegradation: "1%",
    annualPowerAttenuation: "0.40%",
    firstYearOutput: 99,
    annualAttenuation: 0.4,
    dimensions: "2278 × 1134 × 30 mm",
    weight: "31.5 kg",
    imageSrc: "/images/products/solar-module/m10r-topcon.webp",
    imageAlt: "M10R TOPCon 144 cell solar module",
    datasheetHref: "/downloads/product-datasheets/m10r-topcon.pdf",
  },
  {
    id: "m10r-perc",
    label: "M10R PERC",
    title: "M10R PERC",
    tagline: "Reliable. Resilient.",
    range: "590 to 615 Wp",
    efficiency: "Up to 22%",
    cellType: "Bifacial Mono PERC, 156 half-cut M10 cells",
    bifacialityFactor: "Up to 70%",
    powerWarranty: "30 years",
    productWarranty: "12 years",
    firstYearDegradation: "2%",
    annualPowerAttenuation: "0.45%",
    firstYearOutput: 98,
    annualAttenuation: 0.45,
    dimensions: "2465 × 1134 × 30 mm",
    weight: "35 kg",
    almmApproved: "Yes",
    imageSrc: "/images/products/solar-module/M10R PERC.webp",
    imageAlt: "M10 Mono PERC solar module",
    datasheetHref: "/downloads/product-datasheets/M10 R 156 Bifacial_datasheet_Oct26.pdf",
  },
];

export const defaultModuleId: ModuleId = "g12r-topcon-bifacial";

export function solarModuleHref(id: ModuleId) {
  return `/products/solar-module/${id}`;
}

export function isModuleId(value: string): value is ModuleId {
  return moduleRanges.some((moduleRange) => moduleRange.id === value);
}

export function getSolarModule(id: ModuleId): ModuleRange {
  return moduleRanges.find((moduleRange) => moduleRange.id === id) ?? moduleRanges[0];
}
