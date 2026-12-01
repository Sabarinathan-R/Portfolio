import { motion } from "framer-motion";
import { Building2, Download, GraduationCap, Languages, MapPin } from "lucide-react";
import { MEDIA, PROFILE } from "../../data/portfolioData";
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
        <div data-parallax-card="true">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65 }}
            className="glass-panel about-bento"
          >
            {/* LEFT: Bespoke 3D Tilted Portrait Frame with Orbital Rings */}
            <div className="about-photo-col" data-parallax-depth="56" data-parallax-rotate="5">
            <img
              src={MEDIA.aboutPortraitFrame3D}
              alt="Sabarinathan R framed inside 3D glowing cyan orbital rings"
              className="render-3d-blend about-portrait-3d-img animate-float"
              loading="lazy"
            />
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

          {/* RIGHT: Clean Info Rows + 3D Flutter Laptop Pedestal */}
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

            <div
              className="about-laptop-wrap"
              data-parallax-depth="-52"
              data-parallax-rotate="-4"
              aria-hidden="true"
            >
              <img
                src={MEDIA.aboutLaptop3D}
                alt=""
                className="render-3d-blend about-laptop-img animate-float"
                loading="lazy"
              />
            </div>
          </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
