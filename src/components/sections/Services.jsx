import { motion } from "framer-motion";
import { Cpu, Network, Smartphone, Sparkles, Users, Wrench } from "lucide-react";
import { SERVICES } from "../../data/portfolioData";
import TiltCard from "../ui/TiltCard";
import "./Services.css";

const ServiceIcon = ({ name }) => {
  switch (name) {
    case "smartphone":
      return <Smartphone size={26} />;
    case "cpu":
      return <Cpu size={26} />;
    case "network":
      return <Network size={26} />;
    case "users":
      return <Users size={26} />;
    default:
      return <Sparkles size={26} />;
  }
};

const Services = () => {
  return (
    <section id="services" className="section-wrap">
      <div className="container-xl">
        <div className="section-header">
          <span className="section-pill">
            <Wrench size={13} />
            <span>Services</span>
          </span>
          <h2 className="section-title">
            What I <span className="gradient-text">Do</span>
          </h2>
          <p className="section-subtitle">
            Turning product vision into high-speed, maintainable Android and iOS experiences.
          </p>
        </div>

        <div className="services-grid">
          {SERVICES.map((service, idx) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.55, delay: idx * 0.08 }}
            >
              <TiltCard className="glass-panel glass-panel--interactive service-card" maxTilt={9}>
                <div className="service-card-top">
                  <div className="service-icon-orb">
                    <ServiceIcon name={service.icon} />
                  </div>
                  <span className="service-tag">{service.tag}</span>
                </div>

                <h3 className="service-title">{service.title}</h3>
                <p className="service-desc">{service.description}</p>
              </TiltCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
