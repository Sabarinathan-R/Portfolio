import { motion } from "framer-motion";
import { Building2, Download, GraduationCap, Languages, MapPin } from "lucide-react";
import { MEDIA, PROFILE } from "../../data/portfolioData";
import TiltCard from "../ui/TiltCard";
import "./About.css";

const About = () => {
  const details = [
    {
      icon: <GraduationCap size={18} />,
      title: PROFILE.education.degree,
      subtitle: `${PROFILE.education.institution} • ${PROFILE.education.period}`,
    },
    {
      icon: <Building2 size={18} />,
      title: "Current Organization",
      subtitle: `${PROFILE.company} (Senior Flutter Developer)`,
    },
    {
      icon: <MapPin size={18} />,
      title: "Location",
      subtitle: PROFILE.location,
    },
    {
      icon: <Languages size={18} />,
      title: "Languages",
      subtitle: PROFILE.languages,
    },
  ];

  return (
    <section id="about" className="section-wrap">
      <div className="container-xl">
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7 }}
          className="glass-panel about-bento"
        >
          {/* LEFT: Authentic Coding Workspace Photo in 3D Tilted Frame */}
          <div className="about-photo-col">
            <TiltCard className="about-photo-frame" maxTilt={9}>
              <div className="about-photo-inner">
                <img
                  src={MEDIA.profileWorkspace}
                  alt="Sabarinathan R coding Flutter applications at Nulinz Technology"
                  className="about-photo-img"
                  loading="lazy"
                />
                <div className="about-photo-caption">
                  <span>Nulinz Technology</span>
                  <small>In Production • Salem</small>
                </div>
              </div>
            </TiltCard>
          </div>

          {/* CENTER: Story & Specialization */}
          <div className="about-story-col">
            <span className="section-pill">About Me</span>
            <h2 className="about-heading">
              Turning Ideas <span className="gradient-text">Into Reality</span>
            </h2>

            {PROFILE.aboutParagraphs.map((para, idx) => (
              <p key={idx} className="about-paragraph">
                {para}
              </p>
            ))}

            <div className="about-focus-chips">
              <span>Clean Architecture</span>
              <span>GetX &amp; BLoC</span>
              <span>AI / Face Recognition</span>
              <span>Play Store &amp; App Store</span>
            </div>

            <div className="about-actions">
              <a
                href={MEDIA.resumePdf}
                download="Sabarinathan_R Resume.pdf"
                className="btn-glass"
              >
                <Download size={16} />
                <span>Download CV</span>
              </a>
            </div>
          </div>

          {/* RIGHT: Structured Details + 3D Laptop Pedestal */}
          <div className="about-meta-col">
            <div className="about-info-list">
              {details.map((item) => (
                <div key={item.title} className="about-info-item">
                  <div className="about-info-icon">{item.icon}</div>
                  <div>
                    <h3 className="about-info-title">{item.title}</h3>
                    <p className="about-info-sub">{item.subtitle}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="about-laptop-wrap animate-float">
              <img
                src={MEDIA.aboutLaptop3D}
                alt="Futuristic 3D Flutter laptop on holographic pedestal"
                className="render-3d-blend about-laptop-img"
                loading="lazy"
              />
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;
