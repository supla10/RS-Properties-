"use client";

import { useState } from "react";
import {
  ArrowUpRight,
  CheckCircle2,
  Facebook,
  Instagram,
  Mail,
  MapPin,
  Send,
  Youtube,
} from "lucide-react";
import { toast } from "sonner";
import { Reveal, SectionLabel } from "@/components/site/ui";

const socials = [
  {
    label: "YouTube",
    href: "https://www.youtube.com/@rs.propertiesmumbai",
    icon: Youtube,
  },
  {
    label: "Instagram",
    href: "https://www.instagram.com/rehan_.shk",
    icon: Instagram,
  },
  {
    label: "Facebook",
    href: "https://www.facebook.com/rs.propertiess",
    icon: Facebook,
  },
];

export function Contact() {
  const [sent, setSent] = useState(false);

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSent(true);
    toast.success("Request received", {
      description: "Our team will get back to you within one working day.",
    });
    event.currentTarget.reset();
    window.setTimeout(() => setSent(false), 5000);
  };

  return (
    <section id="contact" className="scroll-mt-24 pb-20 sm:pb-24 lg:pb-28">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <div className="relative overflow-hidden rounded-[2rem] bg-forest p-5 text-cream sm:p-8 lg:p-12">
          <div className="pointer-events-none absolute -right-24 -top-24 size-[380px] rounded-full bg-fern/25 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-32 -left-20 size-[360px] rounded-full bg-brass/10 blur-3xl" />
          <div className="pointer-events-none absolute right-10 top-8 hidden font-display text-[8rem] leading-none text-cream/[0.035] lg:block">
            RS
          </div>

          <div className="relative grid gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:gap-14">
            <div>
              <Reveal>
                <SectionLabel light>Let&apos;s talk</SectionLabel>
                <h2 className="mt-4 max-w-md text-[clamp(2rem,4.2vw,3.4rem)] font-medium leading-[1.04] tracking-[-0.04em]">
                  Tell us what{" "}
                  <span className="font-display font-normal italic text-brass">
                    home
                  </span>{" "}
                  looks like to you.
                </h2>
                <p className="mt-4 max-w-sm text-[0.9rem] leading-relaxed text-cream/55">
                  Share a few details and we&apos;ll send a shortlist that fits
                  — or simply call to talk it through. No obligation.
                </p>
              </Reveal>

              <Reveal delay={0.1} className="mt-8 space-y-4">
                <a
                  href="https://www.google.com/maps/search/?api=1&query=Master+Business+Centre+Kalyan+Badlapur+Road+Ambernath+West"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-start gap-3.5"
                >
                  <span className="mt-0.5 grid size-9 shrink-0 place-items-center rounded-full border border-cream/15 text-brass transition-colors group-hover:bg-brass group-hover:text-forest">
                    <MapPin className="size-4" strokeWidth={1.7} />
                  </span>
                  <span>
                    <span className="block text-[0.58rem] font-bold uppercase tracking-[0.18em] text-cream/40">
                      Office
                    </span>
                    <span className="mt-1 block max-w-xs text-[0.82rem] leading-relaxed text-cream/80">
                      Master Business Centre, Unit No. S-72, Second Floor, Kalyan
                      Badlapur Road, Ambernath (West)
                    </span>
                  </span>
                </a>

                <a
                  href="mailto:rs.propertiesmumbai05@gmail.com"
                  className="group flex items-start gap-3.5"
                >
                  <span className="mt-0.5 grid size-9 shrink-0 place-items-center rounded-full border border-cream/15 text-brass transition-colors group-hover:bg-brass group-hover:text-forest">
                    <Mail className="size-4" strokeWidth={1.7} />
                  </span>
                  <span>
                    <span className="block text-[0.58rem] font-bold uppercase tracking-[0.18em] text-cream/40">
                      Email
                    </span>
                    <span className="mt-1 block text-[0.82rem] text-cream/80 underline-offset-4 group-hover:underline">
                      rs.propertiesmumbai05@gmail.com
                    </span>
                  </span>
                </a>
              </Reveal>

              <Reveal delay={0.16} className="mt-7 flex items-center gap-2.5">
                {socials.map((social) => (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.label}
                    className="grid size-10 place-items-center rounded-full border border-cream/15 text-cream/70 transition-all duration-300 hover:border-brass hover:bg-brass hover:text-forest"
                  >
                    <social.icon className="size-4" />
                  </a>
                ))}
                <span className="ml-2 text-[0.62rem] uppercase tracking-[0.16em] text-cream/35">
                  Follow our work
                </span>
              </Reveal>

              <Reveal delay={0.2} className="mt-7">
                <div className="overflow-hidden rounded-2xl border border-cream/10">
                  <iframe
                    title="RS Properties office location in Ambernath West"
                    src="https://www.google.com/maps?q=Master%20Business%20Centre%2C%20Kalyan%20Badlapur%20Road%2C%20Ambernath%20West&output=embed"
                    className="h-[170px] w-full border-0 grayscale-[0.35] contrast-[1.05]"
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                  />
                </div>
              </Reveal>
            </div>

            <Reveal delay={0.12}>
              <div className="rounded-[1.6rem] bg-cream p-5 text-ink shadow-2xl shadow-ink/20 sm:p-7">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h3 className="text-[1.15rem] font-bold tracking-[-0.02em]">
                      Request a callback
                    </h3>
                    <p className="mt-1 text-[0.75rem] text-ink/50">
                      We reply within one working day.
                    </p>
                  </div>
                  <span className="grid size-9 shrink-0 place-items-center rounded-full bg-forest text-cream">
                    <Send className="size-4" />
                  </span>
                </div>

                <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                  <div className="grid gap-4 sm:grid-cols-2">
                    <label className="block">
                      <span className="mb-1.5 block text-[0.62rem] font-bold uppercase tracking-[0.16em] text-ink/45">
                        Your name
                      </span>
                      <input
                        required
                        name="name"
                        type="text"
                        autoComplete="name"
                        placeholder="Full name"
                        className="field"
                      />
                    </label>
                    <label className="block">
                      <span className="mb-1.5 block text-[0.62rem] font-bold uppercase tracking-[0.16em] text-ink/45">
                        Phone
                      </span>
                      <input
                        required
                        name="phone"
                        type="tel"
                        autoComplete="tel"
                        placeholder="+91 98XXX XXXXX"
                        className="field"
                      />
                    </label>
                  </div>

                  <label className="block">
                    <span className="mb-1.5 block text-[0.62rem] font-bold uppercase tracking-[0.16em] text-ink/45">
                      I&apos;m interested in
                    </span>
                    <select
                      name="interest"
                      defaultValue="2 BHK apartment"
                      className="field cursor-pointer appearance-none"
                    >
                      <option>1 BHK apartment</option>
                      <option>2 BHK apartment</option>
                      <option>3 BHK apartment</option>
                      <option>Commercial space</option>
                      <option>Investment advice</option>
                    </select>
                  </label>

                  <label className="block">
                    <span className="mb-1.5 block text-[0.62rem] font-bold uppercase tracking-[0.16em] text-ink/45">
                      Anything else? <span className="font-medium normal-case text-ink/30">(optional)</span>
                    </span>
                    <textarea
                      name="message"
                      rows={3}
                      placeholder="Preferred locality, budget, timeline..."
                      className="field resize-none"
                    />
                  </label>

                  <button
                    type="submit"
                    className="group flex w-full items-center justify-center gap-2 rounded-xl bg-forest px-5 py-3.5 text-sm font-semibold text-cream transition-all duration-300 hover:bg-fern hover:shadow-lg hover:shadow-forest/20"
                  >
                    {sent ? (
                      <>
                        Request sent
                        <CheckCircle2 className="size-4" />
                      </>
                    ) : (
                      <>
                        Send my requirement
                        <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </>
                    )}
                  </button>

                  <p className="text-center text-[0.65rem] leading-relaxed text-ink/35">
                    By submitting, you agree to be contacted about properties
                    matching your requirement.
                  </p>
                </form>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
