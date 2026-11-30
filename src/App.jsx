import { useEffect } from "react";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import ThreeBackdrop from "./components/three/ThreeBackdrop";
import Navbar from "./components/sections/Navbar";
import Hero from "./components/sections/Hero";
import About from "./components/sections/About";
import TechShowcase from "./components/sections/TechShowcase";
import ProjectsSection from "./components/sections/ProjectsSection";
import Experience from "./components/sections/Experience";
import Achievements from "./components/sections/Achievements";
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
        <div className="energy-divider" aria-hidden="true" />
        <About />
        <div className="energy-divider" aria-hidden="true" />
        <TechShowcase />
        <div className="energy-divider" aria-hidden="true" />
        <ProjectsSection />
        <div className="energy-divider" aria-hidden="true" />
        <Experience />
        <div className="energy-divider" aria-hidden="true" />
        <Achievements />
        <div className="energy-divider" aria-hidden="true" />
        <Services />
        <div className="energy-divider" aria-hidden="true" />
        <Highlights />
        <div className="energy-divider" aria-hidden="true" />
        <Contact />
      </main>
      <Footer />
    </div>
  );
};

export default App;
