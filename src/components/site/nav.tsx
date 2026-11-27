"use client";

import { AnimatePresence, motion, useScroll, useSpring } from "framer-motion";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { useEffect, useState } from "react";

const links = [
  { label: "Properties", href: "#properties" },
  { label: "About", href: "#about" },
  { label: "Localities", href: "#localities" },
  { label: "Process", href: "#process" },
  { label: "Contact", href: "#contact" },
];

export function Nav() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 30,
    restDelta: 0.001,
  });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <motion.div
        style={{ scaleX: progress }}
        className="fixed inset-x-0 top-0 z-[70] h-[2px] origin-left bg-brass"
      />
      <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-5 sm:pt-4">
        <div
          className={`relative mx-auto flex max-w-7xl items-center justify-between rounded-full border px-4 py-2.5 transition-all duration-500 sm:px-5 ${
            scrolled
              ? "border-forest/10 bg-cream/90 shadow-[0_12px_40px_-18px_rgba(15,31,24,0.35)] backdrop-blur-xl"
              : "border-transparent bg-cream/55 backdrop-blur-md"
          }`}
        >
          <a href="#top" className="group flex items-center gap-2.5">
            <span className="grid size-9 place-items-center rounded-xl bg-forest font-display text-lg italic leading-none text-cream transition-transform duration-300 group-hover:-rotate-6 sm:size-10 sm:text-xl">
              RS
            </span>
            <span className="leading-tight">
              <span className="block text-[0.72rem] font-extrabold tracking-[0.18em] sm:text-[0.8rem]">
                RS PROPERTIES
              </span>
              <span className="block text-[0.5rem] uppercase tracking-[0.24em] text-forest/50 sm:text-[0.55rem]">
                Real Estate · Mumbai
              </span>
            </span>
          </a>

          <nav className="hidden items-center gap-7 lg:flex">
            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="relative text-[0.8rem] font-medium text-ink/70 transition-colors hover:text-forest after:absolute after:-bottom-1.5 after:left-0 after:h-px after:w-0 after:bg-forest after:transition-all after:duration-300 hover:after:w-full"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <a
              href="#contact"
              className="group hidden items-center gap-2 rounded-full bg-forest px-5 py-2.5 text-[0.75rem] font-semibold text-cream transition-all duration-300 hover:bg-fern hover:shadow-lg hover:shadow-forest/20 sm:inline-flex"
            >
              Book a site visit
              <ArrowUpRight className="size-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
            <button
              type="button"
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              onClick={() => setOpen((v) => !v)}
              className="grid size-9 place-items-center rounded-full border border-forest/15 text-forest transition-colors hover:bg-forest hover:text-cream lg:hidden"
            >
              {open ? <X className="size-4" /> : <Menu className="size-4" />}
            </button>
          </div>

          <AnimatePresence>
            {open && (
              <motion.div
                initial={{ opacity: 0, y: -10, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -10, scale: 0.98 }}
                transition={{ duration: 0.25, ease: "easeOut" }}
                className="absolute inset-x-0 top-[calc(100%+10px)] origin-top overflow-hidden rounded-3xl border border-forest/10 bg-cream p-3 shadow-2xl shadow-forest/10 lg:hidden"
              >
                <div className="flex flex-col">
                  {links.map((link, i) => (
                    <motion.a
                      key={link.href}
                      href={link.href}
                      onClick={() => setOpen(false)}
                      initial={{ opacity: 0, x: -8 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.04 * i }}
                      className="flex items-center justify-between rounded-2xl px-4 py-3.5 text-sm font-medium text-ink/80 transition-colors hover:bg-sand/60 hover:text-forest"
                    >
                      {link.label}
                      <ArrowUpRight className="size-4 text-forest/40" />
                    </motion.a>
                  ))}
                  <a
                    href="#contact"
                    onClick={() => setOpen(false)}
                    className="mt-2 flex items-center justify-center gap-2 rounded-2xl bg-forest px-4 py-3.5 text-sm font-semibold text-cream"
                  >
                    Book a site visit
                    <ArrowUpRight className="size-4" />
                  </a>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </header>
    </>
  );
}
