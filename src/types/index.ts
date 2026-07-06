// ─── Types ───
export interface Project {
  id: string;
  title: string;
  tagline: string;
  emoji: string;
  problem: string;
  solution: string;
  features: string[];
  techStack: string[];
  challenges: string;
  lessons: string;
  github?: string;
  liveDemo?: string;
  color: string;
}

export interface Skill {
  name: string;
  category: SkillCategory;
}

export type SkillCategory =
  | "Programming"
  | "Frontend"
  | "Backend"
  | "AI / ML"
  | "Tools"
  | "Soft Skills";

export interface Experience {
  role: string;
  organization: string;
  duration: string;
  from: string;
  to: string;
  achievements: string[];
  emoji: string;
}

export interface Achievement {
  title: string;
  description: string;
  story: string;
  emoji: string;
  color: string;
}

export interface GitHubRepo {
  name: string;
  description: string;
  language: string;
  stars: number;
  x: number;
  y: number;
  size: number;
}

export interface FloatingObjectConfig {
  emoji: string;
  size: number;
  x: number;
  y: number;
  delay: number;
  duration: number;
  depth: number; // 0-1, affects parallax intensity
}

export interface TimelineItem {
  label: string;
  emoji: string;
}

export interface NavSection {
  id: string;
  label: string;
  emoji: string;
}
