"use client";

import { motion, useInView, AnimatePresence } from "framer-motion";
import { useRef, useState } from "react";
import { fadeInUp, staggerContainer } from "@/lib/animations";
import Section from "@/components/shared/Section";
import MagneticButton from "@/components/shared/MagneticButton";
import { Mail, FileText, Send } from "lucide-react";
import { FaGithub, FaLinkedin, FaCode } from "react-icons/fa";

function SteamParticle({ delay }: { delay: number }) {
  return (
    <motion.div
      className="absolute w-2 h-2 bg-ink-muted/8 rounded-full"
      style={{ bottom: "100%", left: `${35 + Math.random() * 30}%` }}
      animate={{
        y: [0, -25, -50],
        x: [0, (Math.random() - 0.5) * 15],
        opacity: [0, 0.3, 0],
        scale: [0.3, 0.8, 1.2],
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

const contactLinks = [
  { label: "Email", icon: Mail, href: "mailto:ritwikaabanerjee5@gmail.com", color: "#F7D6E0" },
  { label: "LinkedIn", icon: FaLinkedin, href: "https://www.linkedin.com/in/ritwikaabanerjee/", color: "#E8DFF5" },
  { label: "GitHub", icon: FaGithub, href: "https://github.com/RitwikaaBanerjee", color: "#D8E2DC" },
  { label: "LeetCode", icon: FaCode, href: "https://leetcode.com/u/Ritwikaa_Banerjee/", color: "#FAEDCD" },
  { label: "Resume", icon: FileText, href: "#resume", color: "#CCD5AE" },
];

export default function Contact() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [showContacts, setShowContacts] = useState(false);
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });

  return (
    <Section id="contact" bg="bg-cream-light" className="paper-texture">
      <div ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="font-[family-name:var(--font-handwriting)] text-2xl text-ink-muted">
            let&apos;s chat over coffee ☕
          </span>
          <h2 className="font-[family-name:var(--font-heading)] text-4xl md:text-5xl font-bold text-ink mt-2">
            Get In Touch
          </h2>
        </motion.div>

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="max-w-4xl mx-auto"
        >
          {/* Café Table Scene */}
          <motion.div
            variants={fadeInUp}
            className="relative bg-gradient-to-b from-[#D4B896] to-[#C4A882] rounded-2xl p-6 md:p-10 shadow-xl mb-10"
          >
            {/* Wood grain overlay */}
            <div className="absolute inset-0 rounded-2xl opacity-10 pointer-events-none"
              style={{
                backgroundImage: "repeating-linear-gradient(90deg, transparent, transparent 50px, rgba(0,0,0,0.02) 50px, rgba(0,0,0,0.02) 51px)"
              }}
            />

            <div className="relative flex flex-wrap items-end justify-center gap-8 md:gap-12">
              {/* Coffee cup */}
              <motion.div whileHover={{ y: -3 }} className="relative flex flex-col items-center">
                <div className="relative">
                  <SteamParticle delay={0} />
                  <SteamParticle delay={1} />
                  <SteamParticle delay={2} />
                  <div className="w-12 h-14 bg-cream-light rounded-b-xl border-2 border-parchment shadow-md relative">
                    <div className="absolute -right-3.5 top-2 w-3.5 h-6 rounded-r-full border-2 border-l-0 border-parchment" />
                    <div className="absolute inset-1.5 top-3 bg-[#8B6914] rounded-b-lg opacity-80" />
                  </div>
                </div>
                <span className="text-xs text-ink-muted mt-2 font-[family-name:var(--font-handwriting)] text-base">coffee</span>
              </motion.div>

              {/* Envelope - Click to reveal contacts */}
              <motion.div
                whileHover={{ y: -8, scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setShowContacts(!showContacts)}
                className="flex flex-col items-center cursor-pointer group"
              >
                <div className="relative">
                  <motion.div
                    className="absolute inset-0 bg-gold/15 rounded-lg blur-lg"
                    animate={{ opacity: [0.3, 0.5, 0.3] }}
                    transition={{ duration: 3, repeat: Infinity }}
                  />
                  <div className="relative w-20 h-14 bg-biscuit rounded-sm shadow-lg border border-parchment/50 flex items-center justify-center group-hover:shadow-xl transition-shadow">
                    {/* Envelope flap */}
                    <div className="absolute -top-0.5 left-0 right-0 h-7 overflow-hidden">
                      <div className="w-full h-14 bg-parchment rotate-45 origin-bottom-left scale-75 -translate-y-3" />
                    </div>
                    <Mail size={18} className="text-ink-muted relative z-10" />
                  </div>
                </div>
                <span className="text-xs text-ink font-[family-name:var(--font-heading)] font-semibold mt-2 group-hover:text-gold transition-colors">
                  {showContacts ? "Close" : "Open Envelope"}
                </span>
                <span className="text-[10px] text-ink-muted font-[family-name:var(--font-handwriting)] text-sm">
                  click me! 💌
                </span>
              </motion.div>

              {/* Plant */}
              <motion.div whileHover={{ y: -3 }} className="flex flex-col items-center">
                <div className="relative">
                  <div className="text-2xl">🌱</div>
                  <div className="w-8 h-6 bg-[#A0522D] rounded-b-lg -mt-1" />
                </div>
                <span className="text-xs text-ink-muted mt-2 font-[family-name:var(--font-handwriting)] text-base">plant</span>
              </motion.div>

              {/* Notebook */}
              <motion.div whileHover={{ y: -3, rotate: 2 }} className="flex flex-col items-center hidden md:flex">
                <div className="w-14 h-18 bg-lavender/80 rounded-sm shadow-md p-1.5">
                  {[...Array(4)].map((_, i) => (
                    <div key={i} className="h-px bg-ink-muted/10 mb-1.5" />
                  ))}
                </div>
                <span className="text-xs text-ink-muted mt-2 font-[family-name:var(--font-handwriting)] text-base">notes</span>
              </motion.div>
            </div>
          </motion.div>

          {/* Contact Info (revealed by envelope) */}
          <AnimatePresence>
            {showContacts && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.4 }}
                className="overflow-hidden mb-10"
              >
                <div className="flex flex-wrap justify-center gap-3">
                  {contactLinks.map((link) => (
                    <motion.a
                      key={link.label}
                      href={link.href}
                      target={link.href.startsWith("http") ? "_blank" : undefined}
                      rel={link.href.startsWith("http") ? "noopener noreferrer" : undefined}
                      className="flex items-center gap-2 px-4 py-2.5 rounded-full text-sm font-[family-name:var(--font-heading)] font-medium text-ink shadow-sm hover:shadow-md transition-shadow border border-parchment/30"
                      style={{ backgroundColor: link.color }}
                      whileHover={{ y: -3, scale: 1.03 }}
                      whileTap={{ scale: 0.97 }}
                    >
                      <link.icon size={14} />
                      {link.label}
                    </motion.a>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Quote */}
          <motion.div variants={fadeInUp} className="text-center mb-10">
            <blockquote className="font-[family-name:var(--font-handwriting)] text-xl md:text-2xl text-ink-light leading-relaxed max-w-xl mx-auto">
              &ldquo;Whether it&apos;s an internship, full-time opportunity,
              collaboration, or simply a conversation about AI and technology,
              I&apos;d love to hear from you.&rdquo;
            </blockquote>
          </motion.div>

          {/* Contact Form */}
          <motion.div variants={fadeInUp} className="max-w-lg mx-auto">
            <div className="bg-white rounded-2xl p-6 md:p-8 shadow-lg border border-parchment/30"
              style={{ transform: "rotate(-0.5deg)" }}
            >
              <h3 className="font-[family-name:var(--font-handwriting)] text-2xl text-ink mb-6 text-center">
                write me a letter ✉️
              </h3>
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  // Placeholder form action
                }}
                className="space-y-4"
              >
                <div>
                  <label htmlFor="contact-name" className="text-xs font-[family-name:var(--font-heading)] text-ink-muted uppercase tracking-widest">
                    Your Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="mt-1 w-full px-4 py-2.5 rounded-lg bg-cream border border-parchment/40 text-ink text-sm focus:outline-none focus:border-gold/50 focus:ring-1 focus:ring-gold/20 transition-colors"
                    placeholder="Jane Doe"
                  />
                </div>
                <div>
                  <label htmlFor="contact-email" className="text-xs font-[family-name:var(--font-heading)] text-ink-muted uppercase tracking-widest">
                    Email
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="mt-1 w-full px-4 py-2.5 rounded-lg bg-cream border border-parchment/40 text-ink text-sm focus:outline-none focus:border-gold/50 focus:ring-1 focus:ring-gold/20 transition-colors"
                    placeholder="jane@company.com"
                  />
                </div>
                <div>
                  <label htmlFor="contact-message" className="text-xs font-[family-name:var(--font-heading)] text-ink-muted uppercase tracking-widest">
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    rows={4}
                    className="mt-1 w-full px-4 py-2.5 rounded-lg bg-cream border border-parchment/40 text-ink text-sm focus:outline-none focus:border-gold/50 focus:ring-1 focus:ring-gold/20 transition-colors resize-none"
                    placeholder="Hi Ritwika! I'd love to chat about..."
                  />
                </div>
                <MagneticButton
                  className="w-full justify-center bg-ink text-cream hover:bg-ink-light"
                  onClick={() => {}}
                >
                  <Send size={14} />
                  Send Message
                </MagneticButton>
              </form>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </Section>
  );
}

