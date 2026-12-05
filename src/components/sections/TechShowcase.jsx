import { useMemo, useState } from "react";
import { ArrowRight, ChevronLeft, ChevronRight, Search, Sparkles, X } from "lucide-react";
import { TECHNOLOGIES } from "../../data/portfolioData";
import { useMarquee } from "../../hooks/useMarquee";
import ModalPortal from "../ui/ModalPortal";
import TechLogo from "../ui/TechLogo";
import TiltCard from "../ui/TiltCard";
import "./TechShowcase.css";

const SKILL_GROUPS = [
  {
    id: "all",
    label: "All Stack",
    ids: null,
  },
  {
    id: "mobile",
    label: "Flutter & Architecture",
    ids: new Set([
      "flutter",
      "dart",
      "getx",
      "bloc",
      "riverpod",
      "provider",
      "cubit",
      "cleanarch",
      "i18n",
      "deeplinking",
      "offline",
      "storeops",
      "devtools",
    ]),
  },
  {
    id: "ai",
    label: "AI & Computer Vision",
    ids: new Set(["gemini", "onnx", "tensorflow", "mlkit", "python"]),
  },
  {
    id: "realtime",
    label: "Realtime, Maps & Payments",
    ids: new Set(["agora", "websockets", "maps", "razorpay", "cashfree", "appleiap", "biometric"]),
  },
  {
    id: "backend",
    label: "Backend, DB & Cloud",
    ids: new Set(["firebase", "nodejs", "laravel", "aws", "supabase", "rest", "mongodb", "mysql", "git", "cicd"]),
  },
];

const ROW_1_IDS = new Set([
  ...SKILL_GROUPS[1].ids,
  ...SKILL_GROUPS[2].ids,
]);

const TechCard = ({ tech, onClick, compact = false }) => (
  <TiltCard
    className={`tech-bento-card ${compact ? "tech-bento-card--grid" : ""}`}
    maxTilt={10}
    glowColor={`${tech.color}2b`}
    onClick={onClick}
    style={{ "--tech-accent": tech.color }}
  >
    <span
      className="tech-card-topline"
      style={{
        background: `linear-gradient(90deg, transparent, ${tech.color}, transparent)`,
      }}
      aria-hidden="true"
    />
    <div
      className="tech-bento-icon"
      style={{
        background: `radial-gradient(circle at 35% 30%, ${tech.color}26, rgba(6, 14, 38, 0.96) 76%)`,
        borderColor: `${tech.color}55`,
        boxShadow: `0 8px 20px rgba(0, 0, 0, 0.45), 0 0 18px ${tech.color}26`,
      }}
    >
      <TechLogo id={tech.id} color={tech.color} size={28} />
    </div>
    <div className="tech-bento-meta">
      <div className="tech-bento-name">{tech.name}</div>
      <div className="tech-bento-cat">{tech.category}</div>
    </div>
  </TiltCard>
);

const TechMarqueeRow = ({ items, direction, speed, parallaxDir, label, onSelectTech }) => {
  const marquee = useMarquee({ speed, direction });
  const duplicated = [...items, ...items];

  return (
    <div data-parallax-row={parallaxDir}>
      <div className="tech-row-shell" aria-label={label}>
        <button
          type="button"
          className="marquee-circle-btn tech-edge-arrow tech-edge-arrow--left"
          aria-label={`Scroll ${label} left`}
          onClick={() => marquee.nudge(320)}
        >
          <ChevronLeft size={17} />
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
                <TechCard
                  tech={tech}
                  onClick={() => {
                    if (!marquee.wasDragged()) onSelectTech();
                  }}
                />
              </div>
            ))}
          </div>
        </div>

        <button
          type="button"
          className="marquee-circle-btn tech-edge-arrow tech-edge-arrow--right"
          aria-label={`Scroll ${label} right`}
          onClick={() => marquee.nudge(-320)}
        >
          <ChevronRight size={17} />
        </button>
      </div>
    </div>
  );
};

const TechShowcase = () => {
  const [activeGroup, setActiveGroup] = useState("all");
  const [showAllModal, setShowAllModal] = useState(false);
  const [modalGroup, setModalGroup] = useState("all");
  const [modalQuery, setModalQuery] = useState("");

  const row1Techs = useMemo(
    () => TECHNOLOGIES.filter((t) => ROW_1_IDS.has(t.id)),
    []
  );
  const row2Techs = useMemo(
    () => TECHNOLOGIES.filter((t) => !ROW_1_IDS.has(t.id)),
    []
  );

  const selectedItems = useMemo(() => {
    const group = SKILL_GROUPS.find((g) => g.id === activeGroup);
    if (!group || !group.ids) return TECHNOLOGIES;
    return TECHNOLOGIES.filter((t) => group.ids.has(t.id));
  }, [activeGroup]);

  const modalFiltered = useMemo(() => {
    const group = SKILL_GROUPS.find((g) => g.id === modalGroup);
    const q = modalQuery.trim().toLowerCase();
    return TECHNOLOGIES.filter((t) => {
      if (group && group.ids && !group.ids.has(t.id)) return false;
      if (!q) return true;
      return (
        t.name.toLowerCase().includes(q) ||
        t.category.toLowerCase().includes(q)
      );
    });
  }, [modalGroup, modalQuery]);

  const openModalWithCurrentGroup = () => {
    setModalGroup(activeGroup);
    setShowAllModal(true);
  };

  return (
    <section id="skills" className="section-wrap skills-section">
      <div className="container-xl">
        <div className="section-header section-header--row">
          <div>
            <span className="section-pill">
              <Sparkles size={12} />
              <span>My Skills • {TECHNOLOGIES.length} Production Technologies</span>
            </span>
            <h2 className="section-title">
              Technologies I <span className="gradient-text">Work With</span>
            </h2>
            <p className="section-subtitle">
              Production-tested stack honed across 3+ years &amp; 25+ shipped Android/iOS applications.
            </p>
          </div>

          <button
            type="button"
            className="btn-glass skills-explore-btn"
            onClick={openModalWithCurrentGroup}
          >
            <span>Explore All Skills ({TECHNOLOGIES.length})</span>
            <ArrowRight size={15} />
          </button>
        </div>

        {/* DOMAIN FILTER TABS FOR INSTANT BROWSING */}
        <div className="tech-filter-bar" role="tablist" aria-label="Filter technologies by category">
          {SKILL_GROUPS.map((group) => {
            const count = group.ids ? group.ids.size : TECHNOLOGIES.length;
            const active = activeGroup === group.id;
            return (
              <button
                key={group.id}
                type="button"
                role="tab"
                aria-selected={active}
                className={`tech-filter-tab ${active ? "tech-filter-tab--active" : ""}`}
                onClick={() => setActiveGroup(group.id)}
              >
                <span>{group.label}</span>
                <span className="tech-filter-count">{count}</span>
              </button>
            );
          })}
        </div>

        {activeGroup === "all" ? (
          <div className="tech-streams-stack">
            <TechMarqueeRow
              items={row1Techs}
              direction={-1}
              speed={0.56}
              parallaxDir="left"
              label="Flutter Architecture and AI Technologies"
              onSelectTech={openModalWithCurrentGroup}
            />
            <TechMarqueeRow
              items={row2Techs}
              direction={1}
              speed={0.48}
              parallaxDir="right"
              label="Realtime Cloud Payments and Backend Technologies"
              onSelectTech={openModalWithCurrentGroup}
            />
          </div>
        ) : (
          <div className="tech-bento-grid">
            {selectedItems.map((tech) => (
              <TechCard
                key={tech.id}
                tech={tech}
                compact
                onClick={openModalWithCurrentGroup}
              />
            ))}
          </div>
        )}
      </div>

      <ModalPortal
        open={showAllModal}
        onClose={() => setShowAllModal(false)}
        ariaLabel="All Technologies"
      >
        <div
          className="glass-panel skills-modal"
          data-lenis-prevent="true"
          onClick={(e) => e.stopPropagation()}
        >
          <button
            type="button"
            className="project-modal-close"
            aria-label="Close skills modal"
            onClick={() => setShowAllModal(false)}
          >
            <X size={20} />
          </button>

          <div className="skills-modal-head">
            <div>
              <span className="section-pill">Complete Tech Stack</span>
              <h3 className="skills-modal-title">
                All Technologies &amp; Tools ({modalFiltered.length})
              </h3>
            </div>

            <label className="all-projects-search">
              <Search size={15} />
              <input
                type="search"
                value={modalQuery}
                onChange={(e) => setModalQuery(e.target.value)}
                placeholder="Search skills or tools..."
                aria-label="Search skills or tools"
              />
            </label>
          </div>

          <div className="skills-modal-tabs">
            {SKILL_GROUPS.map((group) => (
              <button
                key={group.id}
                type="button"
                className={`filter-chip ${modalGroup === group.id ? "filter-chip--active" : ""}`}
                onClick={() => setModalGroup(group.id)}
              >
                {group.label}
              </button>
            ))}
          </div>

          <div className="skills-modal-grid">
            {modalFiltered.map((tech) => (
              <div
                key={tech.id}
                className="skills-modal-item"
                style={{ "--tech-accent": tech.color }}
              >
                <div
                  className="tech-bento-icon tech-bento-icon--sm"
                  style={{
                    background: `radial-gradient(circle at 35% 30%, ${tech.color}26, rgba(6, 14, 38, 0.96) 76%)`,
                    borderColor: `${tech.color}55`,
                    boxShadow: `0 0 16px ${tech.color}22`,
                  }}
                >
                  <TechLogo id={tech.id} color={tech.color} size={24} />
                </div>
                <div className="tech-bento-meta">
                  <div className="tech-bento-name">{tech.name}</div>
                  <div className="tech-bento-cat">{tech.category}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </ModalPortal>
    </section>
  );
};

export default TechShowcase;
