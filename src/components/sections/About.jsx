import { motion } from "framer-motion";
import { Building2, Download, GraduationCap, Languages, MapPin } from "lucide-react";
import { MEDIA, PROFILE } from "../../data/portfolioData";
import TiltCard from "../ui/TiltCard";
import "./About.css";

const About = () => {
  const details = [
    {
      icon: <GraduationCap size={17} />,
      title: PROFILE.education.degree,
      subtitle: `${PROFILE.education.institution}`,
    },
    {
      icon: <Building2 size={17} />,
      title: "Current Company",
      subtitle: PROFILE.company,
    },
    {
      icon: <MapPin size={17} />,
      title: "Location",
      subtitle: PROFILE.location,
    },
    {
      icon: <Languages size={17} />,
      title: "Languages",
      subtitle: PROFILE.languages,
    },
  ];

  return (
    <section id="about" className="section-wrap about-section">
      <div className="container-xl">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.65 }}
          className="glass-panel about-bento"
        >
          {/* LEFT: Tilted 3D Glass Card with Coding Photo & Cyan Ring */}
          <div className="about-photo-col">
            <div className="about-orbital-ring" aria-hidden="true" />
            <TiltCard className="about-photo-frame" maxTilt={10}>
              <div className="about-photo-inner">
                <img
                  src={MEDIA.profileWorkspace}
                  alt="Sabarinathan R coding Flutter applications at Nulinz Technology"
                  className="about-photo-img"
                  loading="lazy"
                />
              </div>
            </TiltCard>
          </div>

          {/* CENTER: Story */}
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
                className="btn-glass about-cv-btn"
              >
                <Download size={15} />
                <span>Download CV</span>
              </a>
            </div>
          </div>

          {/* RIGHT: Clean Info Rows + 3D Flutter Laptop Side-by-Side */}
          <div className="about-right-split">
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

            <div className="about-laptop-wrap animate-float" aria-hidden="true">
              <img
                src={MEDIA.aboutLaptop3D}
                alt=""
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
