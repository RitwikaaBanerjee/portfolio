"use client";

import { motion } from "framer-motion";
import { Mail } from "lucide-react";
import { FaGithub, FaLinkedin, FaCode } from "react-icons/fa";

export default function Footer() {
  // Generate twinkling stars
  const stars = Array.from({ length: 40 }, (_, i) => ({
    x: Math.random() * 100,
    y: Math.random() * 100,
    size: Math.random() * 2 + 0.5,
    delay: Math.random() * 4,
    duration: 2 + Math.random() * 3,
  }));

  const socialLinks = [
    { icon: FaGithub, href: "https://github.com/RitwikaaBanerjee", label: "GitHub" },
    { icon: FaLinkedin, href: "https://www.linkedin.com/in/ritwikaabanerjee/", label: "LinkedIn" },
    { icon: Mail, href: "mailto:ritwikaabanerjee5@gmail.com", label: "Email" },
    { icon: FaCode, href: "https://leetcode.com/u/Ritwikaa_Banerjee/", label: "LeetCode" },
  ];

  return (
    <footer className="relative bg-night py-16 px-6 overflow-hidden">
      {/* Twinkling stars */}
      {stars.map((star, i) => (
        <motion.div
          key={i}
          className="absolute rounded-full bg-cream"
          style={{
            left: `${star.x}%`,
            top: `${star.y}%`,
            width: `${star.size}px`,
            height: `${star.size}px`,
          }}
          animate={{
            opacity: [0.2, 0.9, 0.2],
            scale: [0.8, 1.2, 0.8],
          }}
          transition={{
            duration: star.duration,
            repeat: Infinity,
            delay: star.delay,
            ease: "easeInOut",
          }}
        />
      ))}

      {/* Occasional shooting star */}
      <motion.div
        className="absolute w-1 h-1 bg-gold rounded-full"
        style={{ top: "20%", left: "10%" }}
        animate={{
          x: [0, 300],
          y: [0, 200],
          opacity: [0, 1, 1, 0],
        }}
        transition={{
          duration: 1.5,
          repeat: Infinity,
          repeatDelay: 8,
          ease: "easeIn",
        }}
      >
        {/* Shooting star trail */}
        <div className="absolute right-0 top-0 w-20 h-px bg-gradient-to-l from-gold/60 to-transparent" />
      </motion.div>

      <div className="relative z-10 max-w-4xl mx-auto text-center">
        {/* Social links */}
        <div className="flex justify-center gap-4 mb-8">
          {socialLinks.map((link) => (
            <motion.a
              key={link.label}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={link.label}
              className="p-2.5 rounded-full bg-cream/5 border border-cream/10 text-cream/50 hover:text-cream hover:bg-cream/10 transition-colors"
              whileHover={{ y: -3, scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
            >
              <link.icon size={16} />
            </motion.a>
          ))}
        </div>

        {/* Message */}
        <p className="font-[family-name:var(--font-handwriting)] text-lg md:text-xl text-cream/40 leading-relaxed mb-6">
          Made with curiosity, coffee ☕, creativity, and countless
          late-night debugging sessions.
        </p>

        {/* Separator */}
        <div className="flex items-center justify-center gap-3 mb-4">
          <div className="w-8 h-px bg-cream/10" />
          <span className="text-cream/20 text-xs">✿</span>
          <div className="w-8 h-px bg-cream/10" />
        </div>

        <p className="text-cream/20 text-xs font-[family-name:var(--font-heading)]">
          Designed & built by Ritwika with 💛
        </p>
      </div>
    </footer>
  );
}
