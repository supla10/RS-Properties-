"use client";

import { ArrowUpRight, MapPin } from "lucide-react";
import { Reveal, SectionLabel } from "@/components/site/ui";

const localities = [
  {
    name: "Ambernath",
    price: "From ₹28 L",
    projects: "12+ new projects",
    image:
      "https://images.unsplash.com/photo-1449844908441-8829872d2607?auto=format&fit=crop&w=800&q=80",
    note: "Our home ground",
  },
  {
    name: "Badlapur",
    price: "From ₹32 L",
    projects: "9+ new projects",
    image:
      "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?auto=format&fit=crop&w=800&q=80",
    note: "Green, growing, calm",
  },
  {
    name: "Kalyan",
    price: "From ₹45 L",
    projects: "15+ new projects",
    image:
      "https://images.unsplash.com/photo-1523217582562-09d0def993a6?auto=format&fit=crop&w=800&q=80",
    note: "Best connectivity",
  },
  {
    name: "Ulhasnagar",
    price: "From ₹35 L",
    projects: "7+ new projects",
    image:
      "https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?auto=format&fit=crop&w=800&q=80",
    note: "Value meets convenience",
  },
];

export function Localities() {
  return (
    <section
      id="localities"
      className="relative scroll-mt-24 overflow-hidden bg-forest py-20 text-cream sm:py-24 lg:py-28"
    >
      <div className="pointer-events-none absolute -left-40 top-0 size-[500px] rounded-full bg-fern/20 blur-3xl" />
      <div className="pointer-events-none absolute -right-20 bottom-0 size-[360px] rounded-full bg-brass/10 blur-3xl" />
      <div className="pointer-events-none absolute inset-x-0 top-6 select-none text-center font-display text-[18vw] leading-none text-cream/[0.025]">
        MUMBAI
      </div>

      <div className="relative mx-auto max-w-7xl px-5 lg:px-8">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <Reveal>
            <SectionLabel light>Where we work</SectionLabel>
            <h2 className="mt-4 max-w-xl text-[clamp(2.1rem,4.6vw,3.8rem)] font-medium leading-[1.02] tracking-[-0.04em]">
              Four suburbs.
              <br />
              One{" "}
              <span className="font-display font-normal italic text-brass">
                trusted guide.
              </span>
            </h2>
          </Reveal>
          <Reveal delay={0.1} className="max-w-sm lg:pb-2">
            <p className="text-sm leading-relaxed text-cream/55">
              We work where we live. That means real insight on pricing,
              connectivity, upcoming infrastructure and which projects actually
              deliver.
            </p>
            <a
              href="#contact"
              className="group mt-5 inline-flex items-center gap-2 text-sm font-semibold text-brass"
            >
              Ask about a locality
              <span className="grid size-8 place-items-center rounded-full border border-brass/30 transition-colors group-hover:bg-brass group-hover:text-forest">
                <ArrowUpRight className="size-3.5" />
              </span>
            </a>
          </Reveal>
        </div>

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5">
          {localities.map((locality, index) => (
            <Reveal
              key={locality.name}
              delay={index * 0.08}
              className={index % 2 === 1 ? "lg:mt-8" : ""}
            >
              <a
                href="#contact"
                className="group relative block h-[320px] overflow-hidden rounded-[1.6rem] bg-ink sm:h-[360px] lg:h-[400px]"
              >
                <img
                  src={locality.image}
                  alt={`Homes and streets in ${locality.name}`}
                  loading="lazy"
                  className="absolute inset-0 size-full object-cover opacity-85 transition-all duration-[1100ms] ease-out group-hover:scale-110 group-hover:opacity-100"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/25 to-transparent" />

                <span className="absolute right-4 top-4 rounded-full border border-cream/20 bg-ink/25 px-3 py-1.5 text-[0.55rem] font-semibold uppercase tracking-[0.16em] text-cream/80 backdrop-blur">
                  {locality.note}
                </span>

                <div className="absolute inset-x-0 bottom-0 p-5">
                  <div className="flex items-end justify-between gap-3">
                    <div>
                      <p className="flex items-center gap-1.5 text-[0.55rem] font-semibold uppercase tracking-[0.16em] text-cream/50">
                        <MapPin className="size-3 shrink-0" />
                        MMR · Maharashtra
                      </p>
                      <h3 className="mt-1.5 font-display text-[1.9rem] leading-none">
                        {locality.name}
                      </h3>
                      <p className="mt-2 text-[0.72rem] text-cream/60">
                        {locality.projects}
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="text-[0.8rem] font-bold text-brass">
                        {locality.price}
                      </p>
                      <span className="mt-2 grid size-9 place-items-center rounded-full border border-cream/20 text-cream transition-all duration-300 group-hover:border-brass group-hover:bg-brass group-hover:text-forest">
                        <ArrowUpRight className="size-4" />
                      </span>
                    </div>
                  </div>
                </div>
              </a>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-20 flex flex-col items-center justify-between gap-3 border-t border-cream/10 pt-6 text-center sm:flex-row sm:text-left">
          <p className="text-[0.72rem] uppercase tracking-[0.18em] text-cream/40">
            Ambernath · Badlapur · Kalyan · Ulhasnagar
          </p>
          <p className="text-[0.78rem] text-cream/55">
            Not sure which fits your budget?{" "}
            <a href="#contact" className="font-semibold text-brass underline-offset-4 hover:underline">
              We&apos;ll compare side by side.
            </a>
          </p>
        </Reveal>
      </div>
    </section>
  );
}
