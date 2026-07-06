"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { fadeInUp } from "@/lib/animations";
import Section from "@/components/shared/Section";

function SteamParticle({ delay }: { delay: number }) {
  return (
    <motion.div
      className="absolute w-3 h-3 bg-ink-muted/10 rounded-full"
      style={{ bottom: "100%", left: `${40 + Math.random() * 20}%` }}
      animate={{
        y: [0, -30, -60],
        x: [0, (Math.random() - 0.5) * 20],
        opacity: [0, 0.4, 0],
        scale: [0.5, 1, 1.5],
      }}
      transition={{
        duration: 2.5,
        repeat: Infinity,
        delay,
        ease: "easeOut",
      }}
    />
  );
}

export default function ResumeDesk() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <Section id="resume" className="paper-texture">
      <div ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="font-[family-name:var(--font-handwriting)] text-2xl text-ink-muted">
            my work desk 📋
          </span>
          <h2 className="font-[family-name:var(--font-heading)] text-4xl md:text-5xl font-bold text-ink mt-2">
            Resume
          </h2>
        </motion.div>

        {/* Desk Scene */}
        <motion.div
          variants={fadeInUp}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="max-w-2xl mx-auto"
        >
          {/* Desktop surface */}
          <div className="relative bg-gradient-to-b from-[#D4B896] to-[#C4A882] rounded-2xl p-8 md:p-12 shadow-xl">
            {/* Wood grain overlay */}
            <div className="absolute inset-0 rounded-2xl opacity-10 pointer-events-none"
              style={{
                backgroundImage: "repeating-linear-gradient(90deg, transparent, transparent 40px, rgba(0,0,0,0.03) 40px, rgba(0,0,0,0.03) 41px)"
              }}
            />

            <div className="relative flex flex-wrap items-end justify-center gap-6 md:gap-10">
              {/* Laptop */}
              <motion.div
                whileHover={{ y: -4 }}
                className="flex flex-col items-center"
              >
                <div className="w-24 md:w-32 h-16 md:h-20 bg-night-soft rounded-t-lg flex items-center justify-center border-2 border-ink-muted/20 shadow-inner">
                  <div className="w-20 md:w-28 h-12 md:h-16 bg-night rounded-sm flex items-center justify-center">
                    <motion.span
                      className="text-xs text-sage-muted font-mono"
                      animate={{ opacity: [0.5, 1, 0.5] }}
                      transition={{ duration: 2, repeat: Infinity }}
                    >
                      &lt;/&gt;
                    </motion.span>
                  </div>
                </div>
                <div className="w-28 md:w-36 h-1.5 bg-ink-muted/30 rounded-b-sm" />
                <span className="text-xs text-ink-muted mt-2 font-[family-name:var(--font-handwriting)] text-base">laptop</span>
              </motion.div>

              {/* Coffee Cup */}
              <motion.div
                whileHover={{ y: -4, rotate: -3 }}
                className="relative flex flex-col items-center"
              >
                <div className="relative">
                  <SteamParticle delay={0} />
                  <SteamParticle delay={0.8} />
                  <SteamParticle delay={1.6} />
                  <div className="w-10 h-12 bg-cream-light rounded-b-lg border-2 border-parchment shadow-md relative">
                    {/* Handle */}
                    <div className="absolute -right-3 top-2 w-3 h-5 rounded-r-full border-2 border-l-0 border-parchment" />
                    {/* Coffee */}
                    <div className="absolute inset-1 top-2 bg-[#8B6914] rounded-b-md opacity-80" />
                  </div>
                </div>
                <span className="text-xs text-ink-muted mt-2 font-[family-name:var(--font-handwriting)] text-base">coffee ☕</span>
              </motion.div>

              {/* Resume Paper - Main CTA */}
              <motion.a
                href="#"
                whileHover={{ y: -12, scale: 1.05, rotate: -2 }}
                whileTap={{ scale: 0.95 }}
                className="flex flex-col items-center cursor-pointer group"
              >
                <div className="relative">
                  {/* Glow effect */}
                  <motion.div
                    className="absolute inset-0 bg-gold/20 rounded-lg blur-xl"
                    animate={{ opacity: [0.3, 0.6, 0.3] }}
                    transition={{ duration: 3, repeat: Infinity }}
                  />
                  <div className="relative w-20 md:w-24 h-28 md:h-32 bg-white rounded-sm shadow-lg border border-parchment/50 p-2 flex flex-col group-hover:shadow-2xl transition-shadow">
                    {/* Resume content mockup */}
                    <div className="w-10 h-1.5 bg-ink-muted/30 rounded-full mb-2" />
                    <div className="w-full h-1 bg-ink-muted/15 rounded-full mb-1" />
                    <div className="w-4/5 h-1 bg-ink-muted/15 rounded-full mb-2" />
                    <div className="w-full h-1 bg-ink-muted/10 rounded-full mb-1" />
                    <div className="w-3/4 h-1 bg-ink-muted/10 rounded-full mb-1" />
                    <div className="w-full h-1 bg-ink-muted/10 rounded-full mb-2" />
                    <div className="w-2/3 h-1 bg-ink-muted/10 rounded-full mb-1" />
                    <div className="w-full h-1 bg-ink-muted/10 rounded-full" />
                    {/* Download icon */}
                    <div className="absolute bottom-2 right-2 text-gold opacity-0 group-hover:opacity-100 transition-opacity text-xs">
                      ↓
                    </div>
                  </div>
                </div>
                <span className="text-xs text-ink font-[family-name:var(--font-heading)] font-semibold mt-2 group-hover:text-gold transition-colors">
                  Download Resume
                </span>
                <span className="text-[10px] text-ink-muted font-[family-name:var(--font-handwriting)] text-sm">
                  click me! ✨
                </span>
              </motion.a>

              {/* Notebook */}
              <motion.div
                whileHover={{ y: -4, rotate: 2 }}
                className="flex flex-col items-center"
              >
                <div className="w-16 md:w-20 h-20 md:h-24 bg-biscuit rounded-sm shadow-md border border-parchment/50 relative">
                  {/* Spiral binding */}
                  <div className="absolute left-0 top-0 bottom-0 w-2 flex flex-col justify-evenly">
                    {[...Array(5)].map((_, i) => (
                      <div key={i} className="w-2 h-2 rounded-full border border-ink-muted/30 bg-cream" />
                    ))}
                  </div>
                  {/* Lines */}
                  <div className="pl-4 pr-2 pt-3 space-y-1.5">
                    {[...Array(6)].map((_, i) => (
                      <div key={i} className="h-px bg-ink-muted/10" />
                    ))}
                  </div>
                </div>
                <span className="text-xs text-ink-muted mt-2 font-[family-name:var(--font-handwriting)] text-base">notebook</span>
              </motion.div>
            </div>
          </div>
        </motion.div>
      </div>
    </Section>
  );
}
