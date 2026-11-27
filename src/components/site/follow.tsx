"use client";

import {
  ArrowUpRight,
  Facebook,
  Instagram,
  Play,
  Youtube,
} from "lucide-react";
import { Reveal, SectionLabel } from "@/components/site/ui";

const channels = [
  {
    platform: "YouTube",
    handle: "@rs.propertiesmumbai",
    detail: "Project walkthroughs & market updates",
    href: "https://www.youtube.com/@rs.propertiesmumbai",
    image:
      "https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=900&q=80",
    icon: Youtube,
    featured: true,
  },
  {
    platform: "Instagram",
    handle: "@rehan_.shk",
    detail: "636 followers · daily site stories",
    href: "https://www.instagram.com/rehan_.shk",
    image:
      "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=900&q=80",
    icon: Instagram,
  },
  {
    platform: "Facebook",
    handle: "rs.propertiess",
    detail: "804 likes · community updates",
    href: "https://www.facebook.com/rs.propertiess",
    image:
      "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=900&q=80",
    icon: Facebook,
  },
];

export function Follow() {
  return (
    <section className="relative py-20 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <Reveal>
            <SectionLabel>Follow the journey</SectionLabel>
            <h2 className="mt-4 max-w-xl text-[clamp(2.1rem,4.4vw,3.6rem)] font-medium leading-[1.03] tracking-[-0.04em]">
              More than listings —{" "}
              <span className="font-display font-normal italic text-forest">
                see for yourself.
              </span>
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="max-w-xs text-sm leading-relaxed text-ink/50 sm:text-right">
              Walkthroughs, neighbourhood tours and real handover moments — all
              on our channels.
            </p>
          </Reveal>
        </div>

        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-5">
          {channels.map((channel, index) => (
            <Reveal key={channel.platform} delay={index * 0.08}>
              <a
                href={channel.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative block h-[340px] overflow-hidden rounded-[1.7rem] bg-ink sm:h-[380px]"
              >
                <img
                  src={channel.image}
                  alt={`${channel.platform} content from RS Properties`}
                  loading="lazy"
                  className="absolute inset-0 size-full object-cover opacity-75 transition-all duration-[1100ms] ease-out group-hover:scale-110 group-hover:opacity-90"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/30 to-ink/10" />

                <div className="absolute inset-x-0 top-0 flex items-start justify-between p-5">
                  <span className="grid size-10 place-items-center rounded-full border border-cream/20 bg-ink/20 text-cream backdrop-blur">
                    <channel.icon className="size-4" />
                  </span>
                  <span className="grid size-9 place-items-center rounded-full border border-cream/20 text-cream/80 transition-all duration-300 group-hover:border-brass group-hover:bg-brass group-hover:text-forest">
                    <ArrowUpRight className="size-4" />
                  </span>
                </div>

                {channel.featured && (
                  <span className="absolute left-1/2 top-[42%] grid size-16 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border border-cream/30 bg-cream/15 text-cream backdrop-blur-md transition-transform duration-300 group-hover:scale-110">
                    <Play className="ml-0.5 size-6 fill-current" />
                  </span>
                )}

                <div className="absolute inset-x-0 bottom-0 p-5">
                  <p className="text-[0.6rem] font-bold uppercase tracking-[0.2em] text-brass">
                    {channel.platform}
                  </p>
                  <h3 className="mt-1.5 text-[1.05rem] font-bold text-cream">
                    {channel.handle}
                  </h3>
                  <p className="mt-1 text-[0.72rem] text-cream/55">
                    {channel.detail}
                  </p>
                </div>
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
