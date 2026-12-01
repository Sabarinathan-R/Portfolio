import { useEffect } from "react";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useParallaxEffects } from "./hooks/useParallaxEffects";
import ThreeBackdrop from "./components/three/ThreeBackdrop";
import CursorAura from "./components/ui/CursorAura";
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
  useParallaxEffects();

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
      <a href="#main-content" className="skip-to-content">
        Skip to content
      </a>
      <ThreeBackdrop />
      <CursorAura />
      <Navbar />
      <main id="main-content">
        <Hero />
        <NeonWaveDivider variant="hero" />
        <About />
        <TechShowcase />
        <ProjectsSection />
        <ExperienceAndAchievements />
        <Services />
        <Highlights />
        <Contact />
        <NeonWaveDivider variant="contact" />
      </main>
      <Footer />
    </div>
  );
};

export default App;
