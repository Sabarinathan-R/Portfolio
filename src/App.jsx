import { useEffect } from "react";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import ThreeBackdrop from "./components/three/ThreeBackdrop";
import NeonWaveDivider from "./components/ui/NeonWaveDivider";
import Navbar from "./components/sections/Navbar";
import Hero from "./components/sections/Hero";
import About from "./components/sections/About";
import TechShowcase from "./components/sections/TechShowcase";
import ProjectsSection from "./components/sections/ProjectsSection";
import ExperienceAndAchievements from "./components/sections/ExperienceAndAchievements";
import Services from "./components/sections/Services";
import Highlights from "./components/sections/Highlights";
import Contact from "./components/sections/Contact";
import Footer from "./components/sections/Footer";

gsap.registerPlugin(ScrollTrigger);

const App = () => {
  useEffect(() => {
    const prefersReduced =
      window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReduced) return;

    const lenis = new Lenis({
      duration: 1.05,
      smoothWheel: true,
      wheelMultiplier: 0.95,
    });

    lenis.on("scroll", ScrollTrigger.update);

    const tick = (time) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
    };
  }, []);

  return (
    <div className="portfolio-shell">
      <ThreeBackdrop />
      <Navbar />
      <main>
        <Hero />
        <NeonWaveDivider variant="hero" />
        <About />
        <NeonWaveDivider flip />
        <TechShowcase />
        <NeonWaveDivider />
        <ProjectsSection />
        <NeonWaveDivider flip />
        <ExperienceAndAchievements />
        <NeonWaveDivider />
        <Services />
        <NeonWaveDivider flip />
        <Highlights />
        <NeonWaveDivider />
        <Contact />
        <NeonWaveDivider variant="contact" />
      </main>
      <Footer />
    </div>
  );
};

export default App;
