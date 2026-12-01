import { motion } from "framer-motion";
import { Cpu, Network, Smartphone, Sparkles, Users } from "lucide-react";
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
      <div className="container-xl services-split">
        <div className="services-intro">
          <span className="section-pill">Services</span>
          <h2 className="services-heading">
            What I <span className="hero-name-cyan">Do</span>
          </h2>
          <p className="services-sub">
            Turning ideas into powerful, high-performance mobile experiences.
          </p>
        </div>

        <div className="services-row">
          {SERVICES.map((service, idx) => (
            <div key={service.id} data-parallax-stagger="true" style={{ height: "100%" }}>
              <motion.div
                style={{ height: "100%" }}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: idx * 0.07 }}
              >
                <TiltCard className="glass-panel glass-panel--interactive service-card" maxTilt={10}>
                  <div className="service-icon-orb">
                    <ServiceIcon name={service.icon} />
                  </div>
                  <h3 className="service-title">{service.title}</h3>
                  <p className="service-desc">{service.description}</p>
                </TiltCard>
              </motion.div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
