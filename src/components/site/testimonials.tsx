"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, ArrowRight, Quote, Star } from "lucide-react";
import { useEffect, useState } from "react";
import { Reveal, SectionLabel } from "@/components/site/ui";

const testimonials = [
  {
    quote:
      "We were first-time buyers and honestly overwhelmed. The RS team shortlisted three homes that actually matched our budget — we closed on the second visit. No pressure, no hidden charges.",
    name: "Priya & Amit Kulkarni",
    location: "Ambernath West",
    detail: "Bought a 2 BHK",
    initials: "PK",
    tone: "bg-[#dbe7d5] text-[#2f5c43]",
  },
  {
    quote:
      "As an investor I've worked with many brokers. What stood out here was the paperwork discipline and honest rental projections. I've already referred two friends.",
    name: "Sohail Merchant",
    location: "Kalyan East",
    detail: "Invested in 2 units",
    initials: "SM",
    tone: "bg-[#efe0c9] text-[#7a5a2e]",
  },
  {
    quote:
      "They understood exactly what a family with two kids needs — school proximity, parking, safety. Even after possession, they helped with society formalities.",
    name: "Neha & Rohit Sharma",
    location: "Badlapur West",
    detail: "Bought a 3 BHK",
    initials: "NS",
    tone: "bg-[#dfe2ee] text-[#414c6b]",
  },
  {
    quote:
      "The commercial space they found for my clinic has been a game changer. Location, footfall, lease terms — everything was thought through.",
    name: "Dr. Anjali Patil",
    location: "Ulhasnagar",
    detail: "Leased commercial space",
    initials: "AP",
    tone: "bg-[#ecdde0] text-[#7a3f4c]",
  },
];

export function Testimonials() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const timer = setInterval(
      () => setIndex((prev) => (prev + 1) % testimonials.length),
      7000
    );
    return () => clearInterval(timer);
  }, [paused]);

  const active = testimonials[index];
  const go = (direction: number) =>
    setIndex(
      (prev) => (prev + direction + testimonials.length) % testimonials.length
    );

  return (
    <section className="relative overflow-hidden bg-sand/70 py-20 sm:py-24 lg:py-28">
      <div className="pointer-events-none absolute -right-32 top-10 size-[400px] rounded-full bg-white/40 blur-3xl" />
      <div className="relative mx-auto max-w-7xl px-5 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <div>
            <Reveal>
              <SectionLabel>Client stories</SectionLabel>
              <h2 className="mt-4 text-[clamp(2.1rem,4.4vw,3.6rem)] font-medium leading-[1.03] tracking-[-0.04em]">
                Trusted by families,
                <br />
                <span className="font-display font-normal italic text-forest">
                  not algorithms.
                </span>
              </h2>
            </Reveal>

            <Reveal delay={0.1} className="mt-8">
              <div className="flex items-center gap-4">
                <p className="font-display text-[3.5rem] leading-none text-forest">4.9</p>
                <div>
                  <div className="flex items-center gap-1 text-brass">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star key={i} className="size-3.5 fill-current" />
                    ))}
                  </div>
                  <p className="mt-1.5 text-[0.7rem] text-ink/50">
                    From 250+ families across MMR
                  </p>
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.16} className="mt-8 flex items-center gap-3">
              <button
                type="button"
                onClick={() => go(-1)}
                aria-label="Previous testimonial"
                className="grid size-11 place-items-center rounded-full border border-forest/20 text-forest transition-colors hover:bg-forest hover:text-cream"
              >
                <ArrowLeft className="size-4" />
              </button>
              <button
                type="button"
                onClick={() => go(1)}
                aria-label="Next testimonial"
                className="grid size-11 place-items-center rounded-full border border-forest/20 text-forest transition-colors hover:bg-forest hover:text-cream"
              >
                <ArrowRight className="size-4" />
              </button>
              <div className="ml-3 flex items-center gap-1.5">
                {testimonials.map((testimonial, i) => (
                  <button
                    key={testimonial.name}
                    type="button"
                    aria-label={`Show testimonial from ${testimonial.name}`}
                    onClick={() => setIndex(i)}
                    className={`h-1.5 rounded-full transition-all duration-500 ${
                      i === index ? "w-7 bg-forest" : "w-1.5 bg-forest/25"
                    }`}
                  />
                ))}
              </div>
            </Reveal>
          </div>

          <Reveal delay={0.12}>
            <div
              onMouseEnter={() => setPaused(true)}
              onMouseLeave={() => setPaused(false)}
              className="relative flex min-h-[340px] flex-col justify-between overflow-hidden rounded-[1.8rem] border border-forest/10 bg-cream p-6 shadow-[0_30px_70px_-45px_rgba(15,31,24,0.4)] sm:p-9"
            >
              <Quote className="absolute -right-2 -top-3 size-24 text-forest/[0.06]" />
              <AnimatePresence mode="wait">
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -14 }}
                  transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                >
                  <div className="flex items-center gap-1 text-brass">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star key={i} className="size-3.5 fill-current" />
                    ))}
                  </div>
                  <blockquote className="mt-5 font-display text-[1.45rem] leading-[1.35] tracking-[-0.01em] text-ink sm:text-[1.75rem]">
                    “{active.quote}”
                  </blockquote>
                </motion.div>
              </AnimatePresence>

              <div className="mt-8 flex items-center justify-between gap-4 border-t border-forest/10 pt-5">
                <div className="flex items-center gap-3">
                  <span
                    className={`grid size-11 place-items-center rounded-full text-[0.7rem] font-bold ${active.tone}`}
                  >
                    {active.initials}
                  </span>
                  <div>
                    <p className="text-[0.85rem] font-bold">{active.name}</p>
                    <p className="text-[0.68rem] text-ink/50">
                      {active.detail} · {active.location}
                    </p>
                  </div>
                </div>
                <span className="hidden text-[0.6rem] font-semibold uppercase tracking-[0.16em] text-ink/30 sm:block">
                  Verified client
                </span>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
