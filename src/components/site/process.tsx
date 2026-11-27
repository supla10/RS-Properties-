"use client";

import { ArrowUpRight } from "lucide-react";
import { Reveal, SectionLabel } from "@/components/site/ui";

const steps = [
  {
    number: "01",
    title: "Share your brief",
    description:
      "Tell us your budget, preferred locality and timeline. A quick call is enough to get started.",
  },
  {
    number: "02",
    title: "Curated shortlist",
    description:
      "We shortlist only the projects that genuinely match — no spam listings, no wasted site visits.",
  },
  {
    number: "03",
    title: "Site visits, together",
    description:
      "Walk through your options with us. Compare pricing, approvals, connectivity and livability.",
  },
  {
    number: "04",
    title: "Keys & beyond",
    description:
      "Home loan, agreement, registration and possession. We stay with you until the day you move in.",
  },
];

export function Process() {
  return (
    <section id="process" className="relative scroll-mt-24 py-20 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <Reveal>
              <SectionLabel>How it works</SectionLabel>
              <h2 className="mt-4 text-[clamp(2.1rem,4.4vw,3.6rem)] font-medium leading-[1.03] tracking-[-0.04em]">
                From first call
                <br />
                to{" "}
                <span className="font-display font-normal italic text-forest">
                  final key.
                </span>
              </h2>
              <p className="mt-5 max-w-sm text-[0.93rem] leading-relaxed text-ink/55">
                Buying a home should feel exciting, not exhausting. Our process
                is simple, transparent and built around your pace.
              </p>
            </Reveal>

            <Reveal delay={0.12} className="mt-8">
              <div className="relative overflow-hidden rounded-[1.6rem] border border-forest/10 bg-white/60 p-6">
                <div className="absolute -right-6 -top-8 font-display text-[7rem] leading-none text-forest/[0.06]">
                  3
                </div>
                <p className="text-[0.6rem] font-bold uppercase tracking-[0.2em] text-fern">
                  The average
                </p>
                <p className="mt-2 max-w-[220px] font-display text-[1.7rem] leading-tight text-forest">
                  Site visits it takes to find the one.
                </p>
                <p className="mt-3 text-[0.75rem] leading-relaxed text-ink/50">
                  Because we only show you homes that fit your brief.
                </p>
              </div>
            </Reveal>

            <Reveal delay={0.18} className="mt-6">
              <a
                href="#contact"
                className="group inline-flex items-center gap-2.5 rounded-full bg-forest px-6 py-3.5 text-sm font-semibold text-cream transition-all duration-300 hover:bg-fern"
              >
                Start with a call
                <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            </Reveal>
          </div>

          <div>
            {steps.map((step, index) => (
              <Reveal key={step.number} delay={index * 0.06}>
                <div className="group grid grid-cols-[auto_1fr_auto] items-start gap-4 border-t border-forest/12 py-6 transition-colors duration-300 last:border-b hover:border-forest/30 sm:gap-6 sm:py-8">
                  <span className="font-display text-[1.5rem] leading-none text-forest/25 transition-colors duration-300 group-hover:text-forest sm:text-[2rem]">
                    {step.number}
                  </span>
                  <div>
                    <h3 className="text-[1rem] font-bold tracking-[-0.01em] sm:text-[1.15rem]">
                      {step.title}
                    </h3>
                    <p className="mt-1.5 max-w-md text-[0.82rem] leading-relaxed text-ink/50 sm:text-[0.87rem]">
                      {step.description}
                    </p>
                  </div>
                  <span className="mt-1 grid size-8 place-items-center rounded-full border border-forest/15 text-forest/50 transition-all duration-300 group-hover:border-forest group-hover:bg-forest group-hover:text-cream sm:size-10">
                    <ArrowUpRight className="size-4" />
                  </span>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
