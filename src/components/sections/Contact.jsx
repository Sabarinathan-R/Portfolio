import { useRef, useState } from "react";
import emailjs from "@emailjs/browser";
import {
  AlertCircle,
  ArrowRight,
  Check,
  CheckCircle2,
  Copy,
  Mail,
  MapPin,
  Send,
} from "lucide-react";
import { MEDIA, PROFILE } from "../../data/portfolioData";
import TiltCard from "../ui/TiltCard";
import {
  GitHubIcon,
  InstagramIcon,
  LinkedInIcon,
  WhatsAppIcon,
} from "../ui/TechLogo";
import "./Contact.css";
import { scrollToElement } from "../../utils/scroll";

const CONTACT_COOLDOWN_MS = 20000;
const COOLDOWN_STORAGE_KEY = "sr_portfolio_contact_last_sent";

const Contact = () => {
  const formRef = useRef(null);
  const nameInputRef = useRef(null);
  const lastSentRef = useRef(0);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "Mobile App Development Inquiry",
    message: "",
    website: "",
  });
  const [status, setStatus] = useState({ type: "idle", text: "" });
  const [submitting, setSubmitting] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard blocked in non-secure context; mailto link still works
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (status.type !== "idle") setStatus({ type: "idle", text: "" });
  };

  const buildMailtoHref = () => {
    const subject = encodeURIComponent(formData.subject || "Portfolio Inquiry");
    const body = encodeURIComponent(
      `Name: ${formData.name}\nEmail: ${formData.email}\n\n${formData.message}`
    );
    return `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
  };

  const buildWhatsappHref = () => {
    const name = formData.name.trim();
    const subject = formData.subject || "Portfolio Inquiry";
    const msg = formData.message.trim();
    if (!name && !msg) return PROFILE.whatsappUrl;

    const lines = [
      `Hi Sabarinathan${name ? `, I'm ${name}` : ""}.`,
      `Subject: ${subject}`,
      msg ? `\n${msg}` : "",
    ].filter(Boolean);
    return `https://wa.me/918124519096?text=${encodeURIComponent(lines.join("\n"))}`;
  };

  const focusForm = () => {
    if (nameInputRef.current) scrollToElement(nameInputRef.current, { block: "center" });
    setTimeout(() => nameInputRef.current?.focus(), 250);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Honeypot trap: automated bots filling hidden fields are silently ignored without burning quota.
    if (formData.website.trim()) {
      setStatus({
        type: "success",
        text: "Message sent successfully! I will get back to you shortly.",
      });
      setFormData({
        name: "",
        email: "",
        subject: "Mobile App Development Inquiry",
        message: "",
        website: "",
      });
      return;
    }

    const now = Date.now();
    let storedLast = 0;
    try {
      storedLast = Number(sessionStorage.getItem(COOLDOWN_STORAGE_KEY) || 0);
    } catch {
      storedLast = 0;
    }
    const elapsed = now - Math.max(lastSentRef.current, storedLast);
    if (elapsed < CONTACT_COOLDOWN_MS) {
      const waitSeconds = Math.ceil((CONTACT_COOLDOWN_MS - elapsed) / 1000);
      setStatus({
        type: "error",
        text: `Please wait ${waitSeconds}s before sending another message.`,
      });
      return;
    }

    const trimmedName = formData.name.trim();
    const trimmedEmail = formData.email.trim();
    const trimmedMsg = formData.message.trim();

    if (!trimmedName || !trimmedEmail || !trimmedMsg) {
      setStatus({
        type: "error",
        text: "Please enter your name, a valid email address, and your message.",
      });
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setStatus({
        type: "error",
        text: "Please provide a valid email address so I can reply to you.",
      });
      return;
    }

    setSubmitting(true);
    setStatus({ type: "idle", text: "" });

    const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID || "service_uw2cyrk";
    const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID || "template_35euc4b";
    const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY || "77PniSzHR96i7V6Ee";

    try {
      await emailjs.send(
        serviceId,
        templateId,
        {
          name: trimmedName,
          from_name: trimmedName,
          email: trimmedEmail,
          reply_to: trimmedEmail,
          subject: formData.subject,
          message: `[Subject: ${formData.subject}]\n\n${trimmedMsg}`,
        },
        {
          publicKey,
          blockHeadless: true,
          limitRate: {
            id: "portfolio-contact-form",
            throttle: CONTACT_COOLDOWN_MS,
          },
        }
      );

      const sentAt = Date.now();
      lastSentRef.current = sentAt;
      try {
        sessionStorage.setItem(COOLDOWN_STORAGE_KEY, String(sentAt));
      } catch {
        // Ignore storage restrictions in private browsing
      }

      setStatus({
        type: "success",
        text: "Message sent successfully! I will get back to you shortly.",
      });
      setFormData({
        name: "",
        email: "",
        subject: "Mobile App Development Inquiry",
        message: "",
        website: "",
      });
    } catch (error) {
      console.error("EmailJS delivery failed:", error);
      setStatus({
        type: "error",
        text: `Direct delivery failed — please message via WhatsApp or email ${PROFILE.email} directly.`,
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="contact" className="section-wrap contact-section">
      <div className="container-xl">
        <div className="glass-panel contact-shell">
          <div className="contact-left-col">
            <div className="contact-intro-col">
              <span className="section-pill">Get In Touch</span>
              <h2 className="contact-title">
                Let&apos;s Work <span className="hero-name-cyan">Together</span>
              </h2>
              <p className="contact-intro">
                Have a project in mind or want to discuss mobile engineering opportunities? Reach out directly!
              </p>

              <div className="contact-cta-row">
                <a
                  href={PROFILE.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-glass contact-whatsapp-pill"
                >
                  <WhatsAppIcon size={16} />
                  <span>WhatsApp</span>
                </a>

                <button
                  type="button"
                  onClick={focusForm}
                  className="btn-primary contact-cta-pill"
                >
                  <span>Write Message</span>
                  <ArrowRight size={15} />
                </button>
              </div>
            </div>

            <div className="contact-info-col">
              <div className="contact-info-card contact-email-row">
                <a href={`mailto:${PROFILE.email}`} className="contact-line-item">
                  <span className="contact-icon-box">
                    <Mail size={16} />
                  </span>
                  <span className="contact-line-text">{PROFILE.email}</span>
                </a>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="contact-copy-btn"
                  aria-label="Copy email address"
                  title={copied ? "Copied!" : "Copy email"}
                >
                  {copied ? <Check size={14} /> : <Copy size={14} />}
                </button>
              </div>

              <div className="contact-info-card contact-line-item">
                <span className="contact-icon-box">
                  <MapPin size={16} />
                </span>
                <span className="contact-line-text">{PROFILE.location}</span>
              </div>

              <div className="contact-social-row">
                <a
                  href="https://www.linkedin.com/in/sabarinathan-profile"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                  className="hero-social-pill"
                >
                  <LinkedInIcon size={17} />
                </a>
                <a
                  href="https://github.com/Sabarinathan-R"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub"
                  className="hero-social-pill"
                >
                  <GitHubIcon size={17} />
                </a>
                <a
                  href="https://www.instagram.com/crazy.sabari"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram"
                  className="hero-social-pill"
                >
                  <InstagramIcon size={17} />
                </a>
                <a
                  href={PROFILE.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="WhatsApp"
                  className="hero-social-pill hero-social-pill--whatsapp"
                >
                  <WhatsAppIcon size={17} />
                </a>
              </div>
            </div>
          </div>

          <div data-parallax-card="true" className="contact-form-wrap">
            <TiltCard className="contact-form-panel" maxTilt={4}>
              <form ref={formRef} onSubmit={handleSubmit} className="contact-form" noValidate>
                <div className="contact-honeypot" aria-hidden="true">
                  <label htmlFor="contact-website">Leave empty</label>
                  <input
                    id="contact-website"
                    type="text"
                    name="website"
                    tabIndex={-1}
                    autoComplete="off"
                    value={formData.website}
                    onChange={handleChange}
                  />
                </div>
                <div className="contact-form-row">
                  <div className="contact-field">
                    <label htmlFor="contact-name" className="sr-only">
                      Your Name
                    </label>
                    <input
                      ref={nameInputRef}
                      id="contact-name"
                      type="text"
                      name="name"
                      maxLength={80}
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="Your Name"
                      className="contact-input"
                      required
                    />
                  </div>

                  <div className="contact-field">
                    <label htmlFor="contact-email" className="sr-only">
                      Your Email
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      name="email"
                      maxLength={120}
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="Your Email"
                      className="contact-input"
                      required
                    />
                  </div>
                </div>

                <div className="contact-field">
                  <label htmlFor="contact-subject" className="sr-only">
                    Select Subject
                  </label>
                  <select
                    id="contact-subject"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    className="contact-input contact-select"
                  >
                    <option value="Mobile App Development Inquiry">Subject: Mobile App Dev</option>
                    <option value="Senior Flutter Role / Opportunity">Subject: Senior Flutter Role</option>
                    <option value="App Architecture & Performance Audit">Subject: Architecture &amp; Speed</option>
                    <option value="Play Store / App Store Deployment">Subject: Store Launch &amp; Release</option>
                    <option value="General Collaboration">Subject: General Collaboration</option>
                  </select>
                </div>

                <div className="contact-field">
                  <label htmlFor="contact-message" className="sr-only">
                    Your Message
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={4}
                    maxLength={2000}
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Your Message..."
                    className="contact-input contact-textarea"
                    required
                  />
                </div>

                {status.type !== "idle" && (
                  <div
                    role="status"
                    className={`contact-status ${status.type === "success" ? "contact-status--ok" : "contact-status--err"
                      }`}
                  >
                    {status.type === "success" ? <CheckCircle2 size={16} /> : <AlertCircle size={16} />}
                    <span>{status.text}</span>
                  </div>
                )}

                <div className="contact-submit-row">
                  <button
                    type="submit"
                    disabled={submitting}
                    className="btn-primary hero-cta-primary contact-submit-btn"
                  >
                    <span>{submitting ? "Sending..." : "Send Message"}</span>
                    <Send size={15} />
                  </button>

                  <a
                    href={buildWhatsappHref()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-glass contact-whatsapp-btn"
                    aria-label="Send message on WhatsApp"
                    title="Send via WhatsApp"
                  >
                    <WhatsAppIcon size={16} />
                  </a>

                  <a
                    href={buildMailtoHref()}
                    className="btn-glass contact-mailto-btn"
                    aria-label="Open in Email App"
                    title="Open in Email App"
                  >
                    <Mail size={15} />
                  </a>
                </div>
              </form>
            </TiltCard>
          </div>

          <div
            className="contact-visual-col"
            data-parallax-depth="-44"
            data-parallax-rotate="6"
            aria-hidden="true"
          >
            <div className="contact-plane-glow" />
            <img
              src={MEDIA.contactPlane3D}
              alt=""
              className="render-3d-blend contact-plane-img animate-float"
              loading="lazy"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
