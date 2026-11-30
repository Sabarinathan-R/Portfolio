import { useState } from "react";
import { ArrowRight, ChevronLeft, ChevronRight, X } from "lucide-react";
import { TECHNOLOGIES } from "../../data/portfolioData";
import { useMarquee } from "../../hooks/useMarquee";
import TechLogo from "../ui/TechLogo";
import TiltCard from "../ui/TiltCard";
import "./TechShowcase.css";

const TechShowcase = () => {
  const [showAllModal, setShowAllModal] = useState(false);
  const marquee = useMarquee({ speed: 0.72, direction: -1 });
  const duplicated = [...TECHNOLOGIES, ...TECHNOLOGIES];

  return (
    <section id="skills" className="section-wrap skills-section">
      <div className="container-xl">
        <div className="section-header section-header--row">
          <div>
            <span className="section-pill">My Skills</span>
            <h2 className="section-title">
              Technologies I <span className="gradient-text">Work With</span>
            </h2>
            <p className="section-subtitle">
              A powerful combination of technologies to build scalable, production-grade mobile applications.
            </p>
          </div>

          <button
            type="button"
            className="btn-glass skills-explore-btn"
            onClick={() => setShowAllModal(true)}
          >
            <span>Explore All Skills</span>
            <ArrowRight size={15} />
          </button>
        </div>

        {/* SINGLE SLEEK FROSTED STRIP WITH FLANKING ARROWS LIKE REFERENCE */}
        <div className="tech-strip-shell glass-panel">
          <button
            type="button"
            className="marquee-circle-btn tech-edge-arrow tech-edge-arrow--left"
            aria-label="Scroll technologies left"
            onClick={() => marquee.nudge(280)}
          >
            <ChevronLeft size={18} />
          </button>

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
                    className="tech-tile"
                    maxTilt={12}
                    glowColor={`${tech.color}2e`}
                  >
                    <div
                      className="tech-icon-box"
                      style={{
                        borderColor: `${tech.color}50`,
                        boxShadow: `0 0 20px ${tech.color}28`,
                      }}
                    >
                      <TechLogo id={tech.id} color={tech.color} size={28} />
                    </div>
                    <div className="tech-name">{tech.name}</div>
                  </TiltCard>
                </div>
              ))}
            </div>
          </div>

          <button
            type="button"
            className="marquee-circle-btn tech-edge-arrow tech-edge-arrow--right"
            aria-label="Scroll technologies right"
            onClick={() => marquee.nudge(-280)}
          >
            <ChevronRight size={18} />
          </button>
        </div>
      </div>

      {showAllModal && (
        <div
          className="project-modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label="All Technologies"
          onClick={() => setShowAllModal(false)}
        >
          <div className="glass-panel skills-modal" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              className="project-modal-close"
              aria-label="Close skills modal"
              onClick={() => setShowAllModal(false)}
            >
              <X size={20} />
            </button>
            <span className="section-pill">Complete Tech Stack</span>
            <h3 className="skills-modal-title">All Technologies &amp; Tools</h3>
            <div className="skills-modal-grid">
              {TECHNOLOGIES.map((tech) => (
                <div key={tech.id} className="skills-modal-item">
                  <div
                    className="tech-icon-box"
                    style={{ borderColor: `${tech.color}55` }}
                  >
                    <TechLogo id={tech.id} color={tech.color} size={24} />
                  </div>
                  <div>
                    <div className="tech-name">{tech.name}</div>
                    <div className="tech-cat">{tech.category}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default TechShowcase;
