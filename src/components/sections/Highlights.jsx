import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { BadgeCheck, ChevronLeft, ChevronRight, Shield } from "lucide-react";
import { CERTIFICATIONS_AND_HIGHLIGHTS, MEDIA } from "../../data/portfolioData";
import TiltCard from "../ui/TiltCard";
import "./Highlights.css";

const Highlights = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = setInterval(() => {
      setActiveIndex((i) => (i + 1) % CERTIFICATIONS_AND_HIGHLIGHTS.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [paused]);

  const prev = () => {
    setActiveIndex((i) => (i === 0 ? CERTIFICATIONS_AND_HIGHLIGHTS.length - 1 : i - 1));
  };

  const next = () => {
    setActiveIndex((i) => (i + 1) % CERTIFICATIONS_AND_HIGHLIGHTS.length);
  };

  const current = CERTIFICATIONS_AND_HIGHLIGHTS[activeIndex];
  const counterLabel = `${String(activeIndex + 1).padStart(2, "0")} / ${String(
    CERTIFICATIONS_AND_HIGHLIGHTS.length
  ).padStart(2, "0")}`;

  return (
    <section id="highlights" className="section-wrap highlights-section">
      <div className="container-xl">
        <div
          className="highlights-shell glass-panel"
          data-parallax-card="true"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          onFocus={() => setPaused(true)}
          onBlur={() => setPaused(false)}
        >
          <div className="highlights-stage" aria-hidden="true">
            <div className="highlights-phone-glow" />
            <div className="highlights-stage-ring" />
            <div className="highlights-stage-pedestal" />

            <div
              className="highlights-phone-wrap"
              data-parallax-depth="50"
              data-parallax-rotate="6"
            >
              <img
                src={MEDIA.highlightsPhone3D}
                alt=""
                className="render-3d-blend highlights-phone-img animate-float"
                loading="lazy"
              />
            </div>
          </div>

          <div className="highlights-content">
            <div className="highlights-header">
              <span className="section-pill">
                <Shield size={13} />
                <span>Verified Highlights</span>
              </span>
              <h2 className="highlights-title">
                Certifications &amp; <span className="hero-name-cyan">Recognition</span>
              </h2>
              <p className="highlights-sub">
                Verified credentials, engineering promotions, and industry simulations backing production mobile delivery.
              </p>
            </div>

            <div className="highlights-right">
              <div className="highlights-carousel-row">
                <button
                  type="button"
                  className="marquee-circle-btn"
                  aria-label="Previous highlight"
                  onClick={prev}
                >
                  <ChevronLeft size={18} />
                </button>

                <div style={{ flex: 1, minWidth: 0 }}>
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={current.id}
                      initial={{ opacity: 0, x: 14 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -14 }}
                      transition={{ duration: 0.28 }}
                    >
                      <TiltCard className="highlight-spotlight-card" maxTilt={6}>
                        <div className="highlight-card-top">
                          <div className="highlight-badge">
                            <BadgeCheck size={15} />
                            <span>{current.badge}</span>
                          </div>
                          <span className="highlight-index-pill">{counterLabel}</span>
                        </div>
                        <h3 className="highlight-card-title">{current.title}</h3>
                        <div className="highlight-issuer">{current.issuer}</div>
                        <p className="highlight-card-desc">{current.description}</p>
                      </TiltCard>
                    </motion.div>
                  </AnimatePresence>
                </div>

                <button
                  type="button"
                  className="marquee-circle-btn"
                  aria-label="Next highlight"
                  onClick={next}
                >
                  <ChevronRight size={18} />
                </button>
              </div>

              <div className="highlights-dots">
                {CERTIFICATIONS_AND_HIGHLIGHTS.map((item, idx) => (
                  <button
                    key={item.id}
                    type="button"
                    aria-label={`Show ${item.title}`}
                    onClick={() => setActiveIndex(idx)}
                    className={`highlight-dot-btn ${
                      idx === activeIndex ? "highlight-dot-btn--active" : ""
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Highlights;
