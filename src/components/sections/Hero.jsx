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
import HeroOrbit3D from "../three/HeroOrbit3D";
import TiltCard from "../ui/TiltCard";
import AnimatedCounter from "../ui/AnimatedCounter";
import { FlutterLogo, GitHubIcon, InstagramIcon, LinkedInIcon } from "../ui/TechLogo";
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
  return <Phone size={17} />;
};

const Hero = () => {
  const [parallax, setParallax] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e) => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    setParallax({ x: nx * 16, y: ny * 12 });
  };

  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section id="home" className="hero-section" onMouseMove={handleMouseMove}>
      {/* Ambient cinematic energy waves */}
      <div className="hero-glow-wave hero-glow-wave--left" aria-hidden="true" />
      <div className="hero-glow-wave hero-glow-wave--right" aria-hidden="true" />
      <div className="hero-horizon-arc" aria-hidden="true" />

      <div className="container-xl hero-grid">
        {/* LEFT COLUMN */}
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

          <h1 className="hero-name">
            Sabarin<span className="hero-name-cyan">athan R</span>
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
                className="hero-social-pill"
              >
                <SocialIcon type={soc.icon} />
              </a>
            ))}
          </div>
        </motion.div>

        {/* RIGHT COLUMN — CUTOUT PORTRAIT + 3D RINGS + STAT CARDS */}
        <motion.div
          className="hero-right"
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.85, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
        >
          <div
            className="hero-stage"
            style={{
              transform: `translate3d(${parallax.x * 0.4}px, ${parallax.y * 0.4}px, 0)`,
            }}
          >
            {/* Three.js rotating orbital energy rings */}
            <HeroOrbit3D />

            {/* Radial electric-blue & cyan aura behind portrait */}
            <div className="hero-portrait-aura" aria-hidden="true" />

            {/* Giant glowing 3D Flutter emblem behind portrait */}
            <div
              className="hero-flutter-backdrop animate-float"
              style={{
                transform: `translate3d(${-parallax.x * 0.6}px, ${-parallax.y * 0.6}px, 0) rotate(-6deg)`,
              }}
              aria-hidden="true"
            >
              <FlutterLogo size={170} />
            </div>

            {/* Clean studio cutout of Sabarinathan's authentic photo */}
            <div className="hero-cutout-wrap">
              <img
                src={MEDIA.profileHeroCutout}
                alt="Sabarinathan R — Senior Flutter Developer"
                className="hero-cutout-img"
              />
              {/* Front cyan orbital light arc */}
              <div className="hero-front-energy-ring" aria-hidden="true" />
            </div>

            {/* Floating tilted 3D smartphone mockup */}
            <div
              className="hero-floating-phone animate-float"
              style={{
                transform: `translate3d(${parallax.x * 0.75}px, ${parallax.y * 0.75}px, 30px)`,
              }}
              aria-hidden="true"
            >
              <img
                src={MEDIA.heroPhone3D}
                alt=""
                className="render-3d-blend hero-phone-img"
              />
            </div>

            {/* Floating translucent 3D crystal cubes matching reference */}
            <span className="hero-crystal hero-crystal--top" aria-hidden="true" />
            <span className="hero-crystal hero-crystal--mid" aria-hidden="true" />
            <span className="hero-crystal hero-crystal--low" aria-hidden="true" />
          </div>

          {/* 3D Glassmorphism Statistics Column */}
          <div className="hero-stats-col">
            {PROFILE.heroStats.map((stat, idx) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, x: 24 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.55, delay: 0.22 + idx * 0.1 }}
              >
                <TiltCard className="glass-panel glass-panel--interactive hero-stat-card" maxTilt={10}>
                  <div className="hero-stat-inner">
                    <div className="hero-stat-icon">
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
