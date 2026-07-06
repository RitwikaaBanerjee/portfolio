"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { experiences } from "@/lib/data";
import { fadeInUp, staggerContainer } from "@/lib/animations";
import Section from "@/components/shared/Section";

function TrainTicket({
  experience,
  index,
}: {
  experience: (typeof experiences)[0];
  index: number;
}) {
  return (
    <motion.div
      variants={fadeInUp}
      custom={index}
      whileHover={{ y: -4, rotate: 0 }}
      className="relative"
      style={{ transform: `rotate(${index % 2 === 0 ? -1 : 1}deg)` }}
    >
      <div className="bg-cream-light rounded-xl overflow-hidden shadow-lg border border-parchment/40 hover:shadow-xl transition-shadow">
        <div className="flex">
          {/* Left portion */}
          <div className="flex-1 p-5 md:p-6">
            {/* Ticket header */}
            <div className="flex items-center justify-between mb-3">
              <span className="text-2xl">{experience.emoji}</span>
              <span className="text-xs font-mono text-ink-muted bg-cream px-2 py-0.5 rounded">
                {experience.duration}
              </span>
            </div>

            {/* Route */}
            <div className="flex items-center gap-3 mb-4">
              <div className="text-left">
                <p className="text-[10px] uppercase tracking-widest text-ink-muted">From</p>
                <p className="font-[family-name:var(--font-heading)] font-semibold text-sm text-ink">
                  {experience.from}
                </p>
              </div>
              <div className="flex-1 flex items-center gap-1">
                <div className="h-px flex-1 bg-ink-muted/20" />
                <span className="text-ink-muted text-xs">→</span>
                <div className="h-px flex-1 bg-ink-muted/20" />
              </div>
              <div className="text-right">
                <p className="text-[10px] uppercase tracking-widest text-ink-muted">To</p>
                <p className="font-[family-name:var(--font-heading)] font-semibold text-sm text-ink">
                  {experience.to}
                </p>
              </div>
            </div>

            {/* Role & Org */}
            <h3 className="font-[family-name:var(--font-heading)] font-bold text-lg text-ink mb-0.5">
              {experience.role}
            </h3>
            <p className="text-sm text-ink-light mb-3">
              {experience.organization}
            </p>

            {/* Achievements */}
            <div className="space-y-1.5">
              {experience.achievements.map((achievement, i) => (
                <div key={i} className="flex items-start gap-2 text-xs text-ink-muted">
                  <span className="text-gold mt-0.5">✦</span>
                  {achievement}
                </div>
              ))}
            </div>
          </div>

          {/* Perforated divider */}
          <div className="w-px relative">
            <div className="absolute inset-0 perforated-edge bg-parchment/30" />
          </div>

          {/* Right stub */}
          <div className="w-16 md:w-20 flex flex-col items-center justify-center bg-biscuit/30 p-2">
            <span className="text-3xl mb-2">{experience.emoji}</span>
            <div
              className="w-8 h-8 rounded-full border-2 border-ink-muted/20 flex items-center justify-center"
              style={{ transform: "rotate(15deg)" }}
            >
              <span className="text-[8px] uppercase tracking-wider text-ink-muted font-bold">
                ✓
              </span>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

export default function Experience() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <Section id="experience" className="paper-texture">
      <div ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="font-[family-name:var(--font-handwriting)] text-2xl text-ink-muted">
            destinations visited 🎫
          </span>
          <h2 className="font-[family-name:var(--font-heading)] text-4xl md:text-5xl font-bold text-ink mt-2">
            Experience
          </h2>
        </motion.div>

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="max-w-2xl mx-auto space-y-6"
        >
          {experiences.map((exp, i) => (
            <TrainTicket key={i} experience={exp} index={i} />
          ))}
        </motion.div>
      </div>
    </Section>
  );
}
