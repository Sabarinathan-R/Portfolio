import { useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Briefcase,
  Mail,
  Phone,
  Rocket,
  Users,
} from "lucide-react";
import { MEDIA, PROFILE } from "../../data/portfolioData";
import TiltCard from "../ui/TiltCard";
import AnimatedCounter from "../ui/AnimatedCounter";
import { GitHubIcon, InstagramIcon, LinkedInIcon, WhatsAppIcon } from "../ui/TechLogo";
import "./Hero.css";

const StatIcon = ({ type }) => {
  if (type === "briefcase") return <Briefcase size={20} />;
  if (type === "rocket") return <Rocket size={20} />;
  return <Users size={20} />;
};

const SocialIcon = ({ type }) => {
  if (type === "linkedin") return <LinkedInIcon size={17} />;
  if (type === "github") return <GitHubIcon size={17} />;
  if (type === "instagram") return <InstagramIcon size={17} />;
  if (type === "whatsapp") return <WhatsAppIcon size={17} />;
  return <Phone size={17} />;
};

const Hero = () => {
  const [parallax, setParallax] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e) => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    setParallax({ x: nx * 24, y: ny * 18 });
  };

  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section id="home" className="hero-section" onMouseMove={handleMouseMove}>
      <div
        className="hero-glow-wave hero-glow-wave--left"
        style={{ transform: `translate3d(${-parallax.x * 1.4}px, ${-parallax.y * 1.2}px, 0)` }}
        aria-hidden="true"
      />
      <div
        className="hero-glow-wave hero-glow-wave--right"
        style={{ transform: `translate3d(${parallax.x * 1.5}px, ${parallax.y * 1.3}px, 0)` }}
        aria-hidden="true"
      />

      <div className="container-xl hero-grid">
        {/* LEFT COLUMN */}
        <div data-parallax="hero-left">
          <div
            style={{
              transform: `translate3d(${(-parallax.x * 0.35).toFixed(2)}px, ${(-parallax.y * 0.25).toFixed(2)}px, 0)`,
              transition: "transform 0.22s ease-out",
            }}
          >
            <motion.div
              className="hero-left"
              initial={{ opacity: 0, y: 26 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
            >
          <div className="hero-greeting">
            <span aria-hidden="true">👋</span>
            <span>{PROFILE.greeting}</span>
          </div>

          <h1 className="hero-name hero-name-cyan">
            {PROFILE.name}
          </h1>

          <p className="hero-role">{PROFILE.title}</p>

          <p className="hero-description">{PROFILE.heroIntro}</p>

          <div className="hero-cta-row">
            <button
              type="button"
              onClick={() => scrollToSection("projects")}
              className="btn-primary hero-cta-primary"
            >
              <span>View My Projects</span>
              <ArrowRight size={17} />
            </button>

            <button
              type="button"
              onClick={() => scrollToSection("contact")}
              className="btn-glass hero-cta-secondary"
            >
              <Mail size={16} />
              <span>Contact Me</span>
            </button>
          </div>

          <div className="hero-socials">
            {PROFILE.socials.map((soc) => (
              <a
                key={soc.name}
                href={soc.url}
                target={soc.icon === "phone" ? undefined : "_blank"}
                rel={soc.icon === "phone" ? undefined : "noopener noreferrer"}
                aria-label={soc.name}
                title={soc.name}
                className={`hero-social-pill ${
                  soc.icon === "whatsapp" ? "hero-social-pill--whatsapp" : ""
                }`}
              >
                <SocialIcon type={soc.icon} />
              </a>
            ))}
          </div>
            </motion.div>
          </div>
        </div>

        {/* RIGHT COLUMN — BESPOKE 3D HERO CENTERPIECE ARTWORK + STAT CARDS */}
        <motion.div
          className="hero-right"
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.85, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="hero-stage-parallax" data-parallax="hero-stage">
            <div
              className="hero-stage"
              style={{
                transform: `perspective(1200px) translate3d(${(parallax.x * 0.85).toFixed(2)}px, ${(parallax.y * 0.68).toFixed(2)}px, 0) rotateY(${(parallax.x * 0.48).toFixed(2)}deg) rotateX(${(-parallax.y * 0.44).toFixed(2)}deg)`,
              }}
            >
              <img
                src={MEDIA.heroCenterpiece3D}
                alt="Sabarinathan R — Senior Flutter Developer 3D portrait with Flutter emblem and glowing orbital energy rings"
                className="hero-artwork-img"
              />
            </div>
          </div>

          {/* 3D Glassmorphism Statistics Column */}
          <div className="hero-stats-col" data-parallax="hero-stats">
            {PROFILE.heroStats.map((stat, idx) => (
              <div
                key={stat.label}
                style={{
                  transform: `translate3d(${(-parallax.x * (0.28 + idx * 0.14)).toFixed(2)}px, ${(-parallax.y * (0.2 + idx * 0.1)).toFixed(2)}px, 0)`,
                  transition: "transform 0.2s ease-out",
                }}
              >
                <motion.div
                  initial={{ opacity: 0, x: 24 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.55, delay: 0.22 + idx * 0.1 }}
                >
                  <TiltCard className="glass-panel glass-panel--interactive hero-stat-card" maxTilt={10}>
                    <div className="hero-stat-inner">
                      <div className={`hero-stat-icon hero-stat-icon--${stat.icon}`}>
                        <StatIcon type={stat.icon} />
                      </div>
                      <div>
                        <div className="hero-stat-value">
                          <AnimatedCounter target={stat.value} suffix={stat.suffix} />
                        </div>
                        <div className="hero-stat-label">{stat.label}</div>
                      </div>
                    </div>
                  </TiltCard>
                </motion.div>
              </div>
            ))}

            <div className="hero-motto">
              <span>Build • Innovate • Grow</span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
