import { motion } from "framer-motion";
import { Briefcase, CheckCircle2 } from "lucide-react";
import { EXPERIENCE_TIMELINE, MEDIA } from "../../data/portfolioData";
import TiltCard from "../ui/TiltCard";
import "./Experience.css";

const Experience = () => {
  return (
    <section id="experience" className="section-wrap">
      <div className="container-xl">
        <div className="experience-header-grid">
          <div className="section-header" style={{ marginBottom: 0 }}>
            <span className="section-pill">
              <Briefcase size={13} />
              <span>My Journey</span>
            </span>
            <h2 className="section-title">
              Professional <span className="gradient-text">Experience</span>
            </h2>
            <p className="section-subtitle">
              From engineering foundations in B.Tech Information Technology to leading a 5-member Flutter squad and shipping 25+ production applications.
            </p>
          </div>

          <div className="experience-briefcase-wrap animate-float" aria-hidden="true">
            <img
              src={MEDIA.experienceBriefcase3D}
              alt=""
              className="render-3d-blend experience-briefcase-img"
              loading="lazy"
            />
          </div>
        </div>

        <div className="timeline-wrapper">
          <motion.div
            className="timeline-beam"
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
            aria-hidden="true"
          />

          <div className="timeline-grid">
            {EXPERIENCE_TIMELINE.map((item, idx) => (
              <motion.div
                key={item.id}
                className="timeline-item"
                initial={{ opacity: 0, y: 26 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.65, delay: idx * 0.14 }}
              >
                <div className="timeline-node-wrap" aria-hidden="true">
                  <span className="timeline-node-ping" />
                  <span className="timeline-node-core" />
                </div>

                <TiltCard className="glass-panel glass-panel--interactive timeline-card" maxTilt={6}>
                  <div className="timeline-card-top">
                    <span className="timeline-period">{item.period}</span>
                    <span className="timeline-badge">{item.badge}</span>
                  </div>

                  <h3 className="timeline-role">{item.role}</h3>
                  <div className="timeline-org">{item.organization}</div>

                  <p className="timeline-summary">{item.summary}</p>

                  <ul className="timeline-highlights">
                    {item.highlights.map((hl) => (
                      <li key={hl}>
                        <CheckCircle2 size={14} className="timeline-check" />
                        <span>{hl}</span>
                      </li>
                    ))}
                  </ul>
                </TiltCard>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;
