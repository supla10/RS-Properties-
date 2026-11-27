import { ArrowUp, Facebook, Instagram, Mail, Youtube } from "lucide-react";

const explore = [
  { label: "Properties", href: "#properties" },
  { label: "About us", href: "#about" },
  { label: "Localities", href: "#localities" },
  { label: "Our process", href: "#process" },
  { label: "Contact", href: "#contact" },
];

const areas = ["Ambernath", "Badlapur", "Kalyan", "Ulhasnagar"];

export function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-forest/10 bg-cream pt-14">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr_1.2fr]">
          <div>
            <a href="#top" className="flex items-center gap-2.5">
              <span className="grid size-10 place-items-center rounded-xl bg-forest font-display text-xl italic leading-none text-cream">
                RS
              </span>
              <span className="leading-tight">
                <span className="block text-[0.8rem] font-extrabold tracking-[0.18em]">
                  RS PROPERTIES
                </span>
                <span className="block text-[0.55rem] uppercase tracking-[0.24em] text-forest/50">
                  Real Estate · Mumbai
                </span>
              </span>
            </a>
            <p className="mt-5 max-w-xs text-[0.8rem] leading-relaxed text-ink/50">
              Handpicked homes and honest guidance across Mumbai&apos;s
              fastest-growing suburbs. Your address, our responsibility.
            </p>
            <a
              href="mailto:rs.propertiesmumbai05@gmail.com"
              className="mt-4 inline-flex items-center gap-2 text-[0.78rem] font-semibold text-forest underline-offset-4 hover:underline"
            >
              <Mail className="size-3.5" />
              rs.propertiesmumbai05@gmail.com
            </a>
          </div>

          <div>
            <p className="text-[0.6rem] font-bold uppercase tracking-[0.2em] text-ink/35">
              Explore
            </p>
            <ul className="mt-4 space-y-2.5">
              {explore.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-[0.8rem] text-ink/60 transition-colors hover:text-forest"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="text-[0.6rem] font-bold uppercase tracking-[0.2em] text-ink/35">
              Localities
            </p>
            <ul className="mt-4 space-y-2.5">
              {areas.map((area) => (
                <li key={area}>
                  <a
                    href="#localities"
                    className="text-[0.8rem] text-ink/60 transition-colors hover:text-forest"
                  >
                    {area}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="text-[0.6rem] font-bold uppercase tracking-[0.2em] text-ink/35">
              Visit us
            </p>
            <p className="mt-4 max-w-[230px] text-[0.78rem] leading-relaxed text-ink/55">
              Master Business Centre, Unit No. S-72, Second Floor, Kalyan
              Badlapur Road, Ambernath (West)
            </p>
            <div className="mt-4 flex items-center gap-2">
              {[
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
              ].map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  className="grid size-8 place-items-center rounded-full border border-forest/15 text-forest/60 transition-colors hover:border-forest hover:bg-forest hover:text-cream"
                >
                  <social.icon className="size-3.5" />
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-12 select-none overflow-hidden">
          <p className="text-outline whitespace-nowrap font-display text-[clamp(3.4rem,12vw,9.5rem)] leading-[0.78] tracking-[-0.03em]">
            RS PROPERTIES
          </p>
        </div>

        <div className="mt-8 flex flex-col items-start justify-between gap-3 border-t border-forest/10 py-5 text-[0.65rem] text-ink/35 sm:flex-row sm:items-center">
          <p>© 2026 RS Properties. All rights reserved.</p>
          <div className="flex items-center gap-5">
            <p>Real Estate Channel Partners · Ambernath, Mumbai</p>
            <a
              href="#top"
              aria-label="Back to top"
              className="grid size-8 place-items-center rounded-full border border-forest/15 text-forest/60 transition-colors hover:bg-forest hover:text-cream"
            >
              <ArrowUp className="size-3.5" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
