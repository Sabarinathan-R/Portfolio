import { motion } from "framer-motion";
import { Cpu, Network, Smartphone, Sparkles, Users } from "lucide-react";
import { SERVICES } from "../../data/portfolioData";
import TiltCard from "../ui/TiltCard";
import "./Services.css";

const ServiceIcon = ({ name }) => {
  switch (name) {
    case "smartphone":
      return <Smartphone size={19} />;
    case "cpu":
      return <Cpu size={19} />;
    case "network":
      return <Network size={19} />;
    case "users":
      return <Users size={19} />;
    default:
      return <Sparkles size={19} />;
  }
};

const Services = () => {
  return (
    <section id="services" className="section-wrap services-section">
      <div className="container-xl">
        <div className="services-header">
          <div className="services-header-main">
            <span className="section-pill">Services</span>
            <h2 className="services-heading">
              What I <span className="hero-name-cyan">Do</span>
            </h2>
          </div>
          <p className="services-sub">
            Focused mobile engineering from architecture to store delivery.
          </p>
        </div>

        <div className="services-grid">
          {SERVICES.map((service, idx) => {
            const indexLabel = String(idx + 1).padStart(2, "0");

            return (
              <motion.div
                key={service.id}
                className="service-slot"
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.4, delay: idx * 0.05 }}
              >
                <TiltCard className="glass-panel glass-panel--interactive service-card" maxTilt={8}>
                  <div className="service-card-top">
                    <div className="service-icon-orb" aria-hidden="true">
                      <ServiceIcon name={service.icon} />
                    </div>
                    <span className="service-index-num">{indexLabel}</span>
                  </div>

                  <h3 className="service-title">{service.title}</h3>
                  <p className="service-desc">{service.description}</p>

                  <div className="service-tag-footer">
                    <span className="service-tag-dot" aria-hidden="true" />
                    <span className="service-tag-text">{service.tag}</span>
                  </div>
                </TiltCard>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Services;
