import CursorSparkles from "@/components/shared/CursorSparkles";
import Navbar from "@/components/navigation/Navbar";
import Hero from "@/components/hero/Hero";
import About from "@/components/about/About";
import SkillGarden from "@/components/skills/SkillGarden";
import Projects from "@/components/projects/Projects";
import Experience from "@/components/experience/Experience";
import Achievements from "@/components/achievements/Achievements";
import GitHubGalaxy from "@/components/github/GitHubGalaxy";
import ResumeDesk from "@/components/resume/ResumeDesk";
import Contact from "@/components/contact/Contact";
import Footer from "@/components/footer/Footer";

export default function Home() {
  return (
    <>
      <CursorSparkles />
      <Navbar />
      <main>
        <Hero />
        <About />
        <SkillGarden />
        <Projects />
        <Experience />
        <Achievements />
        <GitHubGalaxy />
        <ResumeDesk />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
