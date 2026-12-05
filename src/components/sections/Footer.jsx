import { ArrowUp } from "lucide-react";
import { PROFILE } from "../../data/portfolioData";
import { GitHubIcon, InstagramIcon, LinkedInIcon, SRMonogram, WhatsAppIcon } from "../ui/TechLogo";
import "./Footer.css";

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="footer-wrap">
      <div className="container-xl footer-bar glass-panel">
        <div className="footer-brand">
          <SRMonogram size={34} />
          <div>
            <div className="footer-name">{PROFILE.name}</div>
            <div className="footer-copy">
              &copy; {new Date().getFullYear()} {PROFILE.name}. All rights reserved.
            </div>
          </div>
        </div>

        <div className="footer-right">
          <div className="footer-socials">
            <a
              href="https://www.linkedin.com/in/sabarinathan-profile"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="footer-social-btn"
            >
              <LinkedInIcon size={16} />
            </a>
            <a
              href="https://github.com/Sabarinathan-R"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="footer-social-btn"
            >
              <GitHubIcon size={16} />
            </a>
            <a
              href="https://www.instagram.com/crazy.sabari"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              className="footer-social-btn"
            >
              <InstagramIcon size={16} />
            </a>
            <a
              href={PROFILE.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="WhatsApp"
              className="footer-social-btn footer-social-btn--whatsapp"
            >
              <WhatsAppIcon size={16} />
            </a>
          </div>

          <button
            type="button"
            onClick={scrollToTop}
            aria-label="Back to top"
            className="footer-top-btn"
          >
            <ArrowUp size={16} />
            <span>Top</span>
          </button>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
