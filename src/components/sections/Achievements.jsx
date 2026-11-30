import { motion } from "framer-motion";
import { Award, Cpu, Layers, Rocket, ShieldCheck, Users } from "lucide-react";
import { ACHIEVEMENTS, MEDIA } from "../../data/portfolioData";
import AnimatedCounter from "../ui/AnimatedCounter";
import TiltCard from "../ui/TiltCard";
import "./Achievements.css";

const icons = [
  <Rocket size={20} key="r" />,
  <Layers size={20} key="l" />,
  <Cpu size={20} key="c" />,
  <Users size={20} key="u" />,
  <Award size={20} key="a" />,
  <ShieldCheck size={20} key="s" />,
];

const Achievements = () => {
  return (
    <section id="achievements" className="section-wrap">
      <div className="container-xl">
        <div className="glass-panel achievements-shell">
          <div className="achievements-left">
            <div className="section-header" style={{ marginBottom: "1.75rem" }}>
              <span className="section-pill">
                <Award size={13} />
                <span>Achievements</span>
              </span>
              <h2 className="section-title">
                Milestones &amp; <span className="gradient-text">Impact</span>
              </h2>
              <p className="section-subtitle">
                Verified delivery numbers across production mobile engineering, AI integration, team leadership, and multi-platform launches.
              </p>
            </div>

            <div className="achievements-grid">
              {ACHIEVEMENTS.map((item, idx) => (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.55, delay: idx * 0.08 }}
                >
                  <TiltCard className="achievement-card" maxTilt={9}>
                    <div className="achievement-icon">{icons[idx % icons.length]}</div>
                    <div className="achievement-value">
                      <AnimatedCounter target={item.value} suffix={item.suffix} />
                    </div>
                    <div className="achievement-label">{item.label}</div>
                    <div className="achievement-detail">{item.detail}</div>
                  </TiltCard>
                </motion.div>
              ))}
            </div>
          </div>

          <div className="achievements-right" aria-hidden="true">
            <div className="achievements-trophy-glow" />
            <img
              src={MEDIA.achievementsTrophy3D}
              alt="3D crystal achievement trophy"
              className="render-3d-blend achievements-trophy-img animate-float"
              loading="lazy"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Achievements;
