"use client";

import { motion } from "framer-motion";
import {
  ArrowUpRight,
  FileCheck2,
  Handshake,
  Landmark,
  ShieldCheck,
} from "lucide-react";
import { Counter, Reveal, SectionLabel } from "@/components/site/ui";

const features = [
  {
    icon: ShieldCheck,
    title: "Verified inventory",
    description: "Every listing checked on-site, with clear title and approvals.",
  },
  {
    icon: FileCheck2,
    title: "Paperwork, handled",
    description: "Agreements, registration and possession — end to end.",
  },
  {
    icon: Landmark,
    title: "Home-loan support",
    description: "Curated lender options with help at every approval step.",
  },
  {
    icon: Handshake,
    title: "Zero-pressure advice",
    description: "Straight answers and honest comparisons. You decide.",
  },
];

const stats = [
  { value: 9, suffix: "+", label: "Years in Mumbai real estate" },
  { value: 250, suffix: "+", label: "Families guided home" },
  { value: 40, suffix: "+", label: "Projects represented" },
  { value: 98, suffix: "%", label: "Clients who refer us" },
];

export function About() {
  return (
    <section id="about" className="relative scroll-mt-24 py-20 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
          <Reveal className="relative order-2 mx-auto w-full max-w-[540px] lg:order-1">
            <div className="relative overflow-hidden rounded-[2rem]">
              <img
                src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1000&q=80"
                alt="Warm, sunlit living room in a modern Mumbai apartment"
                loading="lazy"
                className="h-[380px] w-full object-cover sm:h-[480px] lg:h-[540px]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink/25 to-transparent" />
            </div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="absolute -bottom-6 -right-2 w-[210px] overflow-hidden rounded-[1.4rem] border-4 border-cream bg-sand shadow-2xl sm:right-6 sm:w-[240px]"
            >
              <img
                src="https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&w=500&q=80"
                alt="Keys being handed over to a new homeowner"
                loading="lazy"
                className="h-[140px] w-full object-cover"
              />
              <div className="flex items-center justify-between gap-2 bg-cream px-3.5 py-3">
                <div>
                  <p className="text-[0.55rem] font-bold uppercase tracking-[0.16em] text-fern">
                    Since 2016
                  </p>
                  <p className="mt-0.5 text-[0.75rem] font-semibold">
                    Keys, handed with care
                  </p>
                </div>
                <span className="grid size-8 shrink-0 place-items-center rounded-full bg-forest text-cream">
                  <ArrowUpRight className="size-3.5" />
                </span>
              </div>
            </motion.div>

            <div className="absolute -left-3 top-6 hidden rounded-2xl border border-forest/10 bg-cream/90 px-4 py-3 shadow-lg backdrop-blur sm:block">
              <p className="text-[0.55rem] font-bold uppercase tracking-[0.16em] text-ink/45">
                Site visits
              </p>
              <p className="mt-1 text-sm font-bold text-forest">7 days a week</p>
            </div>
          </Reveal>

          <div className="order-1 lg:order-2">
            <Reveal>
              <SectionLabel>The RS difference</SectionLabel>
              <h2 className="mt-4 text-[clamp(2.1rem,4.4vw,3.6rem)] font-medium leading-[1.03] tracking-[-0.04em]">
                Local knowledge.
                <br />
                Honest advice.{" "}
                <span className="font-display font-normal italic text-forest">
                  No shortcuts.
                </span>
              </h2>
              <p className="mt-5 max-w-lg text-[0.93rem] leading-relaxed text-ink/55">
                RS Properties is a channel partner built on relationships, not
                transactions. From your first site visit to the day you get the
                keys, you work with one team that knows Ambernath, Badlapur,
                Kalyan and Ulhasnagar street by street.
              </p>
            </Reveal>

            <div className="mt-8 grid gap-x-6 gap-y-7 sm:grid-cols-2">
              {features.map((feature, index) => (
                <Reveal key={feature.title} delay={0.06 * index}>
                  <div className="group">
                    <span className="grid size-10 place-items-center rounded-xl border border-forest/12 bg-white/60 text-fern transition-colors duration-300 group-hover:bg-forest group-hover:text-cream">
                      <feature.icon className="size-[18px]" strokeWidth={1.6} />
                    </span>
                    <h3 className="mt-3 text-[0.9rem] font-bold">{feature.title}</h3>
                    <p className="mt-1 text-[0.78rem] leading-relaxed text-ink/50">
                      {feature.description}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>

            <Reveal delay={0.2} className="mt-9">
              <a
                href="#contact"
                className="group inline-flex items-center gap-2.5 rounded-full bg-forest px-6 py-3.5 text-sm font-semibold text-cream transition-all duration-300 hover:bg-fern hover:shadow-lg hover:shadow-forest/20"
              >
                Meet the team
                <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            </Reveal>
          </div>
        </div>

        <Reveal className="mt-16 sm:mt-20">
          <div className="grid grid-cols-2 gap-px overflow-hidden rounded-[1.8rem] border border-forest/10 bg-forest/10 lg:grid-cols-4">
            {stats.map((stat) => (
              <div
                key={stat.label}
                className="bg-cream px-5 py-7 text-center sm:px-6 sm:py-8"
              >
                <p className="font-display text-[2.4rem] leading-none text-forest sm:text-[3rem]">
                  <Counter value={stat.value} suffix={stat.suffix} />
                </p>
                <p className="mx-auto mt-2 max-w-[150px] text-[0.65rem] font-semibold uppercase leading-relaxed tracking-[0.14em] text-ink/45">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
