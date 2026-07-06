"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { navSections } from "@/lib/data";

export default function Navbar() {
  const [activeSection, setActiveSection] = useState("hero");
  const [hoveredSection, setHoveredSection] = useState<string | null>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { threshold: 0.3, rootMargin: "-20% 0px -20% 0px" }
    );

    navSections.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <motion.nav
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: 1.5, duration: 0.6 }}
      className="fixed right-4 md:right-6 top-1/2 -translate-y-1/2 z-50 flex flex-col gap-3"
      aria-label="Section navigation"
    >
      {navSections.map(({ id, label, emoji }) => (
        <div
          key={id}
          className="relative flex items-center justify-end"
          onMouseEnter={() => setHoveredSection(id)}
          onMouseLeave={() => setHoveredSection(null)}
        >
          <AnimatePresence>
            {hoveredSection === id && (
              <motion.span
                initial={{ opacity: 0, x: 8, scale: 0.8 }}
                animate={{ opacity: 1, x: 0, scale: 1 }}
                exit={{ opacity: 0, x: 8, scale: 0.8 }}
                transition={{ duration: 0.2 }}
                className="absolute right-8 whitespace-nowrap text-xs font-[family-name:var(--font-heading)] font-medium bg-cream-light/90 backdrop-blur-sm text-ink-light px-3 py-1.5 rounded-full shadow-sm border border-parchment/50"
              >
                {emoji} {label}
              </motion.span>
            )}
          </AnimatePresence>
          <button
            onClick={() => scrollTo(id)}
            aria-label={`Navigate to ${label}`}
            className="group relative cursor-pointer"
          >
            <motion.div
              className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${
                activeSection === id
                  ? "bg-gold scale-125 shadow-[0_0_8px_rgba(201,169,110,0.5)]"
                  : "bg-ink-muted/30 group-hover:bg-dusty-pink group-hover:scale-110"
              }`}
              whileHover={{ scale: 1.3 }}
              whileTap={{ scale: 0.9 }}
            />
          </button>
        </div>
      ))}
    </motion.nav>
  );
}
