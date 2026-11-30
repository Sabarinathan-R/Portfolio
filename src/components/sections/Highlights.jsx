import { useState } from "react";
import { motion } from "framer-motion";
import { BadgeCheck, ChevronLeft, ChevronRight, Shield } from "lucide-react";
import { CERTIFICATIONS_AND_HIGHLIGHTS, MEDIA } from "../../data/portfolioData";
import TiltCard from "../ui/TiltCard";
import "./Highlights.css";

const Highlights = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  const prev = () => {
    setActiveIndex((i) => (i === 0 ? CERTIFICATIONS_AND_HIGHLIGHTS.length - 1 : i - 1));
  };

  const next = () => {
    setActiveIndex((i) => (i + 1) % CERTIFICATIONS_AND_HIGHLIGHTS.length);
  };

  const current = CERTIFICATIONS_AND_HIGHLIGHTS[activeIndex];

  return (
    <section id="highlights" className="section-wrap">
      <div className="container-xl">
        <div className="highlights-shell glass-panel">
          <div className="highlights-left">
            <div className="highlights-phone-wrap animate-float" aria-hidden="true">
              <img
                src={MEDIA.highlightsPhone3D}
                alt=""
                className="render-3d-blend highlights-phone-img"
                loading="lazy"
              />
            </div>

            <div>
              <span className="section-pill">
                <Shield size={13} />
                <span>Verified Highlights</span>
              </span>
              <h2 className="highlights-title">
                Certifications &amp; <span className="gradient-text">Recognition</span>
              </h2>
              <p className="highlights-sub">
                Verified credentials, engineering promotions, and industry simulations backing production mobile delivery.
              </p>
            </div>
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

              <motion.div
                key={current.id}
                initial={{ opacity: 0, x: 16 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.35 }}
                style={{ flex: 1 }}
              >
                <TiltCard className="highlight-spotlight-card" maxTilt={6}>
                  <div className="highlight-badge">
                    <BadgeCheck size={15} />
                    <span>{current.badge}</span>
                  </div>
                  <h3 className="highlight-card-title">{current.title}</h3>
                  <div className="highlight-issuer">{current.issuer}</div>
                  <p className="highlight-card-desc">{current.description}</p>
                </TiltCard>
              </motion.div>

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
    </section>
  );
};

export default Highlights;
