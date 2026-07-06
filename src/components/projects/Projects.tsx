"use client";

import { motion, useInView, AnimatePresence } from "framer-motion";
import { useRef, useState } from "react";
import { projects } from "@/lib/data";
import { fadeInUp, staggerContainer } from "@/lib/animations";
import Section from "@/components/shared/Section";
import MagneticButton from "@/components/shared/MagneticButton";
import { ExternalLink, X, Lightbulb, Wrench, Sparkles, BookOpen } from "lucide-react";
import { FaGithub } from "react-icons/fa";
import { ProjectIllustration } from "./ProjectIllustrations";
import type { Project } from "@/types";

function ProjectCard({
  project,
  index,
  onOpen,
}: {
  project: Project;
  index: number;
  onOpen: () => void;
}) {
  return (
    <motion.div
      variants={fadeInUp}
      custom={index}
      whileHover={{ y: -8, scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      onClick={onOpen}
      className="group cursor-pointer relative rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-300"
      style={{ backgroundColor: project.color }}
    >
      {/* Card Top - Illustration Area */}
      <div className="relative h-48 md:h-56 flex items-center justify-center overflow-hidden">
        {/* Subtle background pattern */}
        <div className="absolute inset-0 opacity-[0.03]" style={{
          backgroundImage: `radial-gradient(circle at 20% 30%, currentColor 1px, transparent 1px),
                            radial-gradient(circle at 80% 70%, currentColor 1px, transparent 1px)`,
          backgroundSize: '40px 40px',
        }} />

        {/* Custom SVG Illustration */}
        <motion.div
          className="relative z-10"
          whileHover={{ scale: 1.08 }}
          transition={{ type: "spring", stiffness: 200 }}
        >
          <ProjectIllustration projectId={project.id} size={140} />
        </motion.div>

        {/* Floating sparkles on hover */}
        <motion.div
          className="absolute top-6 left-6 text-xl opacity-0 group-hover:opacity-60 transition-opacity"
          animate={{ y: [0, -5, 0], rotate: [0, 15, 0] }}
          transition={{ duration: 3, repeat: Infinity }}
        >
          ✨
        </motion.div>
        <motion.div
          className="absolute bottom-8 right-8 text-lg opacity-0 group-hover:opacity-50 transition-opacity"
          animate={{ y: [0, -8, 0] }}
          transition={{ duration: 4, repeat: Infinity, delay: 1 }}
        >
          ⭐
        </motion.div>
      </div>

      {/* Card Bottom - Info */}
      <div className="bg-cream-light p-5 md:p-6 border-t border-parchment/30">
        <h3 className="font-[family-name:var(--font-heading)] text-xl font-bold text-ink mb-1">
          {project.title}
        </h3>
        <p className="text-ink-muted text-sm mb-4">{project.tagline}</p>
        <div className="flex flex-wrap gap-1.5">
          {project.techStack.slice(0, 4).map((tech) => (
            <span
              key={tech}
              className="text-xs px-2.5 py-1 rounded-full bg-cream border border-parchment/40 text-ink-light font-medium"
            >
              {tech}
            </span>
          ))}
          {project.techStack.length > 4 && (
            <span className="text-xs px-2.5 py-1 rounded-full bg-cream border border-parchment/40 text-ink-muted">
              +{project.techStack.length - 4}
            </span>
          )}
        </div>
        <div className="mt-4 text-xs text-ink-muted font-[family-name:var(--font-handwriting)] text-base">
          click to read the story →
        </div>
      </div>
    </motion.div>
  );
}

function ProjectModal({
  project,
  onClose,
}: {
  project: Project;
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
        initial={{ opacity: 0, y: 40, scale: 0.95 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 20, scale: 0.95 }}
        transition={{ type: "spring", stiffness: 300, damping: 30 }}
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-2xl max-h-[85vh] overflow-y-auto bg-cream-light rounded-2xl shadow-2xl"
      >
        {/* Header */}
        <div
          className="sticky top-0 z-10 p-6 rounded-t-2xl border-b border-parchment/30"
          style={{ backgroundColor: project.color }}
        >
          <button
            onClick={onClose}
            className="absolute top-4 right-4 p-2 rounded-full bg-cream/50 hover:bg-cream transition-colors cursor-pointer"
            aria-label="Close project details"
          >
            <X size={18} />
          </button>
          <div className="flex items-center gap-4">
            <ProjectIllustration projectId={project.id} size={48} />
            <div>
              <h3 className="font-[family-name:var(--font-heading)] text-2xl font-bold text-ink">
                {project.title}
              </h3>
              <p className="text-ink-light text-sm">{project.tagline}</p>
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="p-6 space-y-6">
          {/* Problem */}
          <div>
            <div className="flex items-center gap-2 mb-2">
              <Lightbulb size={16} className="text-gold" />
              <h4 className="font-[family-name:var(--font-heading)] font-semibold text-ink">
                The Problem
              </h4>
            </div>
            <p className="text-ink-light text-sm leading-relaxed">
              {project.problem}
            </p>
          </div>

          {/* Solution */}
          <div>
            <div className="flex items-center gap-2 mb-2">
              <Sparkles size={16} className="text-dusty-pink" />
              <h4 className="font-[family-name:var(--font-heading)] font-semibold text-ink">
                The Solution
              </h4>
            </div>
            <p className="text-ink-light text-sm leading-relaxed">
              {project.solution}
            </p>
          </div>

          {/* Features */}
          <div>
            <h4 className="font-[family-name:var(--font-heading)] font-semibold text-ink mb-2">
              ✨ Key Features
            </h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
              {project.features.map((feature) => (
                <div
                  key={feature}
                  className="flex items-start gap-2 text-sm text-ink-light"
                >
                  <span className="text-sage-muted mt-0.5">✓</span>
                  {feature}
                </div>
              ))}
            </div>
          </div>

          {/* Tech Stack */}
          <div>
            <div className="flex items-center gap-2 mb-2">
              <Wrench size={16} className="text-ink-muted" />
              <h4 className="font-[family-name:var(--font-heading)] font-semibold text-ink">
                Tech Stack
              </h4>
            </div>
            <div className="flex flex-wrap gap-2">
              {project.techStack.map((tech) => (
                <span
                  key={tech}
                  className="text-xs px-3 py-1.5 rounded-full bg-cream border border-parchment/50 text-ink font-medium"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          {/* Challenges & Lessons - Sticky note style */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div
              className="p-4 rounded-sm"
              style={{
                backgroundColor: "#FAEDCD",
                transform: "rotate(-0.5deg)",
              }}
            >
              <h5 className="font-[family-name:var(--font-handwriting)] text-lg text-ink mb-1">
                Challenges 🧗
              </h5>
              <p className="text-ink-light text-xs leading-relaxed">
                {project.challenges}
              </p>
            </div>
            <div
              className="p-4 rounded-sm"
              style={{
                backgroundColor: "#E9EDC9",
                transform: "rotate(0.5deg)",
              }}
            >
              <h5 className="font-[family-name:var(--font-handwriting)] text-lg text-ink mb-1">
                Lessons Learned 📖
              </h5>
              <p className="text-ink-light text-xs leading-relaxed">
                {project.lessons}
              </p>
            </div>
          </div>

          {/* Links */}
          <div className="flex flex-wrap gap-3 pt-2">
            {project.github && (
              <MagneticButton
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-ink text-cream hover:bg-ink-light text-xs"
              >
                <FaGithub size={14} />
                View on GitHub
              </MagneticButton>
            )}
            {project.liveDemo && project.liveDemo !== "#" && (
              <MagneticButton
                href={project.liveDemo}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-rose/20 border border-rose/30 text-ink hover:bg-rose/30 text-xs"
              >
                <ExternalLink size={14} />
                Live Demo
              </MagneticButton>
            )}
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

export default function Projects() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  return (
    <Section id="projects" bg="bg-cream-light" className="paper-texture">
      <div ref={ref}>
        {/* Section Title */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="font-[family-name:var(--font-handwriting)] text-2xl text-ink-muted">
            things I&apos;ve built ✨
          </span>
          <h2 className="font-[family-name:var(--font-heading)] text-4xl md:text-5xl font-bold text-ink mt-2">
            Projects
          </h2>
          <p className="text-ink-muted text-sm mt-3 max-w-md mx-auto">
            Each project is a story. Click any card to read it.
          </p>
        </motion.div>

        {/* Project Cards Grid */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8"
        >
          {projects.map((project, i) => (
            <ProjectCard
              key={project.id}
              project={project}
              index={i}
              onOpen={() => setSelectedProject(project)}
            />
          ))}
        </motion.div>

        {/* Decorative elements */}
        <motion.div
          className="absolute top-16 left-8 text-xl pointer-events-none hidden md:block"
          animate={{ y: [0, -8, 0], rotate: [0, 5, 0] }}
          transition={{ duration: 6, repeat: Infinity }}
        >
          <BookOpen size={20} className="text-ink-muted/20" />
        </motion.div>
      </div>

      {/* Modal */}
      <AnimatePresence>
        {selectedProject && (
          <ProjectModal
            project={selectedProject}
            onClose={() => setSelectedProject(null)}
          />
        )}
      </AnimatePresence>
    </Section>
  );
}
