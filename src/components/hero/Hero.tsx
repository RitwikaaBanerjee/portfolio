"use client";

import { motion } from "framer-motion";
import { useMousePosition } from "@/hooks/useMousePosition";
import { floatingIcons } from "./FloatingIcons";
import { fadeInUp, staggerContainer } from "@/lib/animations";
import MagneticButton from "@/components/shared/MagneticButton";
import { ArrowDown, Download, MessageCircle } from "lucide-react";

export default function Hero() {
  const mouse = useMousePosition();

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden paper-texture"
      style={{
        background:
          "radial-gradient(ellipse at 30% 20%, #FFF9F5 0%, #F8F5F2 40%, #F3E9DC 100%)",
      }}
    >
      {/* Custom SVG Floating Objects with mouse parallax + touch interactions */}
      {floatingIcons.map((icon) => {
        const parallaxX = ((mouse.x / (typeof window !== "undefined" ? window.innerWidth : 1)) - 0.5) * 30 * icon.depth;
        const parallaxY = ((mouse.y / (typeof window !== "undefined" ? window.innerHeight : 1)) - 0.5) * 30 * icon.depth;
        const IconComponent = icon.component;

        return (
          <motion.div
            key={icon.id}
            className="absolute"
            style={{
              left: `${icon.x}%`,
              top: `${icon.y}%`,
              zIndex: 30,
              pointerEvents: "auto",
            }}
            initial={{ opacity: 0, scale: 0 }}
            animate={{
              opacity: 0.85,
              scale: 1,
              x: parallaxX,
              y: parallaxY,
            }}
            transition={{
              opacity: { duration: 1, delay: icon.delay * 0.3 },
              scale: { duration: 1, delay: icon.delay * 0.3 },
              x: { type: "spring", stiffness: 50, damping: 30 },
              y: { type: "spring", stiffness: 50, damping: 30 },
            }}
          >
            <motion.div
              animate={{
                y: [0, -10, -5, 0],
              }}
              transition={{
                duration: icon.duration,
                repeat: Infinity,
                ease: "easeInOut",
                delay: icon.delay,
              }}
              style={{ pointerEvents: "auto" }}
            >
              <IconComponent size={icon.size} />
            </motion.div>
          </motion.div>
        );
      })}

      {/* Soft gradient orbs */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-rose/20 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-lavender/20 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 w-72 h-72 bg-leaf/15 rounded-full blur-[80px] pointer-events-none" />

      {/* Center Content */}
      <motion.div
        variants={staggerContainer}
        initial="hidden"
        animate="visible"
        className="relative z-20 text-center px-6 max-w-3xl"
      >
        {/* Elegant top accent line */}
        <motion.div variants={fadeInUp} custom={0} className="mb-8 flex justify-center">
          <motion.div
            className="w-12 h-[1px] bg-gold/60"
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ delay: 0.5, duration: 1, ease: "easeOut" }}
          />
        </motion.div>

        {/* Small greeting in handwriting */}
        <motion.p
          variants={fadeInUp}
          custom={0.5}
          className="font-[family-name:var(--font-handwriting)] text-xl md:text-2xl text-gold mb-4 tracking-wide"
        >
          hello, welcome to my world ✦
        </motion.p>

        {/* Name — serif, elegant */}
        <motion.h1
          variants={fadeInUp}
          custom={1}
          className="font-[family-name:var(--font-serif)] text-5xl md:text-7xl lg:text-8xl font-medium text-ink leading-[1.1] mb-3 tracking-tight"
        >
          Ritwika
          <motion.span
            className="block font-[family-name:var(--font-serif)] italic text-3xl md:text-4xl lg:text-5xl font-normal text-ink-light mt-1 tracking-normal"
            variants={fadeInUp}
            custom={1.5}
          >
            Banerjee
          </motion.span>
        </motion.h1>

        {/* Thin separator */}
        <motion.div variants={fadeInUp} custom={2} className="flex items-center justify-center gap-3 my-5">
          <span className="w-6 h-[1px] bg-ink-muted/30" />
          <span className="text-gold text-xs tracking-[0.3em] uppercase font-[family-name:var(--font-heading)] font-medium">
            Developer & Creator
          </span>
          <span className="w-6 h-[1px] bg-ink-muted/30" />
        </motion.div>

        {/* Education — clean, understated */}
        <motion.p
          variants={fadeInUp}
          custom={2.5}
          className="font-[family-name:var(--font-heading)] text-sm md:text-base text-ink-muted tracking-wide mb-6"
        >
          Final Year B.Tech · Computer Science & Engineering (Data Science)
        </motion.p>

        {/* Role tags — refined with warm accent borders */}
        <motion.div
          variants={fadeInUp}
          custom={3}
          className="flex flex-wrap justify-center gap-2.5 mb-6"
        >
          {[
            { label: "AI Developer", accent: "bg-lavender/40 border-lavender/60" },
            { label: "Full Stack Developer", accent: "bg-sage/40 border-sage/60" },
            { label: "ML Enthusiast", accent: "bg-rose/30 border-rose/50" },
          ].map(({ label, accent }) => (
            <motion.span
              key={label}
              whileHover={{ y: -2, scale: 1.04 }}
              transition={{ type: "spring", stiffness: 400, damping: 20 }}
              className={`px-4 py-1.5 rounded-full text-xs md:text-sm font-medium border text-ink-light cursor-default tracking-wide ${accent}`}
            >
              {label}
            </motion.span>
          ))}
        </motion.div>

        {/* Tagline */}
        <motion.p
          variants={fadeInUp}
          custom={4}
          className="text-ink-muted text-sm md:text-base mb-10 max-w-md mx-auto leading-relaxed"
        >
          Building intelligent products that solve real-world problems — one line of code at a time.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          variants={fadeInUp}
          custom={5}
          className="flex flex-wrap justify-center gap-4"
        >
          <MagneticButton
            id="hero-explore-btn"
            href="#about"
            className="bg-ink text-cream hover:bg-ink-light"
          >
            <ArrowDown size={16} />
            Explore My World
          </MagneticButton>

          <MagneticButton
            id="hero-resume-btn"
            href="#resume"
            className="bg-cream-light border border-parchment text-ink hover:bg-parchment/50"
          >
            <Download size={16} />
            Download Resume
          </MagneticButton>

          <MagneticButton
            id="hero-contact-btn"
            href="#contact"
            className="bg-rose/20 border border-rose/30 text-ink hover:bg-rose/30"
          >
            <MessageCircle size={16} />
            Let&apos;s Connect
          </MagneticButton>
        </motion.div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2 }}
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="flex flex-col items-center gap-2 text-ink-muted"
        >
          <span className="text-xs font-[family-name:var(--font-handwriting)] text-lg">scroll down</span>
          <ArrowDown size={14} />
        </motion.div>
      </motion.div>
    </section>
  );
}
