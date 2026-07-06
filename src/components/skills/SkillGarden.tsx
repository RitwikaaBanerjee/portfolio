"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { skills, skillCategoryColors } from "@/lib/data";
import { staggerContainer } from "@/lib/animations";
import Section from "@/components/shared/Section";
import type { SkillCategory } from "@/types";

function SkillTag({
  name,
  category,
  index,
}: {
  name: string;
  category: SkillCategory;
  index: number;
}) {
  const colors = skillCategoryColors[category];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20, scale: 0.9, rotate: -2 }}
      whileInView={{ opacity: 1, y: 0, scale: 1, rotate: 0 }}
      whileHover={{ y: -6, scale: 1.05, rotate: 2 }}
      transition={{
        delay: index * 0.04,
        type: "spring",
        stiffness: 300,
        damping: 20,
      }}
      viewport={{ once: true }}
      className="relative px-5 py-2.5 rounded-full shadow-sm border border-parchment/40 flex items-center gap-2 cursor-default group overflow-hidden"
      style={{
        backgroundColor: colors.bg,
      }}
    >
      <div
        className="w-2.5 h-2.5 rounded-full shadow-inner"
        style={{ backgroundColor: colors.petal }}
      />
      <span className="text-sm md:text-base font-[family-name:var(--font-heading)] font-semibold text-ink">
        {name}
      </span>
      {/* Shine effect on hover */}
      <motion.div
        className="absolute top-0 bottom-0 w-8 bg-white/40 skew-x-12"
        initial={{ left: "-100%" }}
        whileHover={{ left: "200%" }}
        transition={{ duration: 0.6, ease: "easeInOut" }}
      />
    </motion.div>
  );
}

function GardenSign({ label, color, index }: { label: string; color: string; index: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      whileInView={{ opacity: 1, x: 0 }}
      transition={{ delay: index * 0.1, duration: 0.5 }}
      viewport={{ once: true }}
      className="flex items-center gap-3 mb-6"
    >
      <div
        className="px-5 py-2 rounded-xl text-lg md:text-xl font-[family-name:var(--font-handwriting)] font-bold text-ink shadow-sm border border-parchment/50"
        style={{ backgroundColor: color }}
      >
        {label}
      </div>
      <div className="flex-1 h-px bg-ink-muted/10 rounded-full" />
    </motion.div>
  );
}

export default function SkillGarden() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const categories = Object.keys(skillCategoryColors) as SkillCategory[];

  return (
    <Section id="skills" bg="bg-white" className="paper-texture">
      <div ref={ref} className="max-w-4xl mx-auto">
        {/* Section Title */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="font-[family-name:var(--font-handwriting)] text-2xl text-ink-muted">
            tools I use 🛠️
          </span>
          <h2 className="font-[family-name:var(--font-heading)] text-4xl md:text-5xl font-bold text-ink mt-2">
            Skill Garden
          </h2>
          <p className="text-ink-muted text-sm mt-3 max-w-md mx-auto">
            A collection of technologies I have cultivated over time.
          </p>
        </motion.div>

        {/* Garden */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="grid grid-cols-1 gap-12"
        >
          {categories.map((category, idx) => {
            const categorySkills = skills.filter(
              (s) => s.category === category
            );
            const colors = skillCategoryColors[category];
            return (
              <div key={category} className="relative">
                <GardenSign label={category} color={colors.petal} index={idx} />
                <div className="flex flex-wrap gap-3 md:gap-4 pl-2 md:pl-6">
                  {categorySkills.map((skill, i) => (
                    <SkillTag
                      key={skill.name}
                      name={skill.name}
                      category={skill.category}
                      index={i}
                    />
                  ))}
                </div>
              </div>
            );
          })}
        </motion.div>

        {/* Decorative elements */}
        <motion.div
          className="absolute top-20 right-10 text-2xl pointer-events-none hidden md:block opacity-50"
          animate={{
            x: [0, 30, 60, 30, 0],
            y: [0, -20, 0, 20, 0],
            rotate: [0, 10, 0, -10, 0],
          }}
          transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
        >
          🦋
        </motion.div>
        <motion.div
          className="absolute bottom-32 left-16 text-xl pointer-events-none hidden md:block opacity-50"
          animate={{
            x: [0, -20, -40, -20, 0],
            y: [0, -15, 0, 15, 0],
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 3,
          }}
        >
          🍃
        </motion.div>
      </div>
    </Section>
  );
}
