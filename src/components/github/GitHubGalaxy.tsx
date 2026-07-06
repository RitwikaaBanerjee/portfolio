"use client";

import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import { githubRepos, languageColors } from "@/lib/data";
import Section from "@/components/shared/Section";
import MagneticButton from "@/components/shared/MagneticButton";
import { FaGithub } from "react-icons/fa";

function Star({
  repo,
  index,
}: {
  repo: (typeof githubRepos)[0];
  index: number;
}) {
  const [isHovered, setIsHovered] = useState(false);
  const color = languageColors[repo.language] || "#FAEDCD";

  return (
    <motion.div
      className="absolute cursor-pointer group"
      style={{ left: `${repo.x}%`, top: `${repo.y}%` }}
      initial={{ opacity: 0, scale: 0 }}
      whileInView={{ opacity: 1, scale: 1 }}
      transition={{ delay: index * 0.1, duration: 0.5, type: "spring" }}
      viewport={{ once: true }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Star glow */}
      <motion.div
        className="absolute rounded-full"
        style={{
          width: `${repo.size * 8}px`,
          height: `${repo.size * 8}px`,
          background: `radial-gradient(circle, ${color}60 0%, transparent 70%)`,
          left: "50%",
          top: "50%",
          transform: "translate(-50%, -50%)",
        }}
        animate={{
          scale: isHovered ? 2 : [1, 1.3, 1],
          opacity: isHovered ? 0.8 : [0.3, 0.6, 0.3],
        }}
        transition={{
          duration: isHovered ? 0.3 : 3 + index * 0.5,
          repeat: isHovered ? 0 : Infinity,
        }}
      />

      {/* Star dot */}
      <motion.div
        className="relative rounded-full z-10"
        style={{
          width: `${repo.size * 2}px`,
          height: `${repo.size * 2}px`,
          backgroundColor: color,
          boxShadow: `0 0 ${repo.size * 3}px ${color}`,
        }}
        animate={{
          scale: isHovered ? 1.5 : 1,
        }}
      />

      {/* Tooltip */}
      {isHovered && (
        <motion.div
          initial={{ opacity: 0, y: 8, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          className="absolute bottom-full left-1/2 -translate-x-1/2 mb-4 w-48 p-3 bg-night-soft/95 backdrop-blur-sm rounded-lg shadow-xl z-20 border border-cream/10"
        >
          <h4 className="font-[family-name:var(--font-heading)] font-semibold text-cream text-sm mb-1">
            {repo.name}
          </h4>
          <p className="text-cream/60 text-xs mb-2">{repo.description}</p>
          <div className="flex items-center justify-between text-xs">
            <span className="flex items-center gap-1">
              <span
                className="w-2 h-2 rounded-full"
                style={{ backgroundColor: color }}
              />
              <span className="text-cream/50">{repo.language}</span>
            </span>
            <span className="text-cream/50">⭐ {repo.stars}</span>
          </div>
        </motion.div>
      )}
    </motion.div>
  );
}

export default function GitHubGalaxy() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  // Generate background stars
  const bgStars = Array.from({ length: 60 }, (_, i) => ({
    x: Math.random() * 100,
    y: Math.random() * 100,
    size: Math.random() * 2 + 0.5,
    delay: Math.random() * 5,
  }));

  return (
    <Section id="github" bg="bg-night" className="overflow-hidden">
      <div ref={ref} className="relative min-h-[500px]">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16 relative z-10"
        >
          <span className="font-[family-name:var(--font-handwriting)] text-2xl text-cream/40">
            a constellation of code 🌌
          </span>
          <h2 className="font-[family-name:var(--font-heading)] text-4xl md:text-5xl font-bold text-cream mt-2">
            GitHub Galaxy
          </h2>
          <p className="text-cream/40 text-sm mt-3 max-w-md mx-auto">
            Hover over stars to explore my repositories
          </p>
        </motion.div>

        {/* Background stars */}
        {bgStars.map((star, i) => (
          <motion.div
            key={i}
            className="absolute rounded-full bg-cream/30"
            style={{
              left: `${star.x}%`,
              top: `${star.y}%`,
              width: `${star.size}px`,
              height: `${star.size}px`,
            }}
            animate={{
              opacity: [0.2, 0.8, 0.2],
              scale: [0.8, 1.2, 0.8],
            }}
            transition={{
              duration: 3 + star.delay,
              repeat: Infinity,
              delay: star.delay,
            }}
          />
        ))}

        {/* Constellation lines */}
        <svg className="absolute inset-0 w-full h-full z-0 opacity-10" aria-hidden="true">
          {githubRepos.slice(0, -1).map((repo, i) => {
            const next = githubRepos[i + 1];
            return (
              <motion.line
                key={i}
                x1={`${repo.x}%`}
                y1={`${repo.y}%`}
                x2={`${next.x}%`}
                y2={`${next.y}%`}
                stroke="#F8F5F2"
                strokeWidth="0.5"
                initial={{ pathLength: 0 }}
                whileInView={{ pathLength: 1 }}
                transition={{ delay: i * 0.2, duration: 1 }}
                viewport={{ once: true }}
              />
            );
          })}
        </svg>

        {/* Repo stars */}
        <div className="relative h-[400px] md:h-[500px]">
          {githubRepos.map((repo, i) => (
            <Star key={repo.name} repo={repo} index={i} />
          ))}
        </div>

        {/* GitHub CTA */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ delay: 1 }}
          className="text-center mt-8 relative z-10"
        >
          <MagneticButton
            href="https://github.com/RitwikaaBanerjee"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-cream/10 border border-cream/20 text-cream hover:bg-cream/20"
          >
            <FaGithub size={16} />
            Explore All Repos
          </MagneticButton>
        </motion.div>
      </div>
    </Section>
  );
}
