import { useEffect, useState } from "react";
import { Download, Menu, X } from "lucide-react";
import { SRMonogram } from "../ui/TechLogo";
import { MEDIA } from "../../data/portfolioData";
import "./Navbar.css";

const NAV_ITEMS = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "experience", label: "Experience" },
  { id: "achievements", label: "Achievements" },
  { id: "contact", label: "Contact" },
];

const Navbar = () => {
  const [activeId, setActiveId] = useState("home");
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 36);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    const sections = NAV_ITEMS.map((item) => document.getElementById(item.id)).filter(Boolean);
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        });
      },
      { rootMargin: "-35% 0px -50% 0px", threshold: 0.05 }
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => {
      window.removeEventListener("scroll", onScroll);
      observer.disconnect();
    };
  }, []);

  const handleLinkClick = (e, id) => {
    e.preventDefault();
    setMobileOpen(false);
    setActiveId(id);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <header className={`navbar-outer ${scrolled ? "navbar-outer--scrolled" : ""}`}>
      <nav className="navbar-glass" aria-label="Primary Navigation">
        <a
          href="#home"
          className="navbar-brand"
          onClick={(e) => handleLinkClick(e, "home")}
          aria-label="Sabarinathan R Home"
        >
          <SRMonogram size={36} />
          <span className="navbar-brand-text">
            Sabari<span>.dev</span>
          </span>
        </a>

        <ul className="navbar-links">
          {NAV_ITEMS.map((item) => {
            const isActive = activeId === item.id;
            return (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  onClick={(e) => handleLinkClick(e, item.id)}
                  className={`navbar-link ${isActive ? "navbar-link--active" : ""}`}
                >
                  {item.label}
                  {isActive && <span className="navbar-active-dot" aria-hidden="true" />}
                </a>
              </li>
            );
          })}
        </ul>

        <div className="navbar-actions">
          <a
            href={MEDIA.resumePdf}
            download="Sabarinathan_R Resume.pdf"
            className="navbar-resume-btn"
          >
            <Download size={15} />
            <span>Download Resume</span>
          </a>

          <button
            type="button"
            className="navbar-mobile-toggle"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
          >
            {mobileOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </nav>

      {mobileOpen && (
        <div className="navbar-mobile-drawer glass-panel">
          <ul className="navbar-mobile-list">
            {NAV_ITEMS.map((item) => (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  onClick={(e) => handleLinkClick(e, item.id)}
                  className={`navbar-mobile-link ${
                    activeId === item.id ? "navbar-mobile-link--active" : ""
                  }`}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
          <a
            href={MEDIA.resumePdf}
            download="Sabarinathan_R Resume.pdf"
            className="btn-primary navbar-mobile-resume"
            onClick={() => setMobileOpen(false)}
          >
            <Download size={16} />
            <span>Download Resume</span>
          </a>
        </div>
      )}
    </header>
  );
};

export default Navbar;
