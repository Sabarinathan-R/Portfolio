import { motion } from "framer-motion";
import { Briefcase, Globe, Rocket, ShieldCheck, Users } from "lucide-react";
import { ACHIEVEMENTS, EXPERIENCE_TIMELINE, MEDIA } from "../../data/portfolioData";
import AnimatedCounter from "../ui/AnimatedCounter";
import TiltCard from "../ui/TiltCard";
import "./ExperienceAndAchievements.css";

const ACHIEVEMENT_3D_MEDIA = [
  {
    src: MEDIA.achExp3D,
    glow: "rgba(250, 204, 21, 0.34)",
  },
  {
    src: MEDIA.achApps3D,
    glow: "rgba(56, 189, 248, 0.36)",
  },
  {
    src: MEDIA.achPerf3D,
    glow: "rgba(0, 240, 255, 0.38)",
  },
];

const ExperienceAndAchievements = () => {
  return (
    <section id="experience" className="section-wrap exp-ach-section">
      <div className="container-xl exp-ach-grid">
        {/* LEFT PANEL: BIG 3D BRIEFCASE HERO BANNER + CLEAN CONNECTED TIMELINE */}
        <div data-parallax-card="true" style={{ height: "100%" }}>
          <motion.div
            className="glass-panel exp-panel"
            style={{ height: "100%" }}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65 }}
          >
            <div className="exp-hero-banner">
              <div className="exp-header">
                <span className="section-pill">My Journey</span>
                <h2 className="exp-title">
                  Professional <span className="hero-name-cyan">Experience</span>
                </h2>
                <p className="exp-subtitle">
                  Building scalable mobile solutions and leading Flutter engineering teams across Android &amp; iOS.
                </p>
                <div className="exp-active-strip">
                  <span className="exp-active-dot" aria-hidden="true" />
                  <span>Lead Mobile Engineer • Play Console &amp; App Store</span>
                </div>
              </div>

              <div
                className="exp-briefcase-stage"
                data-parallax-depth="52"
                data-parallax-rotate="6"
                aria-hidden="true"
              >
                <div className="exp-stage-aura" />
                <img
                  src={MEDIA.experienceBriefcase3D}
                  alt=""
                  className="render-3d-blend exp-briefcase-img animate-float"
                  loading="lazy"
                />
              </div>
            </div>

            <div className="exp-timeline-wrap">
              {/* CLEAN HORIZONTAL TRACK ABOVE CARDS (EXACT DOT-1 TO DOT-3 SPAN) */}
              <div className="exp-rail-row" aria-hidden="true">
                <motion.div
                  className="exp-timeline-line"
                  initial={{ scaleX: 0 }}
                  whileInView={{ scaleX: 1 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
                />
                {EXPERIENCE_TIMELINE.map((item) => (
                  <div key={item.id} className="exp-rail-col">
                    <span className="exp-node-dot" />
                    <span className="exp-node-stem" />
                  </div>
                ))}
              </div>

              <div className="exp-milestones-grid">
                {EXPERIENCE_TIMELINE.map((item, idx) => (
                  <div key={item.id} className="exp-milestone-card">
                    <span className="exp-mobile-dot" aria-hidden="true" />
                    <span className="exp-node-period">{item.period}</span>
                    <h3 className="exp-node-role">{item.role}</h3>
                    <div className="exp-node-org">{item.organization}</div>
                    <p className="exp-node-desc">{item.highlights[0]}</p>
                    <span className="exp-node-badge">
                      {idx === 0 && <Briefcase size={11} />}
                      {idx === 1 && <Users size={11} />}
                      {idx === 2 && <Rocket size={11} />}
                      <span>{item.badge}</span>
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>

        {/* RIGHT PANEL: BIG 3D TROPHY + 3D OBJECTS ON MILESTONE CARDS */}
        <div data-parallax-card="true" style={{ height: "100%" }}>
          <motion.div
            id="achievements"
            className="glass-panel ach-panel"
            style={{ height: "100%" }}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65, delay: 0.1 }}
          >
            <div className="ach-hero-banner">
              <div className="ach-header">
                <span className="section-pill">Achievements</span>
                <h2 className="exp-title">
                  Milestones &amp; <span className="hero-name-cyan">Highlights</span>
                </h2>
                <p className="exp-subtitle">
                  Verified store delivery, team execution, and measurable production gains.
                </p>
              </div>

              <div
                className="ach-trophy-stage"
                data-parallax-depth="-48"
                data-parallax-rotate="-5"
                aria-hidden="true"
              >
                <div className="ach-stage-aura" />
                <img
                  src={MEDIA.achievementsTrophy3D}
                  alt=""
                  className="render-3d-blend ach-trophy-img animate-float"
                  loading="lazy"
                />
              </div>
            </div>

            <div className="ach-metrics-stack">
              <div className="ach-cards-row">
                {ACHIEVEMENTS.slice(0, 3).map((item, idx) => {
                  const visual = ACHIEVEMENT_3D_MEDIA[idx];
                  return (
                    <TiltCard
                      key={item.id}
                      className="ach-mini-card"
                      maxTilt={9}
                      glowColor={visual.glow}
                    >
                      <div className="ach-mini-inner">
                        <div className="ach-mini-3d-wrap" aria-hidden="true">
                          <span
                            className="ach-mini-3d-glow"
                            style={{
                              background: `radial-gradient(circle, ${visual.glow} 0%, transparent 72%)`,
                            }}
                          />
                          <img
                            src={visual.src}
                            alt=""
                            className="ach-mini-3d-img"
                            loading="lazy"
                            draggable={false}
                          />
                        </div>
                        <div className="ach-mini-val">
                          <AnimatedCounter target={item.value} suffix={item.suffix} />
                        </div>
                        <div className="ach-mini-label">{item.label}</div>
                      </div>
                    </TiltCard>
                  );
                })}
              </div>

              <div className="ach-extra-grid">
                {ACHIEVEMENTS.slice(3).map((extra, idx) => (
                  <div key={extra.id} className="ach-extra-pill">
                    {idx === 0 && <Users size={14} />}
                    {idx === 1 && <Globe size={14} />}
                    {idx === 2 && <ShieldCheck size={14} />}
                    <div className="ach-extra-copy">
                      <strong>
                        {extra.value}
                        {extra.suffix}
                      </strong>
                      <span>{extra.label}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default ExperienceAndAchievements;
