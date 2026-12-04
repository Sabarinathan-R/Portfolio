import { useState } from "react";
import {
  ArrowRight,
  BellRing,
  CalendarDays,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  FileSpreadsheet,
  FingerprintPattern,
  Globe,
  HardHat,
  MapPin,
  ScanFace,
  Search,
  Smartphone,
  Sparkles,
  X,
} from "lucide-react";
import { OTHER_PROJECTS, PROJECTS_ROW_1, PROJECTS_ROW_2 } from "../../data/portfolioData";
import { useMarquee } from "../../hooks/useMarquee";
import ModalPortal from "../ui/ModalPortal";
import TiltCard from "../ui/TiltCard";
import "./ProjectsSection.css";

const ALL_PROJECTS = [...PROJECTS_ROW_1, ...PROJECTS_ROW_2, ...OTHER_PROJECTS];

const DOMAIN_3D_SCENE_CONFIG = {
  merakaam: { PrimaryIcon: HardHat, SecondaryIcon: Globe, visualKind: "bars" },
  hrms: { PrimaryIcon: ScanFace, SecondaryIcon: MapPin, visualKind: "scan" },
  "velan-calendar": { PrimaryIcon: CalendarDays, SecondaryIcon: FileSpreadsheet, visualKind: "grid" },
  "ai-at-site": { PrimaryIcon: Sparkles, SecondaryIcon: HardHat, visualKind: "wave" },
  "cnx-leads": { PrimaryIcon: FingerprintPattern, SecondaryIcon: BellRing, visualKind: "bars" },
};

const DomainMiniScreenUi = ({ visualKind, accent }) => {
  if (visualKind === "scan") {
    return (
      <div className="phone-mini-scan" style={{ borderColor: `${accent}88` }}>
        <span className="phone-mini-scan-line" style={{ background: accent }} />
      </div>
    );
  }
  if (visualKind === "grid") {
    return (
      <div className="phone-mini-grid">
        {[0, 1, 2, 3, 4, 5].map((cell) => (
          <span
            key={cell}
            style={{
              background: cell === 2 || cell === 4 ? accent : `${accent}3d`,
            }}
          />
        ))}
      </div>
    );
  }
  if (visualKind === "wave") {
    return (
      <div className="phone-mini-bars phone-mini-bars--wave">
        {[42, 85, 60, 96, 52].map((h, i) => (
          <span key={i} style={{ height: `${h}%`, background: accent }} />
        ))}
      </div>
    );
  }
  return (
    <div className="phone-mini-bars">
      {[38, 62, 50, 82, 95].map((h, i) => (
        <span key={i} style={{ height: `${h}%`, background: accent }} />
      ))}
    </div>
  );
};

const ProjectMark = ({ project, size = "md" }) => {
  if (project.image) {
    return (
      <img
        src={project.image}
        alt={`${project.name} app icon`}
        className="project-phone-logo"
        loading="lazy"
        draggable={false}
      />
    );
  }
  const letters =
    project.monogram ||
    project.name
      .split(/\s+/)
      .map((w) => w[0])
      .join("")
      .slice(0, 3)
      .toUpperCase();

  return (
    <span
      className={`project-monogram-badge project-monogram-badge--${size}`}
      style={{
        background: `linear-gradient(135deg, ${project.accent || "#00F0FF"}, #2563EB 65%, #7C3AED)`,
      }}
    >
      {letters}
    </span>
  );
};

const ProjectCard = ({ project, onSelect, wasDragged }) => {
  const richScene = !project.cardVisual ? DOMAIN_3D_SCENE_CONFIG[project.id] : null;
  const hasPopArt = Boolean(project.cardVisual || richScene);

  return (
    <div className="project-slide">
      <TiltCard
        className={`glass-panel glass-panel--interactive project-card ${hasPopArt ? "project-card--art" : ""}`}
        maxTilt={7}
        glowColor="rgba(124, 58, 237, 0.22)"
        onClick={() => {
          if (!wasDragged()) onSelect(project);
        }}
      >
        <div className="project-card-backdrop" aria-hidden="true">
          <div className="project-card-bottom-glow" />
        </div>
        <div
          className={`project-card-grid ${hasPopArt ? "project-card-grid--art" : ""}`}
          role="button"
          tabIndex={0}
          aria-label={`View ${project.name} details`}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") {
              e.preventDefault();
              onSelect(project);
            }
          }}
        >
          {/* LEFT INFO — CLEAN LIKE REFERENCE */}
          <div className="project-card-info">
            <h3 className="project-title">{project.name}</h3>
            <p className="project-cat-line">{project.category}</p>
            <p className="project-desc">{project.shortDesc}</p>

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

          {/* RIGHT 3D VISUAL OR DOMAIN MOCKUP */}
          <div
            className={`project-device-stage ${hasPopArt ? "project-device-stage--art" : ""}`}
            aria-hidden="true"
          >
            <div
              className="project-device-glow"
              style={{
                background: `radial-gradient(circle, rgba(139, 92, 246, 0.55) 0%, ${project.accent}35 45%, transparent 72%)`,
              }}
            />
            {project.cardVisual ? (
              <div className="project-card-3d-wrap">
                <img
                  src={project.cardVisual}
                  alt=""
                  className="project-card-3d-art"
                  loading="lazy"
                  decoding="async"
                  draggable={false}
                />
                {project.image && (
                  <div
                    className="project-card-logo-3d"
                    style={{
                      boxShadow: `0 10px 22px rgba(0, 0, 0, 0.55), 0 0 16px ${project.accent || "#00F0FF"}55`,
                      borderColor: `${project.accent || "#38BDF8"}88`,
                    }}
                  >
                    <img
                      src={project.image}
                      alt=""
                      loading="lazy"
                      decoding="async"
                      draggable={false}
                    />
                  </div>
                )}
              </div>
            ) : richScene ? (
              <div className="project-rich-phone-stage">
                <div
                  className="project-phone-mockup project-phone-mockup--rich"
                  style={{
                    borderColor: `${project.accent || "#38BDF8"}88`,
                  }}
                >
                  <div className="project-phone-notch" />
                  <div className="project-phone-screen">
                    <div className="project-phone-ui-bar">
                      <span />
                      <span />
                    </div>
                    <div className="project-phone-logo-wrap project-phone-logo-wrap--compact">
                      <ProjectMark project={project} size="sm" />
                    </div>
                    <DomainMiniScreenUi
                      visualKind={richScene.visualKind}
                      accent={project.accent || "#00F0FF"}
                    />
                    <div className="project-phone-badge">
                      <Smartphone size={9} />
                      <span>{project.platform}</span>
                    </div>
                  </div>
                </div>
                <div
                  className="project-float-prop project-float-prop--primary"
                  style={{
                    borderColor: `${project.accent || "#00F0FF"}88`,
                    boxShadow: `0 12px 24px rgba(0, 0, 0, 0.6), 0 0 18px ${project.accent || "#00F0FF"}44`,
                    color: project.accent || "#00F0FF",
                  }}
                >
                  <richScene.PrimaryIcon size={22} />
                </div>
                <div
                  className="project-float-prop project-float-prop--secondary"
                  style={{
                    borderColor: `${project.accent || "#38BDF8"}66`,
                    boxShadow: `0 10px 20px rgba(0, 0, 0, 0.55), 0 0 14px ${project.accent || "#38BDF8"}33`,
                    color: "#e2e8f0",
                  }}
                >
                  <richScene.SecondaryIcon size={16} />
                </div>
              </div>
            ) : project.id === "expert-internal" || project.id === "living-brains" ? (
              <div className="project-laptop-mockup">
                <div className="project-laptop-screen">
                  <div className="project-phone-ui-bar">
                    <span />
                    <span />
                  </div>
                  <div className="project-laptop-logo-wrap">
                    <ProjectMark project={project} size="sm" />
                  </div>
                  <div className="project-phone-badge">
                    <span>{project.platform}</span>
                  </div>
                </div>
                <div className="project-laptop-base" />
              </div>
            ) : (
              <div className="project-phone-mockup">
                <div className="project-phone-notch" />
                <div className="project-phone-screen">
                  <div className="project-phone-ui-bar">
                    <span />
                    <span />
                  </div>
                  <div className="project-phone-logo-wrap">
                    <ProjectMark project={project} size="md" />
                  </div>
                  <div className="project-phone-ui-cards">
                    <div className="ui-skeleton-line" />
                    <div className="ui-skeleton-line ui-skeleton-line--short" />
                  </div>
                  <div className="project-phone-badge">
                    <Smartphone size={9} />
                    <span>{project.platform}</span>
                  </div>
                </div>
              </div>
            )}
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
  parallaxDir,
  onSelectProject,
}) => {
  const marquee = useMarquee({ speed, direction });
  const duplicated = [...projects, ...projects];

  return (
    <div data-parallax-row={parallaxDir}>
      <div className="project-row-shell" aria-label={rowLabel}>
      <button
        type="button"
        className="marquee-circle-btn project-edge-arrow project-edge-arrow--left"
        aria-label={`Scroll ${rowLabel} left`}
        onClick={() => marquee.nudge(410)}
      >
        <ChevronLeft size={18} />
      </button>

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

      <button
        type="button"
        className="marquee-circle-btn project-edge-arrow project-edge-arrow--right"
        aria-label={`Scroll ${rowLabel} right`}
        onClick={() => marquee.nudge(-410)}
      >
        <ChevronRight size={18} />
      </button>
      </div>
    </div>
  );
};

const ProjectDetailModal = ({ project, onClose }) => {
  if (!project) return null;

  return (
    <ModalPortal open={Boolean(project)} onClose={onClose} ariaLabel={project.name}>
      <div
        className="glass-panel project-modal"
        data-lenis-prevent="true"
        onClick={(e) => e.stopPropagation()}
      >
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
              <ProjectMark project={project} size="lg" />
            </div>
            <div className="project-modal-platform-pill">{project.platform}</div>
            <p className="project-modal-note">
              {project.image
                ? "Authentic application brand mark • Production release"
                : "Placeholder monogram • Add official app logo in portfolioData.js"}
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
              {!project.androidLink && !project.iosLink && (
                <span className="project-pending-pill">
                  Store link pending — editable in src/data/portfolioData.js
                </span>
              )}
            </div>
          </div>
        </div>
      </div>
    </ModalPortal>
  );
};

const AllProjectsModal = ({ open, onClose, onSelect }) => {
  const [filter, setFilter] = useState("All");
  const [query, setQuery] = useState("");

  if (!open) return null;

  const q = query.trim().toLowerCase();
  const filtered = ALL_PROJECTS.filter((p) => {
    const matchesPlatform =
      filter === "All"
        ? true
        : filter === "Featured"
          ? Boolean(p.featured)
          : filter === "Android"
            ? Boolean(p.androidLink)
            : Boolean(p.iosLink);
    if (!matchesPlatform) return false;
    if (!q) return true;
    return (
      p.name.toLowerCase().includes(q) ||
      p.category.toLowerCase().includes(q) ||
      p.stacks.some((s) => s.toLowerCase().includes(q))
    );
  });

  return (
    <ModalPortal open={open} onClose={onClose} ariaLabel="All Portfolio Projects">
      <div
        className="glass-panel all-projects-modal"
        data-lenis-prevent="true"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          className="project-modal-close"
          aria-label="Close all projects modal"
          onClick={onClose}
        >
          <X size={20} />
        </button>

        <div className="all-projects-head">
          <div>
            <span className="section-pill">Complete Portfolio</span>
            <h3 className="skills-modal-title">All Delivered Mobile Apps ({filtered.length})</h3>
          </div>
          <div className="all-projects-controls">
            <label className="all-projects-search">
              <Search size={15} />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search apps or tech..."
                aria-label="Search delivered mobile apps"
              />
            </label>
            <div className="all-projects-filters">
              {["All", "Featured", "Android", "iOS"].map((tab) => (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setFilter(tab)}
                  className={`filter-chip ${filter === tab ? "filter-chip--active" : ""}`}
                >
                  {tab}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="all-projects-grid">
          {filtered.map((proj) => (
            <button
              key={proj.id}
              type="button"
              className="all-project-item"
              onClick={() => {
                onClose();
                onSelect(proj);
              }}
            >
              <div className="all-project-thumb">
                <ProjectMark project={proj} size="sm" />
              </div>
              <div className="all-project-text">
                <strong>{proj.name}</strong>
                <span>{proj.category}</span>
                <small>{proj.platform}</small>
              </div>
            </button>
          ))}
        </div>
      </div>
    </ModalPortal>
  );
};

const ProjectsSection = () => {
  const [selectedProject, setSelectedProject] = useState(null);
  const [showAll, setShowAll] = useState(false);

  return (
    <section id="projects" className="section-wrap projects-section">
      <div className="container-xl">
        <div className="section-header section-header--row">
          <div>
            <span className="section-pill">My Projects</span>
            <h2 className="section-title">
              Featured <span className="hero-name-cyan">Projects</span>
            </h2>
            <p className="section-subtitle">
              A glimpse of production mobile apps I&apos;ve built and contributed to across Android &amp; iOS.
            </p>
          </div>

          <button
            type="button"
            className="btn-glass skills-explore-btn"
            onClick={() => setShowAll(true)}
          >
            <span>View All Projects</span>
            <ArrowRight size={15} />
          </button>
        </div>

        {/* TWO INDEPENDENT AUTO-SCROLLING ROWS */}
        <div className="projects-rows-stack">
          <ProjectMarqueeRow
            rowLabel="Flagship Super Apps, AI & Mobility Platforms"
            projects={PROJECTS_ROW_1}
            direction={-1}
            speed={0.62}
            parallaxDir="left"
            onSelectProject={setSelectedProject}
          />

          <ProjectMarqueeRow
            rowLabel="Healthcare, Enterprise CRM, Commerce & EdTech"
            projects={PROJECTS_ROW_2}
            direction={1}
            speed={0.54}
            parallaxDir="right"
            onSelectProject={setSelectedProject}
          />
        </div>
      </div>

      <ProjectDetailModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />

      <AllProjectsModal
        open={showAll}
        onClose={() => setShowAll(false)}
        onSelect={setSelectedProject}
      />
    </section>
  );
};

export default ProjectsSection;
