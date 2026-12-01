import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

/**
 * Registers GPU-accelerated multi-plane scroll parallax across Hero and all 3D visual elements.
 * Uses gsap.context() + gsap.matchMedia() for clean React StrictMode teardown and reduced-motion support.
 */
export const useParallaxEffects = () => {
  useEffect(() => {
    const mm = gsap.matchMedia();

    mm.add(
      {
        isDesktop: "(min-width: 769px) and (prefers-reduced-motion: no-preference)",
        isMobile: "(max-width: 768px) and (prefers-reduced-motion: no-preference)",
      },
      (context) => {
        const { isDesktop } = context.conditions;
        const amp = isDesktop ? 1 : 0.35;

        // Hero exit depth separation
        const heroSection = document.getElementById("home");
        if (heroSection) {
          const heroLeft = heroSection.querySelector("[data-parallax='hero-left']");
          const heroStage = heroSection.querySelector("[data-parallax='hero-stage']");
          const heroStats = heroSection.querySelector("[data-parallax='hero-stats']");

          if (heroLeft) {
            gsap.to(heroLeft, {
              y: -36 * amp,
              ease: "none",
              scrollTrigger: {
                trigger: heroSection,
                start: "top top",
                end: "bottom top",
                scrub: 0.75,
              },
            });
          }

          if (heroStage) {
            gsap.to(heroStage, {
              y: 44 * amp,
              scale: isDesktop ? 0.965 : 0.985,
              ease: "none",
              scrollTrigger: {
                trigger: heroSection,
                start: "top top",
                end: "bottom top",
                scrub: 0.75,
              },
            });
          }

          if (heroStats) {
            gsap.to(heroStats, {
              y: -22 * amp,
              ease: "none",
              scrollTrigger: {
                trigger: heroSection,
                start: "top top",
                end: "bottom top",
                scrub: 0.75,
              },
            });
          }
        }

        // Section 3D assets multi-plane float parallax
        const layers = gsap.utils.toArray("[data-parallax-depth]");
        layers.forEach((el) => {
          const depth = parseFloat(el.getAttribute("data-parallax-depth") || "24");
          const shift = depth * amp;
          gsap.fromTo(
            el,
            { y: shift },
            {
              y: -shift,
              ease: "none",
              scrollTrigger: {
                trigger: el.closest("section") || el,
                start: "top bottom",
                end: "bottom top",
                scrub: 0.85,
              },
            }
          );
        });
      }
    );

    return () => mm.revert();
  }, []);
};
