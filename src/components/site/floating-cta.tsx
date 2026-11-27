"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, MessageCircle } from "lucide-react";
import { useEffect, useState } from "react";

export function FloatingCta() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const contact = document.getElementById("contact");
      const nearContact = contact
        ? contact.getBoundingClientRect().top < window.innerHeight * 0.85
        : false;
      setVisible(window.scrollY > 700 && !nearContact);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.a
          href="#contact"
          initial={{ opacity: 0, y: 20, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 20, scale: 0.95 }}
          transition={{ duration: 0.3, ease: "easeOut" }}
          className="group fixed bottom-5 right-4 z-40 flex items-center gap-2.5 rounded-full bg-forest py-3 pl-4 pr-5 text-[0.78rem] font-semibold text-cream shadow-[0_16px_40px_-12px_rgba(14,59,44,0.6)] sm:bottom-7 sm:right-7"
        >
          <span className="relative grid size-5 place-items-center">
            <span className="pulse-ring absolute inset-0 rounded-full bg-brass/60" />
            <MessageCircle className="relative size-4 text-brass" />
          </span>
          Book a site visit
          <ArrowUpRight className="size-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </motion.a>
      )}
    </AnimatePresence>
  );
}
