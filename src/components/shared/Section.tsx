"use client";

import { motion, useInView } from "framer-motion";
import { useRef, type ReactNode } from "react";

interface SectionProps {
  id: string;
  children: ReactNode;
  className?: string;
  bg?: string;
}

export default function Section({ id, children, className = "", bg = "bg-cream" }: SectionProps) {
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section
      id={id}
      ref={ref}
      className={`relative min-h-screen py-20 md:py-28 px-6 md:px-12 lg:px-20 ${bg} ${className}`}
    >
      <motion.div
        initial={{ opacity: 0 }}
        animate={isInView ? { opacity: 1 } : { opacity: 0 }}
        transition={{ duration: 0.8 }}
        className="relative z-10 max-w-6xl mx-auto"
      >
        {children}
      </motion.div>
    </section>
  );
}
