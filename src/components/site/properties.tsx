"use client";

import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUpRight,
  Bath,
  BedDouble,
  Heart,
  MapPin,
  Maximize,
} from "lucide-react";
import { useState } from "react";
import { Reveal, SectionLabel } from "@/components/site/ui";
import { cn } from "@/lib/utils";

type Property = {
  id: number;
  title: string;
  location: string;
  price: string;
  bhk: string;
  baths: string;
  area: string;
  image: string;
  tag: string;
  category: "1 BHK" | "2 BHK" | "3 BHK" | "Commercial";
};

const properties: Property[] = [
  {
    id: 1,
    title: "Sai Serene Residency",
    location: "Ambernath West",
    price: "₹42 L",
    bhk: "2 BHK",
    baths: "2 Baths",
    area: "720 sq.ft.",
    image:
      "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=900&q=80",
    tag: "Ready to move",
    category: "2 BHK",
  },
  {
    id: 2,
    title: "Kalyan Vista",
    location: "Kalyan East",
    price: "₹58 L",
    bhk: "2 BHK",
    baths: "2 Baths",
    area: "845 sq.ft.",
    image:
      "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=900&q=80",
    tag: "New launch",
    category: "2 BHK",
  },
  {
    id: 3,
    title: "Badlapur Riverside",
    location: "Badlapur West",
    price: "₹76 L",
    bhk: "3 BHK",
    baths: "3 Baths",
    area: "1,050 sq.ft.",
    image:
      "https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=900&q=80",
    tag: "Under construction",
    category: "3 BHK",
  },
  {
    id: 4,
    title: "Shree Siddhi Residency",
    location: "Ambernath East",
    price: "₹31 L",
    bhk: "1 BHK",
    baths: "1 Bath",
    area: "480 sq.ft.",
    image:
      "https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?auto=format&fit=crop&w=900&q=80",
    tag: "Budget pick",
    category: "1 BHK",
  },
  {
    id: 5,
    title: "Ulhasnagar Skyline",
    location: "Ulhasnagar",
    price: "₹64 L",
    bhk: "3 BHK",
    baths: "3 Baths",
    area: "980 sq.ft.",
    image:
      "https://images.unsplash.com/photo-1600573472592-401b489a3cdc?auto=format&fit=crop&w=900&q=80",
    tag: "Ready to move",
    category: "3 BHK",
  },
  {
    id: 6,
    title: "Metro Business Hub",
    location: "Kalyan Junction",
    price: "₹45 L",
    bhk: "Commercial",
    baths: "2 Washrooms",
    area: "550 sq.ft.",
    image:
      "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=900&q=80",
    tag: "High return",
    category: "Commercial",
  },
];

const filters = ["All", "1 BHK", "2 BHK", "3 BHK", "Commercial"] as const;

export function Properties() {
  const [active, setActive] = useState<(typeof filters)[number]>("All");
  const [saved, setSaved] = useState<number[]>([]);

  const visible =
    active === "All"
      ? properties
      : properties.filter((property) => property.category === active);

  const toggleSaved = (id: number) => {
    setSaved((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  return (
    <section id="properties" className="relative scroll-mt-24 py-20 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <Reveal>
            <SectionLabel>Featured listings</SectionLabel>
            <h2 className="mt-4 max-w-xl text-[clamp(2.2rem,4.6vw,3.8rem)] font-medium leading-[1.02] tracking-[-0.04em]">
              Homes worth{" "}
              <span className="font-display font-normal italic text-forest">
                coming back
              </span>{" "}
              to.
            </h2>
          </Reveal>
          <Reveal delay={0.1} className="flex flex-col items-start gap-4 sm:flex-row sm:items-center lg:pb-2">
            <p className="max-w-[260px] text-sm leading-relaxed text-ink/50">
              A considered selection across Mumbai&apos;s fastest-growing
              suburbs.
            </p>
            <a
              href="#contact"
              className="group inline-flex items-center gap-2 text-sm font-semibold text-forest"
            >
              Request full list
              <span className="grid size-8 place-items-center rounded-full border border-forest/20 transition-colors group-hover:bg-forest group-hover:text-cream">
                <ArrowUpRight className="size-3.5" />
              </span>
            </a>
          </Reveal>
        </div>

        <Reveal delay={0.15}>
          <div className="-mx-5 mt-9 flex gap-2 overflow-x-auto px-5 pb-1 [scrollbar-width:none] sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0 [&::-webkit-scrollbar]:hidden">
            {filters.map((filter) => (
              <button
                key={filter}
                type="button"
                onClick={() => setActive(filter)}
                className={cn(
                  "relative shrink-0 rounded-full px-5 py-2.5 text-[0.78rem] font-semibold transition-colors duration-300",
                  active === filter ? "text-cream" : "text-ink/55 hover:text-forest"
                )}
              >
                {active === filter && (
                  <motion.span
                    layoutId="property-filter"
                    className="absolute inset-0 rounded-full bg-forest"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                  />
                )}
                <span className="relative z-10">{filter}</span>
              </button>
            ))}
          </div>
        </Reveal>

        <motion.div layout className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {visible.map((property, index) => (
              <motion.article
                layout
                key={property.id}
                initial={{ opacity: 0, scale: 0.96, y: 16 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{
                  duration: 0.45,
                  delay: index * 0.04,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="group relative flex flex-col overflow-hidden rounded-[1.7rem] border border-forest/10 bg-white/70 p-2.5 transition-colors duration-500 hover:border-forest/25"
              >
                <div className="relative aspect-[4/3] overflow-hidden rounded-[1.25rem] bg-sand">
                  <img
                    src={property.image}
                    alt={`${property.title} in ${property.location}`}
                    loading="lazy"
                    className="size-full object-cover transition-transform duration-[1100ms] ease-out group-hover:scale-[1.06]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-ink/40 via-transparent to-transparent opacity-70" />

                  <span className="absolute left-3 top-3 rounded-full bg-cream/90 px-3 py-1.5 text-[0.6rem] font-bold uppercase tracking-[0.14em] text-forest backdrop-blur">
                    {property.tag}
                  </span>

                  <button
                    type="button"
                    onClick={() => toggleSaved(property.id)}
                    aria-label={
                      saved.includes(property.id)
                        ? `Remove ${property.title} from shortlist`
                        : `Add ${property.title} to shortlist`
                    }
                    className="absolute right-3 top-3 grid size-9 place-items-center rounded-full bg-cream/85 text-forest backdrop-blur transition-all duration-300 hover:scale-105 hover:bg-cream"
                  >
                    <Heart
                      className={cn(
                        "size-4 transition-colors",
                        saved.includes(property.id) && "fill-forest"
                      )}
                    />
                  </button>

                  <div className="absolute inset-x-3 bottom-3 flex translate-y-3 items-center justify-between rounded-2xl bg-cream/95 px-4 py-2.5 opacity-0 backdrop-blur transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
                    <span className="text-[0.7rem] font-bold uppercase tracking-[0.14em] text-forest">
                      Enquire now
                    </span>
                    <ArrowUpRight className="size-4 text-forest" />
                  </div>
                </div>

                <div className="flex flex-1 flex-col px-2.5 pb-3 pt-4">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <h3 className="text-[1.05rem] font-bold tracking-[-0.02em]">
                        {property.title}
                      </h3>
                      <p className="mt-1 flex items-center gap-1 text-[0.72rem] text-ink/50">
                        <MapPin className="size-3" />
                        {property.location}
                      </p>
                    </div>
                    <div className="shrink-0 text-right">
                      <p className="font-display text-[1.55rem] leading-none text-forest">
                        {property.price}
                      </p>
                      <p className="mt-1 text-[0.55rem] uppercase tracking-[0.14em] text-ink/40">
                        onwards
                      </p>
                    </div>
                  </div>

                  <div className="mt-4 flex items-center gap-4 border-t border-forest/10 pt-3.5 text-[0.7rem] text-ink/55">
                    <span className="flex items-center gap-1.5">
                      <BedDouble className="size-3.5 text-fern" strokeWidth={1.7} />
                      {property.bhk}
                    </span>
                    <span className="flex items-center gap-1.5">
                      <Bath className="size-3.5 text-fern" strokeWidth={1.7} />
                      {property.baths}
                    </span>
                    <span className="flex items-center gap-1.5">
                      <Maximize className="size-3.5 text-fern" strokeWidth={1.7} />
                      {property.area}
                    </span>
                  </div>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>

        <Reveal className="mt-10 flex flex-col items-center justify-between gap-4 rounded-2xl border border-dashed border-forest/20 px-6 py-5 text-center sm:flex-row sm:text-left">
          <p className="text-sm text-ink/55">
            Can&apos;t find the right fit?{" "}
            <span className="font-semibold text-ink">
              Tell us what you need — we&apos;ll source it.
            </span>
          </p>
          <a
            href="#contact"
            className="group inline-flex items-center gap-2 rounded-full bg-forest px-5 py-2.5 text-xs font-semibold text-cream transition-colors hover:bg-fern"
          >
            Send your requirement
            <ArrowUpRight className="size-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>
        </Reveal>
      </div>
    </section>
  );
}
