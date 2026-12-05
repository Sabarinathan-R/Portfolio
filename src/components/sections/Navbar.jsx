import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Briefcase,
  Cpu,
  Download,
  FolderKanban,
  Home,
  Layers,
  Mail,
  Menu,
  User,
  X,
} from "lucide-react";
import { SRMonogram, WhatsAppIcon } from "../ui/TechLogo";
import { MEDIA, PROFILE } from "../../data/portfolioData";
import { scrollToElement } from "../../utils/scroll";
import "./Navbar.css";

const NAV_ITEMS = [
  { id: "home", label: "Home", icon: Home },
  { id: "about", label: "About", icon: User },
  { id: "skills", label: "Skills", icon: Cpu },
  { id: "projects", label: "Projects", icon: FolderKanban },
  { id: "experience", label: "Experience", icon: Briefcase },
  { id: "services", label: "Services", icon: Layers },
  { id: "contact", label: "Contact", icon: Mail },
];

const Navbar = () => {
  const [activeId, setActiveId] = useState("home");
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const progressBarRef = useRef(null);

  useEffect(() => {
    let maxScroll = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
    let scrolledNow = false;
    let rafId = 0;

    const updateMetrics = () => {
      maxScroll = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
    };

    const syncScroll = () => {
      rafId = 0;
      const sy = window.scrollY;
      const nextScrolled = sy > 36;
      if (nextScrolled !== scrolledNow) {
        scrolledNow = nextScrolled;
        setScrolled(nextScrolled);
      }
      if (progressBarRef.current) {
        const ratio = maxScroll > 0 ? Math.min(1, Math.max(0, sy / maxScroll)) : 0;
        progressBarRef.current.style.transform = `scaleX(${ratio.toFixed(4)})`;
      }
    };

    const onScroll = () => {
      if (!rafId) rafId = window.requestAnimationFrame(syncScroll);
    };

    const ro = typeof ResizeObserver !== "undefined" ? new ResizeObserver(updateMetrics) : null;
    ro?.observe(document.documentElement);
    window.addEventListener("resize", updateMetrics, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });
    syncScroll();

    const sections = NAV_ITEMS.map((item) => document.getElementById(item.id)).filter(Boolean);
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveId(entry.target.id);
        });
      },
      { rootMargin: "-35% 0px -50% 0px", threshold: 0.05 }
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      ro?.disconnect();
      window.removeEventListener("resize", updateMetrics);
      window.removeEventListener("scroll", onScroll);
      observer.disconnect();
    };
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [mobileOpen]);

  const handleLinkClick = (e, id) => {
    e.preventDefault();
    setMobileOpen(false);
    setActiveId(id);
    scrollToElement(id, { block: "start" });
  };

  return (
    <header className={`navbar-outer ${scrolled || mobileOpen ? "navbar-outer--scrolled" : ""}`}>
      <nav className="navbar-bar" aria-label="Primary Navigation">
        <a
          href="#home"
          className="navbar-brand"
          onClick={(e) => handleLinkClick(e, "home")}
          aria-label="Sabarinathan R Home"
        >
          <SRMonogram size={38} />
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
                  {item.id === "home" && <Home size={14} className="navbar-home-ico" />}
                  <span>{item.label}</span>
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
            <Download size={14} />
            <span>Download Resume</span>
          </a>

          <motion.button
            type="button"
            whileTap={{ scale: 0.9 }}
            className={`navbar-mobile-toggle ${mobileOpen ? "navbar-mobile-toggle--open" : ""}`}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.span
                key={mobileOpen ? "close" : "open"}
                initial={{ opacity: 0, rotate: -90, scale: 0.65 }}
                animate={{ opacity: 1, rotate: 0, scale: 1 }}
                exit={{ opacity: 0, rotate: 90, scale: 0.65 }}
                transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
                style={{ display: "inline-flex", alignItems: "center", justifyContent: "center" }}
              >
                {mobileOpen ? <X size={19} /> : <Menu size={19} />}
              </motion.span>
            </AnimatePresence>
          </motion.button>
        </div>
      </nav>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            key="mobile-backdrop"
            className="navbar-mobile-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1, transition: { duration: 0.2 } }}
            exit={{ opacity: 0, pointerEvents: "none", transition: { duration: 0.16 } }}
            onClick={() => setMobileOpen(false)}
            aria-hidden="true"
          />
        )}

        {mobileOpen && (
          <motion.div
            key="mobile-drawer"
            className="navbar-mobile-drawer"
            initial={{ opacity: 0, y: -12, scale: 0.97 }}
            animate={{
              opacity: 1,
              y: 0,
              scale: 1,
              transition: { duration: 0.24, ease: [0.22, 1, 0.36, 1] },
            }}
            exit={{
              opacity: 0,
              y: -10,
              scale: 0.97,
              pointerEvents: "none",
              transition: { duration: 0.16, ease: [0.4, 0, 1, 1] },
            }}
          >
            <div className="navbar-mobile-topmeta">
              <span className="navbar-mobile-kicker">Navigate Portfolio</span>
              <span className="navbar-mobile-status">
                <span className="navbar-status-dot" aria-hidden="true" />
                <span>Open to Work</span>
              </span>
            </div>

            <ul className="navbar-mobile-list">
              {NAV_ITEMS.map((item, idx) => {
                const Icon = item.icon;
                const isActive = activeId === item.id;
                const isFullSpan = idx === NAV_ITEMS.length - 1;

                return (
                  <motion.li
                    key={item.id}
                    className={isFullSpan ? "navbar-mobile-item--full" : ""}
                    initial={{ opacity: 0, y: 8, scale: 0.96 }}
                    animate={{
                      opacity: 1,
                      y: 0,
                      scale: 1,
                      transition: {
                        duration: 0.2,
                        delay: 0.02 + idx * 0.025,
                        ease: [0.22, 1, 0.36, 1],
                      },
                    }}
                    whileTap={{ scale: 0.96 }}
                  >
                    <a
                      href={`#${item.id}`}
                      onClick={(e) => handleLinkClick(e, item.id)}
                      className={`navbar-mobile-link ${
                        isActive ? "navbar-mobile-link--active" : ""
                      }`}
                    >
                      <Icon size={14} className="navbar-mobile-ico" aria-hidden="true" />
                      <span>{item.label}</span>
                    </a>
                  </motion.li>
                );
              })}
            </ul>

            <motion.div
              className="navbar-mobile-cta-row"
              initial={{ opacity: 0, y: 8 }}
              animate={{
                opacity: 1,
                y: 0,
                transition: { duration: 0.22, delay: 0.18, ease: [0.22, 1, 0.36, 1] },
              }}
            >
              <a
                href={MEDIA.resumePdf}
                download="Sabarinathan_R Resume.pdf"
                className="btn-primary navbar-mobile-resume"
                onClick={() => setMobileOpen(false)}
              >
                <Download size={15} />
                <span>Download Resume</span>
              </a>

              <a
                href={PROFILE.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-glass navbar-mobile-wa"
                aria-label="Chat on WhatsApp"
                onClick={() => setMobileOpen(false)}
              >
                <WhatsAppIcon size={16} />
                <span>WhatsApp</span>
              </a>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="navbar-progress-track" aria-hidden="true">
        <div ref={progressBarRef} className="navbar-progress-fill" />
      </div>
    </header>
  );
};

export default Navbar;
