"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  House,
  MapPin,
  Search,
  Star,
  Wallet,
} from "lucide-react";

const container = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.11, delayChildren: 0.15 },
  },
};

const item = {
  hidden: { opacity: 0, y: 26 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.9, ease: [0.22, 1, 0.36, 1] as const },
  },
};

export function Hero() {
  const { scrollY } = useScroll();
  const imageY = useTransform(scrollY, [0, 700], [0, 70]);

  return (
    <section id="top" className="relative overflow-hidden pb-14 pt-28 sm:pt-32 lg:pb-20 lg:pt-36">
      <div className="pointer-events-none absolute -left-40 top-20 size-[520px] rounded-full bg-[#e6ecdc]/70 blur-3xl" />
      <div className="pointer-events-none absolute -right-24 top-0 size-[420px] rounded-full bg-[#eadfc9]/60 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-5 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-[1.02fr_0.98fr] lg:gap-10">
          <motion.div variants={container} initial="hidden" animate="show">
            <motion.div variants={item}>
              <span className="inline-flex items-center gap-2.5 rounded-full border border-forest/15 bg-white/50 px-4 py-2 text-[0.75rem] font-semibold uppercase tracking-[0.2em] text-forest/80 backdrop-blur">
                <span className="pulse-ring relative grid size-1.5 place-items-center rounded-full bg-fern" />
                Real estate channel partners · Mumbai
              </span>
            </motion.div>

            <motion.h1
              variants={item}
              className="mt-6 text-[clamp(2.7rem,6.2vw,5.2rem)] font-medium leading-[0.98] tracking-[-0.045em] text-ink"
            >
              Find a place
              <br />
              you&apos;ll love to
              <br />
              <span className="font-display font-normal italic tracking-[-0.02em] text-forest">
                come home to.
              </span>
            </motion.h1>

            <motion.p
              variants={item}
              className="mt-6 max-w-lg text-[1.05rem] leading-relaxed text-ink/60 sm:text-lg"
            >
              Handpicked homes and smart investments across Ambernath, Badlapur,
              Kalyan and Ulhasnagar — guided by a team that knows every street.
            </motion.p>

            <motion.div variants={item} className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href="#properties"
                className="group inline-flex items-center gap-2.5 rounded-full bg-forest px-6 py-3.5 text-base font-semibold text-cream transition-all duration-300 hover:bg-fern hover:shadow-xl hover:shadow-forest/20"
              >
                Explore properties
                <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
              </a>
              <a
                href="#contact"
                className="group inline-flex items-center gap-2.5 rounded-full border border-forest/20 px-6 py-3.5 text-base font-semibold text-forest transition-all duration-300 hover:border-forest hover:bg-white/60"
              >
                Talk to an expert
                <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            </motion.div>

            <motion.div variants={item} className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-4">
              <div className="flex items-center gap-3">
                <div className="flex -space-x-2.5">
                  {[
                    { initials: "AK", tone: "bg-[#dbe7d5] text-[#2f5c43]" },
                    { initials: "SP", tone: "bg-[#efe0c9] text-[#7a5a2e]" },
                    { initials: "RN", tone: "bg-[#dfe2ee] text-[#414c6b]" },
                  ].map((avatar) => (
                    <span
                      key={avatar.initials}
                      className={`grid size-9 place-items-center rounded-full border-2 border-cream text-[0.6rem] font-bold ${avatar.tone}`}
                    >
                      {avatar.initials}
                    </span>
                  ))}
                  <span className="grid size-9 place-items-center rounded-full border-2 border-cream bg-forest text-[0.55rem] font-bold text-cream">
                    250+
                  </span>
                </div>
                <div>
                  <div className="flex items-center gap-1 text-brass">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star key={i} className="size-3 fill-current" />
                    ))}
                    <span className="ml-1 text-[0.8rem] font-bold text-ink">4.9</span>
                  </div>
                  <p className="mt-0.5 text-[0.8rem] text-ink/50">
                    Families guided home since 2016
                  </p>
                </div>
              </div>
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.1, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="relative mx-auto w-full max-w-[540px] lg:max-w-none"
          >
            <div className="dotted-grid absolute -right-5 top-10 hidden h-40 w-40 opacity-60 sm:block" />
            <div className="absolute -left-5 -top-5 size-32 rounded-full border border-forest/10 sm:size-44" />

            <div className="relative h-[430px] overflow-hidden rounded-[2rem] bg-sand shadow-[0_40px_80px_-40px_rgba(15,31,24,0.45)] sm:h-[520px] lg:h-[590px]">
              <motion.img
                style={{ y: imageY }}
                src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80"
                alt="Modern residence with landscaped entrance"
                className="absolute inset-0 size-full scale-110 object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink/65 via-ink/5 to-transparent" />

              <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-4 sm:p-6">
                <div className="w-[210px] rounded-2xl border border-white/20 bg-cream/90 p-3 shadow-xl backdrop-blur-md sm:w-[250px]">
                  <div className="flex gap-3">
                    <img
                      src="https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=200&q=70"
                      alt="Bright apartment interior"
                      className="size-14 shrink-0 rounded-xl object-cover sm:size-16"
                    />
                    <div className="min-w-0">
                      <p className="text-[0.65rem] font-bold uppercase tracking-[0.18em] text-fern">
                        Just listed
                      </p>
                      <p className="mt-1 truncate text-[0.9rem] font-semibold text-ink">
                        2 BHK · Ambernath
                      </p>
                      <p className="mt-0.5 text-[0.8rem] text-ink/50">₹42 L onwards</p>
                    </div>
                  </div>
                </div>

                <a
                  href="#properties"
                  className="grid size-11 shrink-0 place-items-center rounded-full bg-cream text-forest transition-transform duration-300 hover:scale-105"
                  aria-label="View listed properties"
                >
                  <ArrowUpRight className="size-5" />
                </a>
              </div>
            </div>

            <div className="absolute -right-3 -top-6 grid size-[92px] place-items-center rounded-full bg-forest text-cream shadow-xl sm:-right-5 sm:size-[112px]">
              <svg
                viewBox="0 0 100 100"
                className="absolute inset-0 size-full animate-spin-slow"
                aria-hidden="true"
              >
                <defs>
                  <path
                    id="badge-circle"
                    d="M 50,50 m -36,0 a 36,36 0 1,1 72,0 a 36,36 0 1,1 -72,0"
                  />
                </defs>
                <text className="fill-cream/75 text-[7px] font-semibold uppercase tracking-[0.24em]">
                  <textPath href="#badge-circle">
                    RS Properties · Est. 2016 · Mumbai ·
                  </textPath>
                </text>
              </svg>
              <House className="size-6 text-brass" strokeWidth={1.5} />
            </div>

            <div className="absolute -left-3 top-1/2 hidden -translate-y-1/2 rounded-2xl border border-forest/10 bg-cream/90 px-4 py-3 shadow-lg backdrop-blur-md sm:block">
              <p className="font-display text-2xl leading-none text-forest">9+</p>
              <p className="mt-1 text-[0.65rem] font-semibold uppercase tracking-[0.16em] text-ink/50">
                Years of
                <br />
                local expertise
              </p>
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="relative z-10 mt-12 rounded-[1.5rem] border border-forest/10 bg-white/80 p-2.5 shadow-[0_24px_60px_-32px_rgba(15,31,24,0.35)] backdrop-blur-xl sm:mt-14 lg:mt-16"
        >
          <form
            action="#properties"
            className="grid grid-cols-1 divide-y divide-forest/10 sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-[1.15fr_1fr_1fr_auto] lg:divide-x"
          >
            <label className="group flex items-center gap-3 px-4 py-3.5 sm:py-4">
              <MapPin className="size-4 shrink-0 text-fern" strokeWidth={1.7} />
              <span className="min-w-0 flex-1">
                <span className="block text-[0.65rem] font-bold uppercase tracking-[0.18em] text-ink/40">
                  Location
                </span>
                <select
                  name="location"
                  className="mt-0.5 w-full cursor-pointer appearance-none bg-transparent text-[0.92rem] font-semibold text-ink outline-none"
                  defaultValue="All localities"
                >
                  <option>All localities</option>
                  <option>Ambernath</option>
                  <option>Badlapur</option>
                  <option>Kalyan</option>
                  <option>Ulhasnagar</option>
                </select>
              </span>
            </label>

            <label className="group flex items-center gap-3 px-4 py-3.5 sm:py-4">
              <House className="size-4 shrink-0 text-fern" strokeWidth={1.7} />
              <span className="min-w-0 flex-1">
                <span className="block text-[0.65rem] font-bold uppercase tracking-[0.18em] text-ink/40">
                  Property type
                </span>
                <select
                  name="type"
                  className="mt-0.5 w-full cursor-pointer appearance-none bg-transparent text-[0.92rem] font-semibold text-ink outline-none"
                  defaultValue="All types"
                >
                  <option>All types</option>
                  <option>1 BHK</option>
                  <option>2 BHK</option>
                  <option>3 BHK</option>
                  <option>Commercial</option>
                </select>
              </span>
            </label>

            <label className="group flex items-center gap-3 px-4 py-3.5 sm:py-4">
              <Wallet className="size-4 shrink-0 text-fern" strokeWidth={1.7} />
              <span className="min-w-0 flex-1">
                <span className="block text-[0.65rem] font-bold uppercase tracking-[0.18em] text-ink/40">
                  Budget
                </span>
                <select
                  name="budget"
                  className="mt-0.5 w-full cursor-pointer appearance-none bg-transparent text-[0.92rem] font-semibold text-ink outline-none"
                  defaultValue="Any budget"
                >
                  <option>Any budget</option>
                  <option>Under ₹30 L</option>
                  <option>₹30 L – ₹50 L</option>
                  <option>₹50 L – ₹1 Cr</option>
                  <option>₹1 Cr +</option>
                </select>
              </span>
            </label>

            <div className="p-1.5 sm:col-span-2 lg:col-span-1">
              <a
                href="#properties"
                className="flex h-full w-full items-center justify-center gap-2 rounded-[1.1rem] bg-forest px-7 py-4 text-base font-semibold text-cream transition-colors duration-300 hover:bg-fern"
              >
                <Search className="size-4" />
                Search
              </a>
            </div>
          </form>
        </motion.div>
      </div>
    </section>
  );
}
