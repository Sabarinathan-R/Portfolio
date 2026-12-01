import { motion } from "framer-motion";
import { Award, Briefcase, Layers, Rocket, Star, Users } from "lucide-react";
import { ACHIEVEMENTS, EXPERIENCE_TIMELINE, MEDIA } from "../../data/portfolioData";
import AnimatedCounter from "../ui/AnimatedCounter";
import TiltCard from "../ui/TiltCard";
import "./ExperienceAndAchievements.css";

const ExperienceAndAchievements = () => {
  return (
    <section id="experience" className="section-wrap exp-ach-section">
      <div className="container-xl exp-ach-grid">
        {/* LEFT PANEL: 3D BRIEFCASE LEFT + PROFESSIONAL EXPERIENCE TIMELINE */}
        <div data-parallax-card="true" style={{ height: "100%" }}>
          <motion.div
            className="glass-panel exp-panel"
            style={{ height: "100%" }}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65 }}
          >
            <div
              className="exp-briefcase-col"
              data-parallax-depth="52"
              data-parallax-rotate="6"
              aria-hidden="true"
            >
            <img
              src={MEDIA.experienceBriefcase3D}
              alt=""
              className="render-3d-blend exp-briefcase-img animate-float"
              loading="lazy"
            />
          </div>

          <div className="exp-main-col">
            <div className="exp-header">
              <span className="section-pill">My Journey</span>
              <h2 className="exp-title">
                Professional <span className="hero-name-cyan">Experience</span>
              </h2>
              <p className="exp-subtitle">
                Building scalable mobile solutions and leading Flutter engineering teams.
              </p>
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
                  <div key={item.id} className="exp-milestone">
                    <div className="exp-node-track">
                      <span className="exp-node-dot" />
                    </div>
                    <span className="exp-node-period">{item.period}</span>
                    <h3 className="exp-node-role">{item.role}</h3>
                    <div className="exp-node-org">{item.organization}</div>
                    <p className="exp-node-desc">{item.highlights[0]}</p>
                    {idx === 0 && (
                      <span className="exp-node-badge">
                        <Briefcase size={11} />
                        <span>{item.badge}</span>
                      </span>
                    )}
                    {idx === 1 && (
                      <span className="exp-node-badge">
                        <Users size={11} />
                        <span>{item.badge}</span>
                      </span>
                    )}
                    {idx === 2 && (
                      <span className="exp-node-badge">
                        <Rocket size={11} />
                        <span>{item.badge}</span>
                      </span>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
          </motion.div>
        </div>

        {/* RIGHT PANEL: ACHIEVEMENTS + 3D TROPHY RIGHT */}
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
          <div className="ach-content">
            <span className="section-pill">Achievements</span>
            <h2 className="exp-title">
              Milestones &amp; <span className="hero-name-cyan">Highlights</span>
            </h2>

            <div className="ach-cards-row">
              {ACHIEVEMENTS.slice(0, 3).map((item, idx) => (
                <TiltCard key={item.id} className="ach-mini-card" maxTilt={8}>
                  <div className="ach-mini-icon">
                    {idx === 0 && <Award size={18} />}
                    {idx === 1 && <Layers size={18} />}
                    {idx === 2 && <Star size={18} />}
                  </div>
                  <div className="ach-mini-val">
                    <AnimatedCounter target={item.value} suffix={item.suffix} />
                  </div>
                  <div className="ach-mini-label">{item.label}</div>
                </TiltCard>
              ))}
            </div>

            <div className="ach-extra-pills">
              {ACHIEVEMENTS.slice(3).map((extra) => (
                <div key={extra.id} className="ach-extra-pill">
                  <Users size={13} />
                  <strong>
                    {extra.value}
                    {extra.suffix}
                  </strong>
                  <span>{extra.label}</span>
                </div>
              ))}
            </div>
          </div>

          <div
            className="ach-trophy-col"
            data-parallax-depth="-48"
            data-parallax-rotate="-5"
            aria-hidden="true"
          >
            <img
              src={MEDIA.achievementsTrophy3D}
              alt=""
              className="render-3d-blend ach-trophy-img animate-float"
              loading="lazy"
            />
          </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default ExperienceAndAchievements;
