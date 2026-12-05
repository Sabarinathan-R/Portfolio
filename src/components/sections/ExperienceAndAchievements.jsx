import { motion } from "framer-motion";
import { Award, Briefcase, Globe, Layers, Rocket, ShieldCheck, Star, Users } from "lucide-react";
import { ACHIEVEMENTS, EXPERIENCE_TIMELINE, MEDIA } from "../../data/portfolioData";
import AnimatedCounter from "../ui/AnimatedCounter";
import TiltCard from "../ui/TiltCard";
import "./ExperienceAndAchievements.css";

const ExperienceAndAchievements = () => {
  return (
    <section id="experience" className="section-wrap exp-ach-section">
      <div className="container-xl exp-ach-grid">
        {/* LEFT PANEL: BIG 3D BRIEFCASE HERO BANNER + FULL-WIDTH TIMELINE */}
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
              <motion.div
                className="exp-timeline-line"
                initial={{ scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
                aria-hidden="true"
              />

              <div className="exp-milestones-grid">
                {EXPERIENCE_TIMELINE.map((item, idx) => (
                  <div key={item.id} className="exp-milestone-card">
                    <div className="exp-node-track">
                      <span className="exp-node-dot" />
                    </div>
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

        {/* RIGHT PANEL: BIG 3D TROPHY HERO BANNER + BALANCED STATS MATRIX */}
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
                {ACHIEVEMENTS.slice(0, 3).map((item, idx) => (
                  <TiltCard key={item.id} className="ach-mini-card" maxTilt={8}>
                    <div className="ach-mini-inner">
                      <div className="ach-mini-icon">
                        {idx === 0 && <Award size={19} />}
                        {idx === 1 && <Layers size={19} />}
                        {idx === 2 && <Star size={19} />}
                      </div>
                      <div className="ach-mini-val">
                        <AnimatedCounter target={item.value} suffix={item.suffix} />
                      </div>
                      <div className="ach-mini-label">{item.label}</div>
                    </div>
                  </TiltCard>
                ))}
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
