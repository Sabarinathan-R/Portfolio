import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);
ScrollTrigger.config({ ignoreMobileResize: true });

/**
 * High-impact, GPU-accelerated multi-plane ScrollTrigger parallax choreography.
 * Uses gsap.matchMedia() for responsive desktop vs mobile depth and reduced-motion safety.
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
        const amp = isDesktop ? 1 : 0.25;

        // 1. HERO MULTI-PLANE EXIT PARALLAX
        const heroSection = document.getElementById("home");
        if (heroSection) {
          const heroLeft = heroSection.querySelector("[data-parallax='hero-left']");
          const heroStage = heroSection.querySelector("[data-parallax='hero-stage']");
          const heroStats = heroSection.querySelector("[data-parallax='hero-stats']");
          const heroWave = document.querySelector(".neon-wave-divider--hero");

          if (heroLeft) {
            gsap.to(heroLeft, {
              y: -90 * amp,
              opacity: isDesktop ? 0.35 : 0.75,
              ease: "none",
              scrollTrigger: {
                trigger: heroSection,
                start: "top top",
                end: "bottom top",
                scrub: 0.65,
              },
            });
          }

          if (heroStage) {
            gsap.to(heroStage, {
              y: 85 * amp,
              scale: isDesktop ? 0.91 : 0.96,
              ease: "none",
              scrollTrigger: {
                trigger: heroSection,
                start: "top top",
                end: "bottom top",
                scrub: 0.65,
              },
            });
          }

          if (heroStats) {
            gsap.to(heroStats, {
              y: -54 * amp,
              ease: "none",
              scrollTrigger: {
                trigger: heroSection,
                start: "top top",
                end: "bottom top",
                scrub: 0.65,
              },
            });
          }

          if (heroWave && isDesktop) {
            gsap.to(heroWave, {
              y: -28,
              ease: "none",
              scrollTrigger: {
                trigger: heroSection,
                start: "center top",
                end: "bottom top",
                scrub: 0.7,
              },
            });
          }
        }

        // 2. SECTION GLASS CARDS PERSPECTIVE DEPTH ENTRY (desktop scrub; crisp lightweight reveal on mobile)
        if (isDesktop) {
          gsap.utils.toArray("[data-parallax-card]").forEach((card) => {
            gsap.fromTo(
              card,
              {
                y: 44,
                scale: 0.97,
              },
              {
                y: 0,
                scale: 1,
                ease: "none",
                force3D: true,
                scrollTrigger: {
                  trigger: card,
                  start: "top 95%",
                  end: "top 45%",
                  scrub: 0.75,
                },
              }
            );
          });
        }

        // 3. COUNTER-MOVING DUAL PROJECT ROWS ON SCROLL
        if (isDesktop) {
          gsap.utils.toArray("[data-parallax-row]").forEach((row) => {
            const dir = row.getAttribute("data-parallax-row") === "left" ? -1 : 1;
            gsap.fromTo(
              row,
              { x: -34 * dir },
              {
                x: 34 * dir,
                ease: "none",
                scrollTrigger: {
                  trigger: row,
                  start: "top bottom",
                  end: "bottom top",
                  scrub: 0.85,
                },
              }
            );
          });
        }

        // 4. STAGGERED 5-CARD SERVICES FAN PARALLAX
        const serviceCards = gsap.utils.toArray("[data-parallax-stagger]");
        if (serviceCards.length > 0 && isDesktop) {
          serviceCards.forEach((card, idx) => {
            const offset = 36 + idx * 14;
            gsap.fromTo(
              card,
              { y: offset },
              {
                y: -offset * 0.28,
                ease: "none",
                scrollTrigger: {
                  trigger: card.closest("section") || card,
                  start: "top 92%",
                  end: "bottom 25%",
                  scrub: 0.8,
                },
              }
            );
          });
        }

        // 5. ALL 3D FLOATING ILLUSTRATIONS MULTI-PLANE TRAVEL & ROTATION (desktop scroll scrub)
        if (isDesktop) {
          gsap.utils.toArray("[data-parallax-depth]").forEach((el) => {
            const depth = parseFloat(el.getAttribute("data-parallax-depth") || "40");
            const rot = parseFloat(el.getAttribute("data-parallax-rotate") || "0");

            gsap.fromTo(
              el,
              {
                y: depth,
                rotate: -rot,
                scale: 0.95,
              },
              {
                y: -depth,
                rotate: rot,
                scale: 1.04,
                ease: "none",
                force3D: true,
                scrollTrigger: {
                  trigger: el.closest("section") || el,
                  start: "top bottom",
                  end: "bottom top",
                  scrub: 0.75,
                },
              }
            );
          });
        }
      }
    );

    return () => mm.revert();
  }, []);
};
