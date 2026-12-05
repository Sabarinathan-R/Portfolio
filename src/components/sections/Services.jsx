import { motion } from "framer-motion";
import { Cpu, Layers, Network, Smartphone, Sparkles, Users } from "lucide-react";
import { SERVICES } from "../../data/portfolioData";
import TiltCard from "../ui/TiltCard";
import "./Services.css";

const ServiceIcon = ({ name }) => {
  switch (name) {
    case "smartphone":
      return <Smartphone size={22} />;
    case "cpu":
      return <Cpu size={22} />;
    case "network":
      return <Network size={22} />;
    case "users":
      return <Users size={22} />;
    default:
      return <Sparkles size={22} />;
  }
};

const Services = () => {
  return (
    <section id="services" className="section-wrap services-section">
      <div className="container-xl">
        <div className="section-header section-header--row services-header">
          <div>
            <span className="section-pill">Services</span>
            <h2 className="section-title">
              What I <span className="hero-name-cyan">Do</span>
            </h2>
            <p className="section-subtitle">
              Turning ideas into scalable, production-ready mobile applications — from clean Flutter architecture to store launch.
            </p>
          </div>

          <div className="services-header-pill">
            <Layers size={15} />
            <span>End-to-End Mobile &amp; AI Engineering</span>
          </div>
        </div>

        <div className="services-bento">
          {SERVICES.map((service, idx) => {
            const isWide = idx >= 3;
            const indexLabel = String(idx + 1).padStart(2, "0");

            return (
              <motion.div
                key={service.id}
                className={isWide ? "service-slot service-slot--wide" : "service-slot service-slot--top"}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.18 }}
                transition={{ duration: 0.45, delay: idx * 0.06 }}
              >
                <TiltCard className="glass-panel glass-panel--interactive service-card" maxTilt={7}>
                  <div className="service-card-top">
                    <div className="service-icon-stage" aria-hidden="true">
                      <span className="service-icon-halo" />
                      <div className="service-icon-orb">
                        <ServiceIcon name={service.icon} />
                      </div>
                    </div>

                    <div className="service-meta-right">
                      <span className="service-tag-pill">{service.tag}</span>
                      <span className="service-index-num">{indexLabel}</span>
                    </div>
                  </div>

                  <div className="service-card-body">
                    <h3 className="service-title">{service.title}</h3>
                    <p className="service-desc">{service.description}</p>
                  </div>

                  {service.highlights && service.highlights.length > 0 && (
                    <div className="service-chips">
                      {service.highlights.map((item) => (
                        <span key={item} className="service-chip">
                          {item}
                        </span>
                      ))}
                    </div>
                  )}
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
