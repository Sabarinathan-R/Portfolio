import { motion } from "framer-motion";
import {
  ArrowUpRight,
  Building2,
  Download,
  GraduationCap,
  Languages,
  MapPin,
  Smartphone,
} from "lucide-react";
import { MEDIA, PROFILE } from "../../data/portfolioData";
import TiltCard from "../ui/TiltCard";
import "./About.css";

const About = () => {
  const details = [
    {
      icon: <GraduationCap size={17} />,
      title: PROFILE.education.degree,
      subtitle: `${PROFILE.education.institution}`,
      meta: PROFILE.education.period,
    },
    {
      icon: <Building2 size={17} />,
      title: "Current Company",
      subtitle: PROFILE.company,
      meta: "Senior Flutter Developer • Team Lead",
    },
    {
      icon: <MapPin size={17} />,
      title: "Location",
      subtitle: PROFILE.location,
      meta: "On-site & Global Remote Collaboration",
    },
    {
      icon: <Languages size={17} />,
      title: "Languages",
      subtitle: PROFILE.languages,
      meta: "Fluent Technical Communication",
    },
  ];

  return (
    <section id="about" className="section-wrap about-section">
      <div className="container-xl">
        <div data-parallax-card="true">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.18 }}
            transition={{ duration: 0.65 }}
            className="glass-panel about-bento"
          >
            {/* LEFT: Interactive 3D Workspace Portrait Stage using profile.webp */}
            <div className="about-photo-stage" data-parallax-depth="42" data-parallax-rotate="3">
              <div className="about-photo-aura" aria-hidden="true" />
              <div className="about-photo-orbit" aria-hidden="true" />

              <TiltCard className="about-portrait-card" maxTilt={8} glowColor="rgba(0, 240, 255, 0.22)">
                <div className="about-portrait-frame">
                  <img
                    src={MEDIA.profileWorkspace}
                    alt={`${PROFILE.name} coding at dual-laptop workstation with test device`}
                    className="about-profile-photo"
                    loading="lazy"
                  />
                  <div className="about-photo-grade" aria-hidden="true" />
                  <div className="about-photo-vignette" aria-hidden="true" />

                  <div className="about-photo-top-hud">
                    <span className="about-live-pill">
                      <span className="about-live-dot" aria-hidden="true" />
                      <span>Nulinz Dev Lab</span>
                    </span>
                    <span className="about-exp-pill">3+ Yrs • 25+ Apps</span>
                  </div>

                  <div className="about-photo-bottom-hud">
                    <div>
                      <div className="about-photo-name">{PROFILE.name}</div>
                      <div className="about-photo-role">Senior Flutter Engineer</div>
                    </div>
                    <div className="about-photo-crest" aria-hidden="true">
                      <Smartphone size={17} />
                    </div>
                  </div>
                </div>
              </TiltCard>
            </div>

            {/* RIGHT: Story + Designed 3D Workstation Artwork + 2x2 Credential Bento */}
            <div className="about-right-column">
              <div className="about-top-split">
                <div className="about-story-col">
                  <span className="section-pill">About Me</span>
                  <h2 className="about-heading">
                    Turning Ideas <span className="hero-name-cyan">Into Reality</span>
                  </h2>

                  {PROFILE.aboutParagraphs.map((para, idx) => (
                    <p key={idx} className="about-paragraph">
                      {para}
                    </p>
                  ))}

                  <div className="about-actions">
                    <a
                      href={MEDIA.resumePdf}
                      download="Sabarinathan_R Resume.pdf"
                      className="btn-primary-glow about-cv-btn"
                    >
                      <Download size={15} />
                      <span>Download CV</span>
                    </a>

                    <a href="#projects" className="btn-glass about-projects-btn">
                      <span>Explore Projects</span>
                      <ArrowUpRight size={15} />
                    </a>
                  </div>
                </div>

                <div
                  className="about-laptop-stage"
                  data-parallax-depth="-42"
                  data-parallax-rotate="-4"
                  aria-hidden="true"
                >
                  <div className="about-laptop-glow" />
                  <div className="about-laptop-pedestal" />
                  <img
                    src={MEDIA.aboutLaptop3D}
                    alt=""
                    className="render-3d-blend about-laptop-img animate-float"
                    loading="lazy"
                  />
                </div>
              </div>

              <div className="about-credentials-grid">
                {details.map((item) => (
                  <div key={item.title} className="about-credential-card">
                    <div className="about-info-icon">{item.icon}</div>
                    <div className="about-credential-body">
                      <h3 className="about-info-title">{item.title}</h3>
                      <p className="about-info-sub">{item.subtitle}</p>
                      <span className="about-info-meta">{item.meta}</span>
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

export default About;
