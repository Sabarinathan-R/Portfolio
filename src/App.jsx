import { Suspense, lazy, useEffect, useState } from "react";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useParallaxEffects } from "./hooks/useParallaxEffects";
import { setLenisInstance } from "./utils/scroll";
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

const ThreeBackdrop = lazy(() => import("./components/three/ThreeBackdrop"));

const App = () => {
  useParallaxEffects();
  const [mountBackdrop, setMountBackdrop] = useState(false);

  useEffect(() => {
    const prefersReduced =
      window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    let cancelled = false;
    const activate = () => {
      if (!cancelled) setMountBackdrop(true);
    };

    if ("requestIdleCallback" in window) {
      const idleId = window.requestIdleCallback(activate, { timeout: 600 });
      return () => {
        cancelled = true;
        window.cancelIdleCallback(idleId);
      };
    }
    const timer = window.setTimeout(activate, 180);
    return () => {
      cancelled = true;
      window.clearTimeout(timer);
    };
  }, []);

  useEffect(() => {
    const protectedSelector =
      ".about-portrait-frame, .hero-stage, .project-card-visual, .project-card-art-wrap, .highlights-stage, .exp-briefcase-stage, .ach-trophy-stage, .ach-mini-3d-wrap, .about-laptop-stage, .contact-visual-col, .tech-icon-box";

    const preventMediaAction = (e) => {
      if (
        e.target instanceof HTMLImageElement ||
        e.target?.closest?.(protectedSelector)
      ) {
        e.preventDefault();
      }
    };

    document.addEventListener("contextmenu", preventMediaAction);
    document.addEventListener("dragstart", preventMediaAction);

    return () => {
      document.removeEventListener("contextmenu", preventMediaAction);
      document.removeEventListener("dragstart", preventMediaAction);
    };
  }, []);

  useEffect(() => {
    const prefersReduced =
      window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReduced) return;

    const lenis = new Lenis({
      duration: 0.95,
      smoothWheel: true,
      wheelMultiplier: 1,
    });

    setLenisInstance(lenis);
    lenis.on("scroll", ScrollTrigger.update);

    const tick = (time) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      setLenisInstance(null);
      gsap.ticker.remove(tick);
      lenis.destroy();
    };
  }, []);

  return (
    <div className="portfolio-shell">
      <a href="#main-content" className="skip-to-content">
        Skip to content
      </a>
      <Suspense fallback={null}>{mountBackdrop && <ThreeBackdrop />}</Suspense>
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
