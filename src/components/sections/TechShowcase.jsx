import { useState } from "react";
import { ArrowLeftRight, ChevronLeft, ChevronRight, Sparkles } from "lucide-react";
import { TECHNOLOGIES } from "../../data/portfolioData";
import { useMarquee } from "../../hooks/useMarquee";
import TechLogo from "../ui/TechLogo";
import TiltCard from "../ui/TiltCard";
import "./TechShowcase.css";

const TechShowcase = () => {
  const [direction, setDirection] = useState(-1);
  const marquee = useMarquee({ speed: 0.72, direction });

  const duplicated = [...TECHNOLOGIES, ...TECHNOLOGIES];

  return (
    <section id="skills" className="section-wrap">
      <div className="container-xl">
        <div className="section-header section-header--row">
          <div>
            <span className="section-pill">
              <Sparkles size={13} />
              <span>My Skills</span>
            </span>
            <h2 className="section-title">
              Technologies I <span className="gradient-text">Work With</span>
            </h2>
            <p className="section-subtitle">
              A production-tested stack spanning Flutter, Dart, reactive state management, Firebase, AI/ML Kit, payment gateways, and cloud backends.
            </p>
          </div>

          <div className="tech-controls">
            <button
              type="button"
              className="marquee-circle-btn"
              aria-label="Scroll technologies left"
              onClick={() => marquee.nudge(260)}
            >
              <ChevronLeft size={18} />
            </button>
            <button
              type="button"
              className="btn-glass tech-dir-btn"
              onClick={() => setDirection((d) => (d === -1 ? 1 : -1))}
              title="Reverse scroll direction"
            >
              <ArrowLeftRight size={15} />
              <span>{direction === -1 ? "Flow Left" : "Flow Right"}</span>
            </button>
            <button
              type="button"
              className="marquee-circle-btn"
              aria-label="Scroll technologies right"
              onClick={() => marquee.nudge(-260)}
            >
              <ChevronRight size={18} />
            </button>
          </div>
        </div>
      </div>

      <div
        className={`tech-marquee-viewport ${marquee.isDragging ? "is-dragging" : ""}`}
        ref={marquee.viewportRef}
        {...marquee.pointerHandlers}
      >
        <div className="marquee-fade marquee-fade--left" aria-hidden="true" />
        <div className="marquee-fade marquee-fade--right" aria-hidden="true" />

        <div className="tech-marquee-track" ref={marquee.trackRef}>
          {duplicated.map((tech, idx) => (
            <div className="tech-slide" key={`${tech.id}-${idx}`}>
              <TiltCard
                className="glass-panel glass-panel--interactive tech-card"
                maxTilt={12}
                glowColor={`${tech.color}2e`}
              >
                <div
                  className="tech-icon-box"
                  style={{
                    borderColor: `${tech.color}55`,
                    boxShadow: `0 0 22px ${tech.color}28`,
                  }}
                >
                  <TechLogo id={tech.id} color={tech.color} size={30} />
                </div>
                <div className="tech-name">{tech.name}</div>
                <div className="tech-cat">{tech.category}</div>
              </TiltCard>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TechShowcase;
