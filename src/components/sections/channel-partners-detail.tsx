"use client";

import Image from "next/image";
import {
  useEffect,
  useEffectEvent,
  useLayoutEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { ChevronLeft, ChevronRight, MapPin, Play } from "lucide-react";
import { ContactModalTrigger } from "@/components/contact-modal";
import { CustomDropdown } from "@/components/custom-dropdown";
import { EnquiryHoneypot } from "@/components/enquiry-honeypot";
import { Reveal } from "@/components/reveal";
import {
  VideoModal,
  videos,
  type ChannelPartnerVideo,
} from "@/components/sections/channel-partners";
import { Ticker } from "@/components/sections/ticker";
import { PARTNER_TYPES } from "@/lib/enquiry";
import { useEnquiryForm } from "@/lib/use-enquiry-form";

const HERO_VIDEO = "/videos/channel-partners/ReNew-CP-B.mp4";
const TRAINING_VIDEO = "/videos/channel-partners/Renew-1.mp4.mp4";
const TESTIMONIALS_IMAGE = "/images/partners-header-bg.webp";
const DISTRIBUTOR_MEET_VIDEO = encodeURI(
  "/videos/channel-partners/annual-distributor-meet-fy2025-26.mp4",
);
const DISTRIBUTOR_MEET_POSTER = "/images/channel-partners/distributor-meet-poster.jpg";

const container = "mx-auto w-full max-w-[1529px] px-4 sm:px-6 xl:px-0";
const inter = "font-[family-name:var(--font-inter)]";

/* Icons are the Material Symbols exported from the Figma design. They render
   as masks over `currentColor`, so each section tints them with a text colour. */
const ICONS = "/images/channel-partners/icons";

function MaskIcon({ src, className = "" }: { src: string; className?: string }) {
  return (
    <span
      aria-hidden
      className={`block shrink-0 bg-current ${className}`}
      style={{ mask: `url(${src}) center / contain no-repeat` }}
    />
  );
}

function SectionHeading({
  title,
  intro,
  introClassName = "max-w-[1139px]",
  titleFont = inter,
}: {
  title: ReactNode;
  intro?: ReactNode;
  introClassName?: string;
  titleFont?: string;
}) {
  return (
    <Reveal className="text-center">
      <h2
        className={`${titleFont} text-[28px] font-bold leading-[1.14] text-primary-950 sm:text-[34px] md:text-[54px] md:leading-[58px]`}
      >
        {title}
      </h2>
      {intro && (
        <p
          className={`mx-auto mt-5 text-lg leading-7 text-neutral-500 md:mt-9 md:text-[28px] md:leading-10 ${introClassName}`}
        >
          {intro}
        </p>
      )}
    </Reveal>
  );
}

// The scroll-snap stop each Next reaches, one viewport-ish step at a time:
// from `current`, aim for one clientWidth further, but land on whichever
// child's own start edge is actually closest to that aim — that's what
// scroll-snap itself settles on, so page count, the current page and
// navigation all agree even when the children aren't evenly sized multiples
// of the track's width. Position is measured via getBoundingClientRect
// rather than offsetLeft, which is relative to the nearest *positioned*
// ancestor (here, a static track bubbles that up to <body>) and so reads
// every child's position wrong by a constant, page-layout-dependent offset.
// Once no further child starts within range, the remaining stretch — even a
// final card that can't fully left-align — is still physically scrollable
// right up to scrollWidth − clientWidth, and the browser does rest there
// (verified: a direct scrollTo of that exact position holds, snap-mandatory
// notwithstanding), so that's the last stop rather than stopping early.
function getSnapStops(track: Element): number[] {
  const maxScroll = track.scrollWidth - track.clientWidth;
  if (maxScroll <= 0) return [0];

  const trackLeft = track.getBoundingClientRect().left;
  const childLefts = Array.from(track.children, (child) => {
    const left = (child as HTMLElement).getBoundingClientRect().left - trackLeft + track.scrollLeft;
    return Math.round(left);
  }).filter((left) => left > 0 && left <= maxScroll);

  const stops = [0];
  let current = 0;
  while (current < maxScroll) {
    const aim = current + track.clientWidth;
    const ahead = childLefts.filter((left) => left > current);
    const nearest = ahead.length
      ? ahead.reduce((closest, left) => (Math.abs(left - aim) < Math.abs(closest - aim) ? left : closest))
      : maxScroll;
    current = Math.min(Math.max(nearest, current + 1), maxScroll);
    stops.push(current);
  }
  return stops;
}

/* The track is a staggered Reveal, which keeps its own ref, so the pager takes
   a ref on a wrapper and drives the wrapper's first child. */
function useScrollPager() {
  const trackWrapRef = useRef<HTMLDivElement>(null);
  const [page, setPage] = useState(0);
  const [pageCount, setPageCount] = useState(1);

  const getTrack = () => trackWrapRef.current?.firstElementChild ?? null;

  useEffect(() => {
    const track = trackWrapRef.current?.firstElementChild;
    if (!track) return;
    const update = () => {
      // A collapsed track (display: none, mid-resize) measures 0 wide.
      if (!track.clientWidth) return;
      const stops = getSnapStops(track);
      setPageCount(stops.length);
      let nearest = 0;
      let nearestDist = Infinity;
      stops.forEach((stop, i) => {
        const dist = Math.abs(stop - track.scrollLeft);
        if (dist < nearestDist) {
          nearestDist = dist;
          nearest = i;
        }
      });
      setPage(nearest);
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

  const scrollToPage = (target: number) => {
    const track = getTrack();
    if (!track) return;
    const stops = getSnapStops(track);
    const left = stops[Math.max(0, Math.min(target, stops.length - 1))] ?? 0;
    track.scrollTo({ left, behavior: "smooth" });
  };

  return { trackWrapRef, page, pageCount, scrollToPage };
}

function PagerArrows({
  page,
  pageCount,
  onPage,
  label,
}: {
  page: number;
  pageCount: number;
  onPage: (page: number) => void;
  label: string;
}) {
  const arrow =
    "flex size-[46px] items-center justify-center rounded-md bg-[#cdd7d2] text-white transition enabled:hover:bg-primary-700 disabled:bg-[#f1f1f1] disabled:text-neutral-300";

  return (
    <div className="flex gap-[37px]">
      <button
        type="button"
        aria-label={`Previous ${label}`}
        disabled={page === 0}
        onClick={() => onPage(page - 1)}
        className={arrow}
      >
        <ChevronLeft aria-hidden className="size-5" />
      </button>
      <button
        type="button"
        aria-label={`Next ${label}`}
        disabled={page >= pageCount - 1}
        onClick={() => onPage(page + 1)}
        className={arrow}
      >
        <ChevronRight aria-hidden className="size-5" />
      </button>
    </div>
  );
}

function PagerDots({
  count,
  active,
  onSelect,
  label,
  itemLabel,
  variant = "group",
  controls,
}: {
  count: number;
  active: number;
  onSelect: (index: number) => void;
  label: string;
  itemLabel: (index: number) => string;
  /** "tabs" switches the content it pages, so it takes tablist/tab roles
      (paired with `controls`, the tabpanel's id). "group" (the default) just
      pages a scrolling track — a plain labelled group of buttons, the active
      one marked with aria-current rather than a selection the dots don't
      actually control. */
  variant?: "tabs" | "group";
  controls?: string;
}) {
  const isTabs = variant === "tabs";

  // Roving tabindex + arrow keys for the tab variant, same APG pattern as
  // the region tabs above. Dots carry no stable id, so the newly active one
  // is found by its position in this list rather than through a ref/effect.
  const handleKeyDown = (event: React.KeyboardEvent<HTMLButtonElement>, i: number) => {
    if (event.key !== "ArrowRight" && event.key !== "ArrowLeft") return;
    event.preventDefault();
    const next = event.key === "ArrowRight" ? (i + 1) % count : (i - 1 + count) % count;
    onSelect(next);
    const dots = event.currentTarget.parentElement?.querySelectorAll<HTMLButtonElement>("button");
    dots?.[next]?.focus();
  };

  return (
    <div className="flex gap-8" role={isTabs ? "tablist" : "group"} aria-label={label}>
      {Array.from({ length: count }, (_, i) => (
        <button
          key={i}
          type="button"
          role={isTabs ? "tab" : undefined}
          aria-selected={isTabs ? active === i : undefined}
          aria-current={!isTabs && active === i ? "true" : undefined}
          aria-controls={isTabs ? controls : undefined}
          aria-label={itemLabel(i)}
          tabIndex={isTabs ? (active === i ? 0 : -1) : undefined}
          onClick={() => onSelect(i)}
          onKeyDown={isTabs ? (event) => handleKeyDown(event, i) : undefined}
          className="flex size-5 items-center justify-center rounded-full bg-neutral-300 transition hover:bg-neutral-400"
        >
          <span
            aria-hidden
            className={`size-2.5 rounded-full bg-neutral-600 transition duration-300 ease-out ${
              active === i ? "scale-100 opacity-100" : "scale-0 opacity-0"
            }`}
          />
        </button>
      ))}
    </div>
  );
}

/* ---------------------------------------------------------------- Hero */

function HeroField({
  name,
  label,
  type = "text",
  error,
}: {
  name: string;
  label: string;
  type?: string;
  error?: string;
}) {
  return (
    <div className="relative">
      <input
        id={`partner-${name}`}
        name={name}
        type={type}
        required
        placeholder=" "
        aria-label={label}
        className="peer w-full rounded-md bg-white px-6 py-4 text-lg text-primary-950 focus:outline-none focus:ring-2 focus:ring-primary-400 xl:px-9 xl:py-[13px] xl:text-2xl xl:leading-10"
      />
      <label
        htmlFor={`partner-${name}`}
        className="pointer-events-none absolute left-6 top-1/2 -translate-y-1/2 text-lg text-[#969696] peer-focus:hidden peer-[:not(:placeholder-shown)]:hidden xl:left-9 xl:text-2xl"
      >
        {label}
        <span className="text-[#f01717]">*</span>
      </label>
      {error && <p className="mt-2 text-sm text-red-200">{error}</p>}
    </div>
  );
}

function PartnerHero() {
  const { status, message, fieldErrors, submit } = useEnquiryForm("channel-partner-page");
  const [requirement, setRequirement] = useState("");

  return (
    <section
      id="become-a-partner"
      className="relative scroll-mt-[88px] overflow-hidden bg-primary-700 text-white lg:scroll-mt-[138px]"
    >
      <video
        src={HERO_VIDEO}
        autoPlay
        muted
        loop
        playsInline
        className="absolute inset-0 size-full object-cover"
      />
      <div aria-hidden className="absolute inset-0 bg-primary-700/80" />

      <div
        className={`${container} relative grid gap-12 py-16 md:py-20 lg:grid-cols-[1fr_minmax(0,480px)] lg:items-center xl:h-[776px] xl:grid-cols-[1fr_543px] xl:items-start xl:gap-0 xl:py-0 xl:pr-[70px]`}
      >
        <Reveal className="xl:pl-16 xl:pt-[256px]">
          <h1 className="text-[32px] font-bold leading-[1.15] tracking-hero sm:text-[40px] md:text-[52px] md:leading-[64px]">
            Become a <br className="hidden md:inline" />
            ReNew Distributor <br className="hidden md:inline" />
            or System Integrator
          </h1>
          <p className="mt-6 max-w-[640px] text-lg leading-7 tracking-hero sm:text-xl md:text-[28px] md:leading-[38px] xl:mt-[29px]">
            Join a growing solar network backed <br className="hidden md:inline" />
            by ReNew’s scale, technology and expertise.
          </p>
        </Reveal>

        <Reveal delay={120} className="xl:pt-[113px]">
          <form
            onSubmit={async (event) => {
              const ok = await submit(event);
              if (ok) setRequirement("");
            }}
            aria-label="Become a channel partner"
            className="relative flex flex-col gap-4 xl:gap-[26px]"
          >
            <HeroField name="name" label="Name" error={fieldErrors.name} />
            <HeroField name="company" label="Company" error={fieldErrors.company} />
            <EnquiryHoneypot id="partner-company-website" />
            <HeroField name="phone" label="Phone" type="tel" error={fieldErrors.phone} />
            <HeroField name="state" label="State" error={fieldErrors.state} />
            <div className="relative">
              {/* Distributor / System Integrator, not the general requirement
                  list: intentional, matching the Become a Channel Partner modal. */}
              <CustomDropdown
                id="partner-requirement"
                name="requirement"
                value={requirement}
                onChange={setRequirement}
                options={PARTNER_TYPES}
                placeholder="I want to become"
                required
                ariaLabel="I want to become"
                buttonClassName="relative w-full rounded-md bg-[linear-gradient(to_left,#ededed_56px,#fff_56px)] px-6 py-4 pr-20 text-left text-lg text-primary-950 focus:outline-none focus:ring-2 focus:ring-primary-400 xl:bg-[linear-gradient(to_left,#ededed_73px,#fff_73px)] xl:px-9 xl:py-[13px] xl:pr-24 xl:text-2xl xl:leading-10"
                iconClassName="right-4! size-6! text-neutral-900 xl:right-[22px]! xl:size-[30px]!"
                menuClassName="xl:text-xl"
                optionClassName="xl:text-lg"
              />
              {!requirement && (
                <label
                  htmlFor="partner-requirement"
                  className="pointer-events-none absolute left-6 top-1/2 -translate-y-1/2 text-lg text-[#969696] xl:left-9 xl:text-2xl"
                >
                  I want to become<span className="text-[#f01717]">*</span>
                </label>
              )}
              {fieldErrors.requirement && (
                <p className="mt-2 text-sm text-red-200">
                  Please choose Distributor or System Integrator.
                </p>
              )}
            </div>
            <div className="mt-4 flex flex-col items-center gap-4 xl:mt-[52px]">
              <button
                type="submit"
                disabled={status === "sending"}
                className="inline-flex h-12 min-w-[168px] items-center justify-center rounded-full bg-accent px-8 text-lg text-white transition hover:bg-primary-400 disabled:cursor-not-allowed disabled:opacity-60 xl:h-[53px] xl:w-[191px] xl:text-[22px]"
              >
                {status === "sending" ? "Sending…" : "Submit"}
              </button>
              <p
                role="status"
                aria-live="polite"
                className={`text-center ${status === "error" ? "text-red-200" : "text-primary-100"}`}
              >
                {status === "sent" && "Thanks for your interest - our partnerships team will be in touch shortly!"}
                {status === "error" && message}
              </p>
            </div>
          </form>
        </Reveal>
      </div>
    </section>
  );
}

/* ----------------------------------------------------- The ReNew Advantage */

type Advantage = {
  title: string;
  icon: string;
  points?: string[];
  body?: string;
};

const advantages: Advantage[] = [
  {
    title: "Partner with a\ntrusted renewable\nenergy brand",
    icon: `${ICONS}/handshake.svg`,
    points: [
      "Tier 1 module manufacturers",
      "10+ GW cells and modules dispatched",
      "23,000 modules per day",
      "NASDAQ listed",
    ],
  },
  {
    title: "Sell a\nhigh-performance\nproduct portfolio",
    icon: `${ICONS}/solar-power-lg.svg`,
    points: [
      "PM Surya Ghar compliant high-efficiency modules",
      "DCR PERC and TOPCon modules",
      "Kiwa Top Performer 2026",
      "30-year power warranty",
      "ALMM Approved",
    ],
  },
  {
    title: "Back your business\nwith manufacturing\nstrength",
    icon: `${ICONS}/factory.svg`,
    points: [
      "6.4 GW Module Manufacturing Capacity",
      "6.5 GW Cell Capacity",
      "Upcoming 6.5 GW\nwafer-ingot plant",
      "3 State-of-the-art Manufacturing Plants - Jaipur, Dholera & Vizag",
    ],
  },
  {
    title: "Round-the-clock\nmarketing &\ntechnical support",
    icon: `${ICONS}/perm-phone-msg.svg`,
    points: [
      "Digital lead generation",
      "Product and sales training",
      "Marketing and branding support",
      "Channel loyalty programmes",
    ],
  },
];

function AdvantageSection() {
  const { trackWrapRef, page, pageCount, scrollToPage } = useScrollPager();

  return (
    <section className="overflow-hidden pt-20 md:pt-28 xl:pt-[171px]">
      <div className={container}>
        <SectionHeading
          title="The ReNew Advantage"
          intro="ReNew Solar Panels combines product performance, manufacturing scale and the strength of a leading renewable energy company to help your business grow."
        />

        {/* pb-6 holds the cards' 24px reveal rise inside the scroller, so the
            rise never adds a stray vertical scroll to the track. */}
        <div ref={trackWrapRef} className="-mr-4 mt-12 sm:-mr-6 md:mt-16 xl:-mr-[196px] xl:mt-20">
          <Reveal
            stagger
            className="flex snap-x snap-mandatory gap-6 overflow-x-auto pb-6 pr-4 sm:pr-6 xl:gap-10 xl:pr-[196px] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            {advantages.map(({ title, icon, points, body }) => (
              <article
                key={title}
                className="w-[85%] max-w-[454px] shrink-0 snap-start rounded-md bg-primary-700 px-8 pb-9 pt-9 text-white sm:w-[60%] md:w-[calc(50%-12px)] lg:w-[calc(33.333%-16px)] xl:w-[454px] xl:pb-11 xl:pl-[49px] xl:pr-[18px] xl:pt-11"
              >
                <MaskIcon src={icon} className="size-14 xl:size-20" />
                <h3
                  className={`${inter} mt-8 text-2xl font-bold leading-8 xl:mt-10 xl:whitespace-pre-line xl:text-[26px]`}
                >
                  {title}
                </h3>
                {points && (
                  <ul className="mt-8 list-disc whitespace-pre-line pl-[22px] text-lg leading-7 marker:text-white xl:mt-10 xl:text-2xl xl:leading-[34px]">
                    {points.map((point) => (
                      <li key={point}>{point}</li>
                    ))}
                  </ul>
                )}
                {body && <p className="mt-8 text-lg leading-7 xl:mt-10 xl:text-2xl xl:leading-[34px]">{body}</p>}
              </article>
            ))}
          </Reveal>
        </div>

        <Reveal delay={200} className="mt-2 flex justify-end xl:mt-[70px]">
          <PagerArrows
            page={page}
            pageCount={pageCount}
            onPage={scrollToPage}
            label="advantages"
          />
        </Reveal>
      </div>
    </section>
  );
}

/* ----------------------------------------- Support from Start to Finish */

const supportPillars: { title: string; body: string; icon: string }[] = [
  {
    title: "Create More\nDemand",
    body: "Drive new opportunities through digital lead generation, roadshows, dealer meets and local-market activations.",
    icon: `${ICONS}/solar-power.svg`,
  },
  {
    title: "Build Local\nVisibility",
    body: "Strengthen your market presence with branding, point-of-sale material, partner communication and local marketing support.",
    icon: `${ICONS}/deployed-code-update.svg`,
  },
  {
    title: "Train Your\nTeam",
    body: "Build product knowledge and sales skills with training and tools that help your team sell with confidence.",
    icon: `${ICONS}/headphones.svg`,
  },
  {
    title: "Reward\nGrowth",
    body: "Your growth deserves recognition. Take part in partner engagement, loyalty and recognition programmes designed to reward you and your channel partners.",
    icon: `${ICONS}/arrow-split.svg`,
  },
  {
    title: "Leverage a\nTrusted Brand",
    body: "Take ReNew’s credibility into every sales conversation and build customer confidence with an established renewable-energy brand.",
    icon: `${ICONS}/license.svg`,
  },
];

function SupportSection() {
  return (
    <section className="mt-16 bg-gradient-to-b from-surface-tint to-white pb-20 pt-20 md:pb-28 md:pt-28 xl:mt-[33px] xl:pb-[166px] xl:pt-[299px]">
      <div className={container}>
        <SectionHeading
          title="Support from Start to Finish"
          intro="From finding new opportunities to supporting customers after installation, ReNew works alongside its channel partners."
          introClassName="max-w-[1000px]"
        />
        <Reveal
          as="ul"
          stagger
          className="mt-14 grid gap-x-10 gap-y-12 sm:grid-cols-2 lg:grid-cols-3 xl:mt-[120px] xl:grid-cols-5 xl:gap-x-[70px]"
        >
          {supportPillars.map(({ title, body, icon }) => (
            <li key={title}>
              <MaskIcon src={icon} className="size-11 text-primary-700 xl:size-12" />
              <h3
                className={`${inter} mt-6 text-2xl font-bold leading-8 text-primary-700 xl:mt-[41px] xl:whitespace-pre-line xl:text-[26px]`}
              >
                {title}
              </h3>
              <p className="mt-3 text-lg leading-7 text-neutral-500 xl:mt-[33px] xl:max-w-[246px] xl:text-2xl xl:leading-[34px]">
                {body}
              </p>
            </li>
          ))}
        </Reveal>
      </div>
    </section>
  );
}

/* ------------------------------------------ Grow with the right partner */

const trainingTopics = [
  "Product knowledge",
  "New technologies",
  "Technical capabilities",
  "Market development",
  "Product updates",
  "Industry insights",
  "Market opportunities",
];

function TrainingBand() {
  return (
    <section aria-labelledby="training-heading" className="text-white">
      <div className="relative overflow-hidden xl:h-[635px]">
        <video
          src={TRAINING_VIDEO}
          autoPlay
          muted
          loop
          playsInline
          className="absolute inset-0 size-full object-cover"
        />
        <div
          aria-hidden
          className="absolute inset-0 bg-[linear-gradient(90deg,rgba(23,62,14,0.96)_0%,rgba(23,62,14,0.8)_32%,rgba(0,107,56,0.35)_68%,rgba(0,107,56,0.2)_100%)]"
        />
        <Reveal className={`${container} relative py-20 md:py-24 xl:py-0 xl:pt-[124px]`}>
          <h2
            id="training-heading"
            className={`${inter} max-w-[534px] text-[34px] font-bold leading-[1.1] md:text-[60px] md:leading-[64px]`}
          >
            Grow with the <br className="md:hidden" /> right partner.
          </h2>
          <p className="mt-6 max-w-[430px] text-lg leading-7 md:text-[28px] md:leading-10 xl:mt-[47px]">
            Stay ahead with ongoing product, technical and industry training from dedicated experts.
          </p>
          <ContactModalTrigger
            variant="channel-partner"
            className="mt-8 inline-flex h-12 items-center justify-center rounded-full bg-accent px-8 text-lg text-white transition hover:bg-primary-400 xl:mt-[47px] xl:h-[53px] xl:w-[227px] xl:px-0 xl:text-[22px]"
          >
            Join our Network
          </ContactModalTrigger>
        </Reveal>
      </div>
      <Ticker items={trainingTopics} label="Partner training topics" />
    </section>
  );
}

/* ---------------------------------------- A Partnership Built for Growth */

type Duty = { text: string; icon: string };

const distributorDuties: Duty[] = [
  { text: "Promote ReNew products in\ndefined territory.", icon: `${ICONS}/package-2.svg` },
  { text: "Develop dealer and\ninstaller network.", icon: `${ICONS}/hub.svg` },
  {
    text: "Achieve sales targets and generate revenue\nfrom dealers/system integrators.",
    icon: `${ICONS}/target.svg`,
  },
  {
    text: "Maintain adequate working capital and provide\nmarket credit where required.",
    icon: `${ICONS}/verified.svg`,
  },
  { text: "Maintain 15 days inventory and\nwarehouse infrastructure.", icon: `${ICONS}/forklift.svg` },
  { text: "Provide customer support and\nwarranty coordination.", icon: `${ICONS}/support-agent.svg` },
  { text: "Follow GST, pricing and\ncompliance requirements.", icon: `${ICONS}/order-approve.svg` },
];

const renewDuties: Duty[] = [
  { text: "Product availability and timely\ndelivery support.", icon: `${ICONS}/remove-shopping-cart.svg` },
  { text: "Product, technical and sales\ntraining programs.", icon: `${ICONS}/screenshot-monitor.svg` },
  { text: "Digital campaigns, roadshows\nand channel meets.", icon: `${ICONS}/campaign.svg` },
  { text: "Marketing materials and partner\ncertifications.", icon: `${ICONS}/difference.svg` },
  { text: "Technical design guidance and\nescalation support.", icon: `${ICONS}/engineering.svg` },
  { text: "Dedicated relationship manager and\nbusiness reviews.", icon: `${ICONS}/3p.svg` },
  {
    text: "Sales productivity tools, loyalty program and\ndistributor management systems.",
    icon: `${ICONS}/view-kanban.svg`,
  },
];

function DutiesPanel({
  title,
  duties,
  tone,
  sunburstLeft,
}: {
  title: string;
  duties: Duty[];
  tone: "green" | "lime";
  sunburstLeft: string;
}) {
  const accent = tone === "green" ? "bg-primary-700" : "bg-primary-400";

  return (
    <Reveal className="relative overflow-hidden rounded-md bg-[linear-gradient(180deg,#f0f6f3_0%,#ffffff_100%)] px-6 pb-12 pt-12 sm:px-10 xl:px-[79px] xl:pb-[80px] xl:pt-[80px]">
      {/* The full ring, centred on the panel's top edge: the panel clips the
          upper half, so the spin reads as the half-ring in the design drifting. */}
      <span
        aria-hidden
        className={`pointer-events-none absolute top-0 hidden size-[315px] -translate-x-1/2 -translate-y-1/2 animate-sunburst [mask:url(/images/sunburst_full.svg)_center/contain_no-repeat] motion-reduce:animate-none md:block ${
          tone === "green" ? "bg-primary-700/30" : "bg-primary-400/60"
        }`}
        style={{ left: `calc(${sunburstLeft} + 136.5px)` }}
      />
      <Reveal delay={150}>
        <h3
          className={`relative whitespace-pre-line text-[26px] font-bold leading-9 md:text-[32px] md:leading-[44px] ${
            tone === "green" ? "text-primary-700" : "text-primary-400"
          }`}
        >
          {title}
        </h3>
      </Reveal>
      <ul className="relative mt-10 grid gap-y-8 md:grid-cols-2 md:gap-x-10 xl:mt-[61px] xl:grid-cols-[670px_1fr] xl:gap-x-0 xl:gap-y-[66px]">
        {/* Each item watches its own entry, so the list fills in row by row as
            it scrolls up; the right-hand column trails the left by a beat. */}
        {duties.map(({ text, icon }, i) => (
          <Reveal
            as="li"
            key={text}
            delay={i % 2 ? 180 : 0}
            className="flex items-center gap-4 xl:gap-5"
          >
            <MaskIcon src={icon} className="size-12 text-neutral-500 xl:size-[61px]" />
            <span aria-hidden className={`w-[5px] self-stretch shrink-0 ${accent}`} />
            <span className="text-lg leading-7 text-neutral-500 xl:whitespace-pre-line xl:text-2xl xl:leading-[34px]">
              {text}
            </span>
          </Reveal>
        ))}
      </ul>
    </Reveal>
  );
}

function PartnershipSection() {
  return (
    <section className="pt-20 md:pt-28 xl:pt-[161px]">
      <div className={container}>
        <SectionHeading
          title="A Partnership Built for Growth"
          intro="The right responsibilities, resources and support to grow together."
          introClassName="max-w-[490px]"
          titleFont="font-sans"
        />
        <div className="mt-12 space-y-8 xl:mt-[79px] xl:space-y-12">
          <DutiesPanel
            title={"Distributor\nResponsibilities"}
            duties={distributorDuties}
            tone="green"
            sunburstLeft="481px"
          />
          <DutiesPanel
            title={"ReNew\nResponsibilities"}
            duties={renewDuties}
            tone="lime"
            sunburstLeft="1169px"
          />
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------ A network growing across India */

// Rows are the design's line breaks; a wrapped line never starts with a separator.
const regions = [
  {
    name: "West",
    rows: [["Gujarat", "Maharashtra", "Goa"]],
  },
  {
    name: "South",
    rows: [["Karnataka", "Tamil Nadu", "Kerala", "Andhra Pradesh"], ["Telangana"]],
  },
  {
    name: "North",
    rows: [
      ["Rajasthan", "Uttar Pradesh", "Haryana", "Punjab", "Uttarakhand", "Delhi"],
      ["Jammu & Kashmir", "Himachal Pradesh"],
    ],
  },
  {
    name: "East & Northeast",
    rows: [
      ["West Bengal", "Odisha", "Bihar", "Jharkhand", "Assam"],
      ["Meghalaya", "Tripura", "Sikkim"],
    ],
  },
  { name: "Central", rows: [["Madhya Pradesh", "Chhattisgarh"]] },
];

const SWITCH_EASE = "cubic-bezier(0.215, 0.61, 0.355, 1)";
const ROTATE_MS = 4000;

function NetworkSection() {
  const [active, setActive] = useState(2);
  const [inView, setInView] = useState(false);
  const [focused, setFocused] = useState(false);
  // Set while the reader is using the mouse/touch inside the carousel, so the
  // focus a click gives a tab doesn't count as keyboard focus.
  const pointerInputRef = useRef(false);
  const sectionRef = useRef<HTMLElement>(null);
  // Where each region label sat on screen when a switch began, and which way
  // the row turned. Read back after the re-render to animate labels into place.
  const switchRef = useRef<{ rects: Map<string, DOMRect>; direction: 1 | -1 } | null>(null);
  const count = regions.length;
  // Not the region name: "East & Northeast" has a space and an "&", and
  // aria-labelledby splits its value on whitespace into separate id refs.
  const activeTabId = `region-tab-${active}`;
  // The active region always sits in the middle slot; neighbours fan out
  // either side and fade with distance, wrapping around the list.
  const slots = [-2, -1, 0, 1, 2].map((offset) => ({
    offset,
    index: (active + offset + count) % count,
  }));

  // Roving tabindex: only the active tab sits in the page's Tab order, and
  // Left/Right move both focus and selection between regions, as the APG
  // tabs pattern expects. A click still jumps straight to the region clicked.
  // Reveal isn't a forwardRef component, so the active tab is found by id
  // rather than through a container ref.
  const focusActiveTabRef = useRef(false);

  useEffect(() => {
    if (!focusActiveTabRef.current) return;
    focusActiveTabRef.current = false;
    document.getElementById(activeTabId)?.focus();
  }, [activeTabId]);

  const selectRegion = (index: number, { moveFocus = false } = {}) => {
    if (index === active) return;
    const rects = new Map<string, DOMRect>();
    sectionRef.current?.querySelectorAll<HTMLElement>("[data-region]").forEach((el) => {
      rects.set(el.dataset.region ?? "", el.getBoundingClientRect());
    });
    const steps = (index - active + count) % count;
    switchRef.current = { rects, direction: steps <= count / 2 ? 1 : -1 };
    setActive(index);
    if (moveFocus) focusActiveTabRef.current = true;
  };

  // FLIP: each label starts where it was and glides to its new slot. A label
  // that wraps round from one end to the other fades in from the side it
  // enters on instead of flying across the row. The states then cascade in
  // from the same direction.
  useLayoutEffect(() => {
    const pending = switchRef.current;
    switchRef.current = null;
    const section = sectionRef.current;
    if (!pending || !section) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const { rects, direction } = pending;

    section.querySelectorAll<HTMLElement>("[data-region]").forEach((el) => {
      el.getAnimations().forEach((animation) => animation.cancel());
      const next = el.getBoundingClientRect();
      if (!next.width) return;
      const prev = rects.get(el.dataset.region ?? "");
      const dx = prev?.width ? prev.left + prev.width / 2 - (next.left + next.width / 2) : 0;
      const wraps = !prev?.width || (dx !== 0 && Math.sign(dx) !== direction);

      el.animate(
        wraps
          ? [
              { opacity: 0, transform: `translateX(${direction * 60}px)` },
              { opacity: 1, transform: "none" },
            ]
          : [{ transform: `translateX(${dx}px)` }, { transform: "none" }],
        { duration: 700, easing: SWITCH_EASE },
      );

      el.querySelector("[data-pin]")?.animate(
        [
          { opacity: 0, transform: "translateY(10px) scale(0.6)" },
          { opacity: 1, transform: "none" },
        ],
        { duration: 500, delay: 300, easing: SWITCH_EASE, fill: "backwards" },
      );
    });

    section.querySelectorAll<HTMLElement>("#region-states li > span").forEach((state, i) => {
      state.animate(
        [
          { opacity: 0, transform: `translateX(${direction * 36}px)`, filter: "blur(6px)" },
          { opacity: 1, transform: "none", filter: "blur(0)" },
        ],
        { duration: 650, delay: 120 + i * 45, easing: SWITCH_EASE, fill: "backwards" },
      );
    });
  }, [active]);

  // Auto-rotation: only while the section is on screen, and held while the
  // reader has keyboard focus inside it. Pointing at it or clicking a region
  // doesn't pause it. Keyed on `active`, so a manual switch restarts the
  // countdown.
  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    const observer = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting && entry.intersectionRatio >= 0.3),
      { threshold: 0.3 },
    );
    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  const advance = useEffectEvent(() => selectRegion((active + 1) % count));

  useEffect(() => {
    if (!inView || focused) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = window.setTimeout(advance, ROTATE_MS);
    return () => window.clearTimeout(timer);
  }, [active, inView, focused]);

  const handleTabKeyDown = (event: React.KeyboardEvent<HTMLButtonElement>) => {
    if (event.key === "ArrowRight") {
      event.preventDefault();
      selectRegion((active + 1) % count, { moveFocus: true });
    } else if (event.key === "ArrowLeft") {
      event.preventDefault();
      selectRegion((active - 1 + count) % count, { moveFocus: true });
    }
  };

  const regionButton = (offset: number, index: number) => (
    <button
      key={regions[index].name}
      id={`region-tab-${index}`}
      data-region={regions[index].name}
      type="button"
      role="tab"
      aria-selected={offset === 0}
      aria-controls="region-states"
      tabIndex={offset === 0 ? 0 : -1}
      onClick={() => selectRegion(index, { moveFocus: true })}
      onKeyDown={handleTabKeyDown}
      className={`relative whitespace-nowrap text-lg leading-8 transition-colors duration-500 md:text-[28px] ${
        offset === 0
          ? `${inter} font-bold text-primary-700`
          : Math.abs(offset) === 1
            ? "text-[#b4b4b4] hover:text-neutral-500"
            : "hidden text-[#e3e3e3] hover:text-neutral-400 md:block"
      }`}
    >
      {offset === 0 && (
        <MapPin
          aria-hidden
          data-pin
          strokeWidth={2}
          className="absolute -top-9 left-1/2 size-6 -translate-x-1/2 xl:-top-[45px] xl:size-[30px]"
        />
      )}
      {regions[index].name}
    </button>
  );

  return (
    <section ref={sectionRef} className="overflow-hidden pt-20 md:pt-24 xl:pt-[106px]">
      <div className={container}>
        <SectionHeading
          title={
            <>
              A network <br />
              growing across India.
            </>
          }
          intro="Our channel partner network is expanding across key markets."
          introClassName="max-w-[917px] md:text-[26px]! md:leading-[39px]!"
        />
      </div>

      {/* Only keyboard focus pauses rotation. Mouse/touch use (hovering or
          clicking a region, which moves focus to its tab) keeps it running. */}
      <div
        onPointerDown={() => {
          pointerInputRef.current = true;
          setFocused(false);
        }}
        onKeyDown={() => {
          pointerInputRef.current = false;
          setFocused(true);
        }}
        onFocus={() => {
          if (!pointerInputRef.current) setFocused(true);
        }}
        onBlur={(event) => {
          if (event.currentTarget.contains(event.relatedTarget)) return;
          pointerInputRef.current = false;
          setFocused(false);
        }}
      >
        <Reveal className="mx-auto mt-12 max-w-[1814px] bg-[linear-gradient(90deg,rgba(240,246,243,0)_0%,#f0f6f3_22%,#f0f6f3_78%,rgba(240,246,243,0)_100%)] xl:mt-[77px]">
          <div
            id="region-states"
            role="tabpanel"
            aria-labelledby={activeTabId}
            aria-live="polite"
            className="mx-auto flex min-h-[180px] max-w-[1356px] flex-wrap items-center justify-center px-4 py-10 sm:px-6 xl:min-h-[240px] xl:px-0 xl:py-[63px]"
          >
            <Reveal
              as="ul"
              stagger
              delay={150}
              aria-label={`States in ${regions[active].name}`}
              className={`${inter} text-center text-lg font-semibold leading-9 text-primary-950 md:text-[30px] md:leading-[57px]`}
            >
              {regions[active].rows.map((row) => (
                <li key={row[0]} className="flex flex-wrap justify-center gap-x-5 md:gap-x-0">
                  {row.map((state, i) => (
                    <span key={state} className="whitespace-nowrap">
                      {i > 0 && (
                        <>
                          <span className="sr-only">, </span>
                          <span aria-hidden className="mx-[46px] hidden font-normal text-primary-700 md:inline">
                            |
                          </span>
                        </>
                      )}
                      {state}
                    </span>
                  ))}
                </li>
              ))}
            </Reveal>
          </div>
        </Reveal>

        <div className={`${container} mt-14 xl:mt-[90px]`}>
          <Reveal
            stagger
            role="tablist"
            aria-label="Regions"
            className="grid grid-cols-[1fr_auto_1fr] items-end gap-x-6 md:gap-x-[98px]"
          >
            <div className="flex justify-end gap-x-6 md:gap-x-[98px]">
              {slots.filter((s) => s.offset < 0).map((s) => regionButton(s.offset, s.index))}
            </div>
            {regionButton(0, active)}
            <div className="flex justify-start gap-x-6 md:gap-x-[98px]">
              {slots.filter((s) => s.offset > 0).map((s) => regionButton(s.offset, s.index))}
            </div>
          </Reveal>
          <div className="mt-10 flex justify-center xl:mt-[68px]">
            <PagerDots
              variant="tabs"
              controls="region-states"
              count={count}
              active={active}
              onSelect={selectRegion}
              label="Region pages"
              itemLabel={(i) => `Show ${regions[i].name}`}
            />
          </div>
        </div>
      </div>
    </section>
  );
}

/* --------------------------------------------- Hear from our partners */

function TestimonialsSection() {
  const { trackWrapRef, page, pageCount, scrollToPage } = useScrollPager();
  const [activeVideo, setActiveVideo] = useState<ChannelPartnerVideo | null>(null);

  return (
    <section aria-labelledby="testimonials-heading" className="mt-24 xl:mt-[193px]">
      <div className="relative overflow-hidden bg-primary-900 pb-40 pt-20 text-center text-white md:pb-64 xl:h-[668px] xl:pb-0 xl:pt-[122px]">
        <Image src={TESTIMONIALS_IMAGE} alt="" fill sizes="100vw" className="object-cover" />
        <div aria-hidden className="absolute inset-0 bg-[#24400f]/85" />
        <Reveal className={`${container} relative`}>
          <p className="text-lg leading-8 md:text-2xl">Ready to Join the Network?</p>
          <h2
            id="testimonials-heading"
            className="mx-auto mt-5 max-w-[971px] text-[28px] font-bold leading-[1.2] md:text-[48px] md:leading-[58px] xl:mt-[29px]"
          >
            Hear from our partners on growing their solar business with ReNew
          </h2>
        </Reveal>
      </div>

      <div className={`${container} relative -mt-28 md:-mt-48 xl:-mt-[240px]`}>
        <div ref={trackWrapRef}>
          <Reveal
            stagger
            className="flex snap-x snap-mandatory gap-6 overflow-x-auto pb-6 [scrollbar-width:none] xl:gap-[42px] [&::-webkit-scrollbar]:hidden"
          >
            {videos.map((video) => (
              <button
                key={video.src}
                type="button"
                aria-label={`Play ${video.title} video`}
                onClick={() => setActiveVideo(video)}
                className="group relative aspect-[748/475] w-[88%] shrink-0 snap-start overflow-hidden rounded-md bg-primary-950 md:w-[calc(50%-12px)] xl:w-[calc(50%-21px)]"
              >
                <Image
                  src={video.poster}
                  alt=""
                  fill
                  sizes="(min-width: 1280px) 748px, (min-width: 768px) 50vw, 88vw"
                  className="object-cover transition duration-500 group-hover:scale-[1.03]"
                />
                <span
                  aria-hidden
                  className="absolute left-1/2 top-1/2 flex size-20 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-primary-400 text-white transition duration-200 group-hover:scale-105 sm:size-24 xl:size-[146px]"
                >
                  <Play className="ml-1 size-9 fill-white sm:size-11 xl:ml-2 xl:size-16" />
                </span>
              </button>
            ))}
          </Reveal>
        </div>

        <Reveal delay={200} className="mt-2 flex items-center justify-between xl:mt-6">
          <PagerDots
            count={pageCount}
            active={page}
            onSelect={scrollToPage}
            label="Partner video pages"
            itemLabel={(i) => `Page ${i + 1}`}
          />
          <PagerArrows
            page={page}
            pageCount={pageCount}
            onPage={scrollToPage}
            label="partner videos"
          />
        </Reveal>
      </div>
      <VideoModal video={activeVideo} onClose={() => setActiveVideo(null)} />
    </section>
  );
}

/* ----------------------------------------- Annual Distributor Meet */

function DistributorMeetSection() {
  const [playing, setPlaying] = useState(false);

  return (
    <section className="pb-20 pt-20 md:pb-28 md:pt-28 xl:pb-[218px] xl:pt-[229px]">
      <div className={container}>
        <SectionHeading title="Annual Distributor Meet FY 25-26" />
        {/* Framed to the video minus the green strip burned into its bottom
            edge (90px of 1008); the video is pinned to the top so the strip
            stays cropped while it plays. */}
        <Reveal className="relative mt-10 aspect-[1848/918] overflow-hidden rounded-md bg-primary-950 xl:mt-[84px]">
          {/* The 39 MB video only mounts once someone asks for it; until then
              the section is just its poster frame. */}
          {playing ? (
            <video
              src={DISTRIBUTOR_MEET_VIDEO}
              poster={DISTRIBUTOR_MEET_POSTER}
              aria-label="Annual Distributor Meet FY 25-26"
              controls
              autoPlay
              playsInline
              className="absolute inset-0 size-full object-cover object-top"
            />
          ) : (
            <button
              type="button"
              aria-label="Play the Annual Distributor Meet FY 25-26 video"
              onClick={() => setPlaying(true)}
              className="group absolute inset-0 size-full"
            >
              <Image
                src={DISTRIBUTOR_MEET_POSTER}
                alt=""
                fill
                sizes="(min-width: 1280px) 1529px, 100vw"
                className="object-cover transition duration-500 group-hover:scale-[1.03]"
              />
              <span
                aria-hidden
                className="absolute left-1/2 top-1/2 flex size-20 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-primary-400 text-white transition duration-200 group-hover:scale-105 sm:size-24 xl:size-[146px]"
              >
                <Play className="ml-1 size-9 fill-white sm:size-11 xl:ml-2 xl:size-16" />
              </span>
            </button>
          )}
        </Reveal>
      </div>
    </section>
  );
}

export function ChannelPartnersDetail() {
  return (
    <>
      <PartnerHero />
      <AdvantageSection />
      <SupportSection />
      <TrainingBand />
      <PartnershipSection />
      <NetworkSection />
      <TestimonialsSection />
      <DistributorMeetSection />
    </>
  );
}
