import { useEffect, useState } from "react";
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Layers,
  Pause,
  Play,
  Smartphone,
  X,
} from "lucide-react";
import { PROJECTS_ROW_1, PROJECTS_ROW_2 } from "../../data/portfolioData";
import { useMarquee } from "../../hooks/useMarquee";
import TiltCard from "../ui/TiltCard";
import "./ProjectsSection.css";

const ProjectCard = ({ project, onSelect, wasDragged }) => {
  return (
    <div className="project-slide">
      <TiltCard
        className="glass-panel glass-panel--interactive project-card"
        maxTilt={7}
        glowColor="rgba(0, 240, 255, 0.16)"
        onClick={() => {
          if (!wasDragged()) onSelect(project);
        }}
      >
        <div className="project-card-grid">
          {/* LEFT INFO */}
          <div className="project-card-info">
            <div className="project-meta-row">
              <span className="project-category">{project.category}</span>
              <span className="project-platform">{project.platform}</span>
            </div>

            <h3 className="project-title">{project.name}</h3>
            <p className="project-desc">{project.shortDesc}</p>

            <div className="project-stacks">
              {project.stacks.slice(0, 3).map((tag) => (
                <span key={tag} className="project-stack-pill">
                  {tag}
                </span>
              ))}
              {project.stacks.length > 3 && (
                <span className="project-stack-pill project-stack-pill--more">
                  +{project.stacks.length - 3}
                </span>
              )}
            </div>

            <div className="project-actions">
              <button
                type="button"
                className="project-view-btn"
                onClick={(e) => {
                  e.stopPropagation();
                  onSelect(project);
                }}
              >
                <span>View Project</span>
                <ArrowRight size={14} />
              </button>
            </div>
          </div>

          {/* RIGHT 3D DEVICE MOCKUP WITH AUTHENTIC APP ICON */}
          <div className="project-device-stage" aria-hidden="true">
            <div
              className="project-device-glow"
              style={{
                background: `radial-gradient(circle, ${project.accent}44 0%, rgba(37, 99, 235, 0.22) 45%, transparent 72%)`,
              }}
            />
            <div className="project-phone-mockup">
              <div className="project-phone-notch" />
              <div className="project-phone-screen">
                <div className="project-phone-ui-bar">
                  <span />
                  <span />
                </div>
                <div className="project-phone-logo-wrap">
                  <img
                    src={project.image}
                    alt={`${project.name} app icon`}
                    className="project-phone-logo"
                    loading="lazy"
                    draggable={false}
                  />
                </div>
                <div className="project-phone-ui-cards">
                  <div className="ui-skeleton-line" />
                  <div className="ui-skeleton-line ui-skeleton-line--short" />
                </div>
                <div className="project-phone-badge">
                  <Smartphone size={10} />
                  <span>{project.platform}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </TiltCard>
    </div>
  );
};

const ProjectMarqueeRow = ({
  rowLabel,
  projects,
  direction,
  speed,
  onSelectProject,
}) => {
  const [manualPause, setManualPause] = useState(false);
  const marquee = useMarquee({ speed: manualPause ? 0 : speed, direction });
  const duplicated = [...projects, ...projects];

  return (
    <div className="project-row-block">
      <div className="container-xl project-row-toolbar">
        <div className="project-row-label">
          <span className="project-row-dot" />
          <span>{rowLabel}</span>
          <small>({projects.length} Apps)</small>
        </div>

        <div className="project-row-controls">
          <button
            type="button"
            className="marquee-circle-btn"
            aria-label={`Pause or resume ${rowLabel}`}
            onClick={() => setManualPause((p) => !p)}
            title={manualPause ? "Resume auto-scroll" : "Pause auto-scroll"}
          >
            {manualPause ? <Play size={14} /> : <Pause size={14} />}
          </button>
          <button
            type="button"
            className="marquee-circle-btn"
            aria-label={`Scroll ${rowLabel} left`}
            onClick={() => marquee.nudge(410)}
          >
            <ChevronLeft size={18} />
          </button>
          <button
            type="button"
            className="marquee-circle-btn"
            aria-label={`Scroll ${rowLabel} right`}
            onClick={() => marquee.nudge(-410)}
          >
            <ChevronRight size={18} />
          </button>
        </div>
      </div>

      <div
        className={`project-marquee-viewport ${marquee.isDragging ? "is-dragging" : ""}`}
        ref={marquee.viewportRef}
        {...marquee.pointerHandlers}
      >
        <div className="marquee-fade marquee-fade--left" aria-hidden="true" />
        <div className="marquee-fade marquee-fade--right" aria-hidden="true" />

        <div className="project-marquee-track" ref={marquee.trackRef}>
          {duplicated.map((project, idx) => (
            <ProjectCard
              key={`${project.id}-${idx}`}
              project={project}
              onSelect={onSelectProject}
              wasDragged={marquee.wasDragged}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

const ProjectDetailModal = ({ project, onClose }) => {
  useEffect(() => {
    if (!project) return;
    const onKeyDown = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      className="project-modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label={project.name}
      onClick={onClose}
    >
      <div className="glass-panel project-modal" onClick={(e) => e.stopPropagation()}>
        <button
          type="button"
          className="project-modal-close"
          aria-label="Close project details"
          onClick={onClose}
        >
          <X size={20} />
        </button>

        <div className="project-modal-body">
          <div className="project-modal-visual">
            <div className="project-modal-icon-card">
              <img src={project.image} alt={project.name} />
            </div>
            <div className="project-modal-platform-pill">{project.platform}</div>
            <p className="project-modal-note">
              Authentic application brand mark • Production release
            </p>
          </div>

          <div className="project-modal-content">
            <span className="section-pill">{project.category}</span>
            <h3 className="project-modal-title">{project.name}</h3>
            <p className="project-modal-desc">{project.description}</p>

            {project.metrics && (
              <div className="project-modal-metrics">
                {project.metrics.map((metric) => (
                  <div key={metric} className="project-modal-metric">
                    {metric}
                  </div>
                ))}
              </div>
            )}

            <div className="project-modal-stacks">
              {project.stacks.map((stack) => (
                <span key={stack} className="project-stack-pill">
                  {stack}
                </span>
              ))}
            </div>

            <div className="project-modal-links">
              {project.androidLink && (
                <a
                  href={project.androidLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary"
                >
                  <span>Google Play Store</span>
                  <ExternalLink size={15} />
                </a>
              )}
              {project.iosLink && (
                <a
                  href={project.iosLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-glass"
                >
                  <span>Apple App Store</span>
                  <ExternalLink size={15} />
                </a>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const ProjectsSection = () => {
  const [selectedProject, setSelectedProject] = useState(null);

  return (
    <section id="projects" className="section-wrap projects-section">
      <div className="container-xl">
        <div className="section-header section-header--row">
          <div>
            <span className="section-pill">
              <Layers size={13} />
              <span>My Projects</span>
            </span>
            <h2 className="section-title">
              Featured <span className="gradient-text">Projects</span>
            </h2>
            <p className="section-subtitle">
              Production Android &amp; iOS applications delivered across AI automation, construction super apps, healthcare, logistics, CRM, and e-commerce. Hover any row to pause, drag to explore, or click to inspect store links.
            </p>
          </div>
        </div>
      </div>

      {/* TWO INDEPENDENT AUTO-SCROLLING ROWS */}
      <div className="projects-rows-stack">
        <ProjectMarqueeRow
          rowLabel="Row 01 • Flagship Super Apps, AI & Mobility Platforms"
          projects={PROJECTS_ROW_1}
          direction={-1}
          speed={0.62}
          onSelectProject={setSelectedProject}
        />

        <ProjectMarqueeRow
          rowLabel="Row 02 • Healthcare, Enterprise CRM, Commerce & EdTech"
          projects={PROJECTS_ROW_2}
          direction={1}
          speed={0.54}
          onSelectProject={setSelectedProject}
        />
      </div>

      <ProjectDetailModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
};

export default ProjectsSection;
