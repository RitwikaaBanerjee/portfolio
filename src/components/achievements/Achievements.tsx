"use client";

import { motion, useInView, AnimatePresence } from "framer-motion";
import { useRef, useState } from "react";
import { achievements } from "@/lib/data";
import { scaleIn, staggerContainer } from "@/lib/animations";
import Section from "@/components/shared/Section";
import { X } from "lucide-react";
import type { Achievement } from "@/types";

function Trophy({
  achievement,
  index,
  onOpen,
}: {
  achievement: Achievement;
  index: number;
  onOpen: () => void;
}) {
  return (
    <motion.div
      variants={scaleIn}
      custom={index}
      whileHover={{ y: -8, scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      onClick={onOpen}
      className="flex flex-col items-center gap-3 cursor-pointer group"
    >
      {/* Trophy Icon */}
      <motion.div
        className="relative w-20 h-20 md:w-24 md:h-24 rounded-2xl flex items-center justify-center shadow-md group-hover:shadow-lg transition-shadow"
        style={{ backgroundColor: achievement.color }}
      >
        <span className="text-3xl md:text-4xl">{achievement.emoji}</span>
        {/* Glow effect */}
        <motion.div
          className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity"
          style={{
            background: `radial-gradient(circle, ${achievement.color}80 0%, transparent 70%)`,
            filter: "blur(8px)",
          }}
        />
      </motion.div>

      {/* Label */}
      <div className="text-center max-w-[120px]">
        <p className="text-xs font-[family-name:var(--font-heading)] font-semibold text-ink leading-tight">
          {achievement.title}
        </p>
        <p className="text-[10px] text-ink-muted mt-0.5 font-[family-name:var(--font-handwriting)] text-sm">
          tap to read ✿
        </p>
      </div>
    </motion.div>
  );
}

function AchievementModal({
  achievement,
  onClose,
}: {
  achievement: Achievement;
  onClose: () => void;
}) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-8 bg-ink/30 backdrop-blur-sm"
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.9, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 10 }}
        transition={{ type: "spring", stiffness: 300, damping: 30 }}
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-md bg-cream-light rounded-2xl shadow-2xl p-8 text-center"
        style={{ border: `2px solid ${achievement.color}` }}
      >
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-1.5 rounded-full hover:bg-parchment/50 transition-colors cursor-pointer"
          aria-label="Close"
        >
          <X size={16} />
        </button>

        {/* Certificate style */}
        <div className="mb-4">
          <span className="text-5xl">{achievement.emoji}</span>
        </div>
        <h3 className="font-[family-name:var(--font-heading)] text-xl font-bold text-ink mb-1">
          {achievement.title}
        </h3>
        <p className="text-sm text-ink-light mb-4">{achievement.description}</p>
        <div className="w-16 h-px bg-gold mx-auto mb-4" />
        <p className="text-sm text-ink-muted leading-relaxed text-left">
          {achievement.story}
        </p>
      </motion.div>
    </motion.div>
  );
}

export default function Achievements() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [selectedAchievement, setSelectedAchievement] = useState<Achievement | null>(null);

  return (
    <Section id="achievements" bg="bg-cream-light" className="paper-texture">
      <div ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="font-[family-name:var(--font-handwriting)] text-2xl text-ink-muted">
            proud moments 🏆
          </span>
          <h2 className="font-[family-name:var(--font-heading)] text-4xl md:text-5xl font-bold text-ink mt-2">
            Achievements
          </h2>
        </motion.div>

        {/* Shelf */}
        <div className="max-w-3xl mx-auto">
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
            className="flex flex-wrap justify-center gap-8 md:gap-12 mb-6"
          >
            {achievements.map((achievement, i) => (
              <Trophy
                key={i}
                achievement={achievement}
                index={i}
                onOpen={() => setSelectedAchievement(achievement)}
              />
            ))}
          </motion.div>

          {/* Wooden shelf */}
          <motion.div
            initial={{ opacity: 0, scaleX: 0 }}
            animate={isInView ? { opacity: 1, scaleX: 1 } : {}}
            transition={{ delay: 0.5, duration: 0.6 }}
            className="wooden-shelf h-3 rounded-sm mx-4"
          />
        </div>
      </div>

      <AnimatePresence>
        {selectedAchievement && (
          <AchievementModal
            achievement={selectedAchievement}
            onClose={() => setSelectedAchievement(null)}
          />
        )}
      </AnimatePresence>
    </Section>
  );
}
