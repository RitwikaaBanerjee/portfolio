import {
  Project,
  Skill,
  Experience,
  Achievement,
  GitHubRepo,
  FloatingObjectConfig,
  TimelineItem,
  NavSection,
} from "@/types";

// ─── Navigation ───
export const navSections: NavSection[] = [
  { id: "hero", label: "Home", emoji: "🏠" },
  { id: "about", label: "About", emoji: "📖" },
  { id: "skills", label: "Skills", emoji: "🌸" },
  { id: "projects", label: "Projects", emoji: "✨" },
  { id: "experience", label: "Experience", emoji: "🎫" },
  { id: "achievements", label: "Achievements", emoji: "🏆" },
  { id: "github", label: "GitHub", emoji: "🌌" },
  { id: "resume", label: "Resume", emoji: "📄" },
  { id: "contact", label: "Contact", emoji: "☕" },
];

// ─── Hero Floating Objects ───
export const floatingObjects: FloatingObjectConfig[] = [
  { emoji: "🌸", size: 32, x: 8, y: 15, delay: 0, duration: 7, depth: 0.3 },
  { emoji: "🦋", size: 28, x: 85, y: 20, delay: 1, duration: 9, depth: 0.6 },
  { emoji: "✨", size: 20, x: 15, y: 70, delay: 0.5, duration: 5, depth: 0.2 },
  { emoji: "📝", size: 26, x: 75, y: 65, delay: 2, duration: 8, depth: 0.5 },
  { emoji: "⭐", size: 18, x: 90, y: 45, delay: 1.5, duration: 6, depth: 0.4 },
  { emoji: "☁️", size: 40, x: 20, y: 10, delay: 0, duration: 14, depth: 0.1 },
  { emoji: "🌿", size: 30, x: 5, y: 50, delay: 3, duration: 8, depth: 0.4 },
  { emoji: "📚", size: 28, x: 70, y: 80, delay: 1, duration: 7, depth: 0.5 },
  { emoji: "☕", size: 26, x: 88, y: 75, delay: 2.5, duration: 6, depth: 0.3 },
  { emoji: "💻", size: 28, x: 30, y: 85, delay: 0.5, duration: 9, depth: 0.6 },
  { emoji: "🌷", size: 24, x: 50, y: 12, delay: 1.8, duration: 7, depth: 0.35 },
  { emoji: "🍃", size: 22, x: 60, y: 40, delay: 3.5, duration: 11, depth: 0.25 },
  { emoji: "✿", size: 20, x: 40, y: 60, delay: 2, duration: 6, depth: 0.45 },
  { emoji: "🌙", size: 22, x: 92, y: 10, delay: 0, duration: 10, depth: 0.15 },
  { emoji: "📖", size: 24, x: 12, y: 35, delay: 4, duration: 8, depth: 0.55 },
];

// ─── About Timeline ───
export const timelineItems: TimelineItem[] = [
  { label: "Started Learning Programming", emoji: "💻" },
  { label: "Built Machine Learning Models", emoji: "🧠" },
  { label: "Started Full Stack Development", emoji: "🚀" },
  { label: "Participated in Hackathons", emoji: "🏆" },
  { label: "Built AI Products", emoji: "✨" },
  { label: "Looking for Full-Time Opportunities", emoji: "🎯" },
];

// ─── Skills ───
export const skills: Skill[] = [
  // Programming
  { name: "Python", category: "Programming" },

  { name: "JavaScript", category: "Programming" },
  { name: "C++", category: "Programming" },
  { name: "SQL", category: "Programming" },
  // Frontend
  { name: "React.js", category: "Frontend" },
  { name: "HTML", category: "Frontend" },
  { name: "CSS", category: "Frontend" },
  { name: "Tailwind CSS", category: "Frontend" },
  // Backend
  { name: "Node.js", category: "Backend" },
  { name: "Express.js", category: "Backend" },
  { name: "MongoDB", category: "Backend" },
  { name: "Firebase", category: "Backend" },
  // AI / ML
  { name: "TensorFlow", category: "AI / ML" },
  { name: "Scikit-learn", category: "AI / ML" },
  { name: "Pandas", category: "AI / ML" },
  { name: "NumPy", category: "AI / ML" },
  { name: "OpenAI API", category: "AI / ML" },
  { name: "Gemini API", category: "AI / ML" },
  { name: "Machine Learning", category: "AI / ML" },
  { name: "Deep Learning", category: "AI / ML" },
  { name: "Data Visualization", category: "AI / ML" },
  // Tools
  { name: "Git", category: "Tools" },
  { name: "GitHub", category: "Tools" },
  { name: "Postman", category: "Tools" },
  { name: "VS Code", category: "Tools" },
  { name: "Streamlit", category: "Tools" },
  { name: "Vercel", category: "Tools" },
  { name: "Netlify", category: "Tools" },
  // Soft Skills
  { name: "Leadership", category: "Soft Skills" },
  { name: "Communication", category: "Soft Skills" },
  { name: "Problem Solving", category: "Soft Skills" },
  { name: "Product Thinking", category: "Soft Skills" },
  { name: "Teamwork", category: "Soft Skills" },
];

export const skillCategoryColors: Record<string, { petal: string; stem: string; bg: string }> = {
  Programming: { petal: "#E8DFF5", stem: "#9B8B7E", bg: "#F3EEFA" },
  Frontend: { petal: "#F7D6E0", stem: "#9B8B7E", bg: "#FDF0F4" },
  Backend: { petal: "#CCD5AE", stem: "#8B9B6B", bg: "#EEF2E2" },
  "AI / ML": { petal: "#FAEDCD", stem: "#B8976E", bg: "#FFF8ED" },
  Tools: { petal: "#D8E2DC", stem: "#7E9B8B", bg: "#EFF4F1" },
  "Soft Skills": { petal: "#F3E9DC", stem: "#9B8B7E", bg: "#FBF5EE" },
};

// ─── Projects ───
export const projects: Project[] = [
  {
    id: "nutritrackr",
    title: "NutriTrackr",
    tagline: "AI-powered nutrition tracking platform",
    emoji: "🥗",
    problem:
      "Students and young professionals struggle to track their nutrition effectively. Existing apps are complex, expensive, and not tailored for student lifestyles.",
    solution:
      "An AI-powered platform that recognizes food from images, analyzes nutritional content using Gemini AI, provides personalized health insights, and recommends meals — all designed to be student-friendly.",
    features: [
      "AI food recognition from images",
      "Detailed nutrition analysis",
      "Gemini AI-powered health insights",
      "Personalized meal recommendations",
      "Student-friendly nutrition assistant",
      "Progress tracking dashboard",
    ],
    techStack: ["React", "Node.js", "Express", "MongoDB", "Gemini API", "Firebase"],
    challenges:
      "Achieving accurate food recognition across diverse cuisines and handling real-time nutritional data processing with the Gemini API while maintaining fast response times.",
    lessons:
      "Learned the importance of graceful API fallbacks, building robust error handling for AI services, and designing intuitive UX for health-related data.",
    github: "https://github.com/ritwika",
    liveDemo: "#",
    color: "#CCD5AE",
  },
  {
    id: "studybuddies",
    title: "StudyBuddies",
    tagline: "Collaborative AI study platform",
    emoji: "📚",
    problem:
      "Remote learning makes collaboration difficult. Students lack tools that combine real-time video collaboration with AI-assisted studying and document analysis.",
    solution:
      "A collaborative study platform featuring group study rooms with video calls, AI assistant for answering questions, PDF analysis for study materials, and live chat — all in one place.",
    features: [
      "Real-time group study rooms",
      "Video collaboration via PeerJS",
      "AI-powered study assistant",
      "PDF document analysis",
      "Live chat with Socket.IO",
      "Shared whiteboard",
    ],
    techStack: ["React", "Socket.IO", "Node.js", "MongoDB", "PeerJS"],
    challenges:
      "Managing peer-to-peer WebRTC connections for reliable video calls, handling concurrent real-time events across multiple study rooms, and ensuring smooth socket communication.",
    lessons:
      "Gained deep understanding of WebRTC, real-time communication architectures, and the challenges of building collaborative tools that work reliably across different network conditions.",
    github: "https://github.com/ritwika",
    liveDemo: "#",
    color: "#E8DFF5",
  },
  {
    id: "disease-prediction",
    title: "Disease Prediction System",
    tagline: "Machine Learning health prediction application",
    emoji: "🏥",
    problem:
      "Early disease detection is critical but often requires expensive and time-consuming medical procedures. There's a need for accessible preliminary screening tools.",
    solution:
      "A machine learning application that predicts potential diseases based on symptom inputs, featuring an interactive Streamlit dashboard with model evaluation metrics and feature importance visualization.",
    features: [
      "Multi-disease prediction engine",
      "Interactive Streamlit dashboard",
      "Comprehensive model evaluation",
      "Feature importance analysis",
      "Confusion matrix visualization",
      "User-friendly symptom input",
    ],
    techStack: ["Python", "Scikit-learn", "Pandas", "Matplotlib", "Streamlit"],
    challenges:
      "Handling imbalanced medical datasets, achieving reliable prediction accuracy across multiple disease categories, and presenting complex ML metrics in an understandable format.",
    lessons:
      "Deepened understanding of healthcare ML ethics, learned feature engineering techniques for medical data, and the importance of model interpretability in sensitive domains.",
    github: "https://github.com/ritwika",
    liveDemo: "#",
    color: "#D8E2DC",
  },
  {
    id: "startup-idea-generator",
    title: "AI Startup Idea Generator",
    tagline: "Hackathon-winning AI-powered ideation tool",
    emoji: "🚀",
    problem:
      "Aspiring entrepreneurs struggle to generate and validate startup ideas. The ideation process is often unstructured and lacks data-driven market analysis.",
    solution:
      "An AI tool built with MCP Server architecture that generates tailored startup ideas, creates comprehensive business plans, performs market analysis, and generates investor pitch content — all powered by OpenAI and Gemini.",
    features: [
      "MCP Server architecture",
      "AI-generated startup ideas",
      "Comprehensive business plans",
      "Market analysis & sizing",
      "Investor pitch generation",
      "Competitive landscape analysis",
    ],
    techStack: ["Python", "FastMCP", "OpenAI", "Gemini"],
    challenges:
      "Designing the MCP server architecture for complex multi-step AI reasoning, ensuring generated business plans are coherent and actionable, and managing multiple AI model interactions.",
    lessons:
      "Learned about MCP server patterns, multi-model AI orchestration, and the value of structured prompting for generating business-quality output.",
    github: "https://github.com/ritwika",
    liveDemo: "#",
    color: "#FAEDCD",
  },
];

// ─── Experience ───
export const experiences: Experience[] = [
  {
    role: "Adobe Student Ambassador",
    organization: "Adobe",
    duration: "2024 - Present",
    from: "Campus",
    to: "Adobe HQ",
    achievements: [
      "Representing Adobe on campus",
      "Conducting workshops on creative tools",
      "Building creative tech community",
    ],
    emoji: "🎨",
  },
  {
    role: "Open Source Contributor",
    organization: "Various Projects",
    duration: "2023 - Present",
    from: "Local Dev",
    to: "Global Impact",
    achievements: [
      "Contributing to open-source projects",
      "Collaborating with global developers",
      "Learning best practices from maintainers",
    ],
    emoji: "🌍",
  },
  {
    role: "Hackathon Participant",
    organization: "Multiple Organizations",
    duration: "2023 - Present",
    from: "Idea",
    to: "Prototype",
    achievements: [
      "Built products under time pressure",
      "Collaborated with diverse teams",
      "Pitched to industry judges",
    ],
    emoji: "⚡",
  },
];

// ─── Achievements ───
export const achievements: Achievement[] = [
  {
    title: "Adobe Student Ambassador",
    description: "Selected as an official Adobe campus representative",
    story:
      "Being chosen as an Adobe Student Ambassador was a milestone moment. It opened doors to connecting with creative professionals, conducting workshops, and bridging the gap between design and technology on campus. The experience taught me how to communicate complex ideas simply and build community around shared passions.",
    emoji: "🎨",
    color: "#F7D6E0",
  },
  {
    title: "NASA Space Apps Challenge",
    description: "Nominee in the NASA Space Apps Challenge hackathon",
    story:
      "Participating in the NASA Space Apps Challenge was an extraordinary experience. Working with space-related datasets and building solutions for real NASA challenges pushed my technical skills to new levels. The interdisciplinary nature of the challenge — combining space science with software engineering — was incredibly inspiring.",
    emoji: "🚀",
    color: "#E8DFF5",
  },
  {
    title: "Smart India Hackathon Finalist",
    description: "Reached the finals of India's largest hackathon",
    story:
      "The Smart India Hackathon was where I learned to build under extreme pressure. Competing against thousands of teams from across India, our team made it to the finals by building an innovative solution that addressed a real government challenge. The 36-hour coding marathon tested not just our technical skills but our teamwork and resilience.",
    emoji: "🏆",
    color: "#FAEDCD",
  },
  {
    title: "Multiple AI Hackathons",
    description: "Participated and built in numerous AI-focused hackathons",
    story:
      "From building AI chatbots to creating ML-powered tools, each hackathon has been a learning adventure. These experiences have sharpened my ability to rapidly prototype, iterate on ideas, and present technical solutions to diverse audiences. Every hackathon taught me something new about AI's potential to solve real problems.",
    emoji: "🤖",
    color: "#CCD5AE",
  },
  {
    title: "Academic Excellence",
    description: "Consistent academic performance in B.Tech Computer Science",
    story:
      "Maintaining strong academic performance while actively building projects, participating in hackathons, and contributing to the community required discipline and time management. This balance between theoretical knowledge and practical application has been the foundation of my growth as an engineer.",
    emoji: "🎓",
    color: "#D8E2DC",
  },
];

// ─── GitHub Repos ───
export const githubRepos: GitHubRepo[] = [
  { name: "NutriTrackr", description: "AI-powered nutrition tracking", language: "JavaScript", stars: 12, x: 25, y: 30, size: 6 },
  { name: "StudyBuddies", description: "Collaborative study platform", language: "JavaScript", stars: 8, x: 55, y: 20, size: 5 },
  { name: "Disease-Prediction", description: "ML health prediction", language: "Python", stars: 15, x: 75, y: 45, size: 7 },
  { name: "AI-Startup-Generator", description: "AI ideation tool", language: "Python", stars: 10, x: 40, y: 60, size: 5 },
  { name: "Portfolio", description: "This website!", language: "TypeScript", stars: 5, x: 60, y: 70, size: 4 },
  { name: "ML-Notebooks", description: "Machine learning experiments", language: "Python", stars: 7, x: 20, y: 65, size: 4 },
  { name: "React-Components", description: "Reusable UI components", language: "TypeScript", stars: 6, x: 80, y: 25, size: 4 },
  { name: "API-Projects", description: "REST API collection", language: "JavaScript", stars: 4, x: 35, y: 40, size: 3 },
];

export const languageColors: Record<string, string> = {
  JavaScript: "#F7D6E0",
  TypeScript: "#E8DFF5",
  Python: "#CCD5AE",

  HTML: "#F3E9DC",
  CSS: "#D8E2DC",
};
