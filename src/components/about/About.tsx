"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { fadeInUp, staggerContainer, scaleIn } from "@/lib/animations";
import { timelineItems } from "@/lib/data";
import Section from "@/components/shared/Section";

function StickyNote({
  children,
  color,
  rotation,
  className = "",
}: {
  children: React.ReactNode;
  color: string;
  rotation: number;
  className?: string;
}) {
  return (
    <motion.div
      variants={scaleIn}
      whileHover={{ scale: 1.03, rotate: 0, y: -4 }}
      className={`relative p-5 md:p-6 rounded-sm shadow-md cursor-default ${className}`}
      style={{
        backgroundColor: color,
        transform: `rotate(${rotation}deg)`,
        boxShadow: "2px 3px 12px rgba(0,0,0,0.08)",
      }}
    >
      <div className="tape" />
      {children}
    </motion.div>
  );
}

function Polaroid({
  emoji,
  caption,
  rotation,
}: {
  emoji: string;
  caption: string;
  rotation: number;
}) {
  return (
    <motion.div
      variants={scaleIn}
      whileHover={{ scale: 1.05, rotate: 0, y: -6 }}
      className="bg-white p-3 pb-12 rounded-sm shadow-lg cursor-default relative"
      style={{ transform: `rotate(${rotation}deg)` }}
    >
      <div className="tape" />
      <div className="w-full aspect-square bg-parchment/50 rounded-sm flex items-center justify-center text-4xl md:text-5xl">
        {emoji}
      </div>
      <p className="absolute bottom-3 left-0 w-full text-center font-[family-name:var(--font-handwriting)] text-base text-ink-light">
        {caption}
      </p>
    </motion.div>
  );
}

function PaperClip({ className = "" }: { className?: string }) {
  return (
    <svg
      className={`w-6 h-10 text-ink-muted/30 ${className}`}
      viewBox="0 0 24 40"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
    >
      <path d="M8 2 Q2 2 2 8 L2 28 Q2 38 12 38 Q22 38 22 28 L22 12 Q22 6 16 6 L16 26 Q16 32 12 32 Q8 32 8 28 L8 8" />
    </svg>
  );
}

export default function About() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <Section id="about" bg="bg-cream-light" className="paper-texture">
      <div ref={ref}>
        {/* Section Title */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="font-[family-name:var(--font-handwriting)] text-2xl text-ink-muted">
            get to know me ✿
          </span>
          <h2 className="font-[family-name:var(--font-heading)] text-4xl md:text-5xl font-bold text-ink mt-2">
            About Me
          </h2>
        </motion.div>

        {/* Scrapbook Layout */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 mb-16"
        >
          {/* Left Column - Polaroids */}
          <div className="flex flex-col gap-6 items-center md:items-end">
            <Polaroid emoji="👩‍💻" caption="coding life" rotation={-3} />
            <Polaroid emoji="🧠" caption="AI dreams" rotation={2} />
          </div>

          {/* Center Column - Main Sticky Note */}
          <div className="flex flex-col gap-6 relative">
            <PaperClip className="absolute -top-3 left-8 rotate-12 hidden md:block" />
            <StickyNote color="#FFF9F5" rotation={-1}>
              <h3 className="font-[family-name:var(--font-handwriting)] text-2xl text-ink mb-3">
                Hello! 💫
              </h3>
              <p className="text-ink-light text-sm leading-relaxed">
                I&apos;m Ritwika, a final-year Computer Science (Data Science)
                student passionate about{" "}
                <strong className="text-ink">Artificial Intelligence</strong>,{" "}
                <strong className="text-ink">Machine Learning</strong>,{" "}
                <strong className="text-ink">Full Stack Development</strong>,
                and building meaningful digital products.
              </p>
            </StickyNote>

            <StickyNote color="#E9EDC9" rotation={1}>
              <p className="text-ink-light text-sm leading-relaxed">
                I enjoy transforming ideas into real applications that solve
                everyday problems. From AI-powered healthcare tools to
                collaborative learning platforms, I love creating products that
                combine{" "}
                <strong className="text-ink">
                  technology with thoughtful user experiences
                </strong>
                .
              </p>
            </StickyNote>
          </div>

          {/* Right Column */}
          <div className="flex flex-col gap-6 items-center md:items-start">
            <Polaroid emoji="🚀" caption="building things" rotation={3} />
            <StickyNote color="#F7D6E0" rotation={-2} className="w-full">
              <p className="text-ink-light text-sm leading-relaxed">
                I&apos;m actively looking for{" "}
                <strong className="text-ink">Software Engineer</strong>,{" "}
                <strong className="text-ink">AI/ML Engineer</strong>,{" "}
                <strong className="text-ink">Product Engineer</strong>, and{" "}
                <strong className="text-ink">Full Stack Developer</strong>{" "}
                opportunities where I can learn, contribute, and grow. ✨
              </p>
            </StickyNote>
          </div>
        </motion.div>

        {/* Timeline */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ delay: 0.5, duration: 0.6 }}
          className="max-w-md mx-auto"
        >
          <h3 className="font-[family-name:var(--font-handwriting)] text-2xl text-center text-ink-light mb-8">
            my journey so far ✎
          </h3>
          <div className="relative">
            {/* Timeline line */}
            <div className="absolute left-6 top-0 bottom-0 w-px bg-parchment" />

            {timelineItems.map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -20 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ delay: 0.7 + i * 0.15, duration: 0.5 }}
                className="relative pl-14 pb-8 last:pb-0"
              >
                {/* Dot */}
                <div className="absolute left-4 top-1 w-5 h-5 rounded-full bg-cream-light border-2 border-gold flex items-center justify-center text-xs">
                  {item.emoji}
                </div>
                <p className="text-sm text-ink-light font-[family-name:var(--font-heading)] font-medium">
                  {item.label}
                </p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </Section>
  );
}
