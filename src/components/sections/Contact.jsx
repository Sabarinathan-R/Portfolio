import { useRef, useState } from "react";
import emailjs from "@emailjs/browser";
import {
  CheckCircle2,
  Mail,
  MapPin,
  MessageSquare,
  Phone,
  Send,
  AlertCircle,
} from "lucide-react";
import { MEDIA, PROFILE } from "../../data/portfolioData";
import TiltCard from "../ui/TiltCard";
import { GitHubIcon, InstagramIcon, LinkedInIcon } from "../ui/TechLogo";
import "./Contact.css";

const Contact = () => {
  const formRef = useRef(null);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "Mobile App Development Inquiry",
    message: "",
  });
  const [status, setStatus] = useState({ type: "idle", text: "" });
  const [submitting, setSubmitting] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (status.type !== "idle") {
      setStatus({ type: "idle", text: "" });
    }
  };

  const buildMailtoHref = () => {
    const subject = encodeURIComponent(formData.subject || "Portfolio Inquiry");
    const body = encodeURIComponent(
      `Name: ${formData.name}\nEmail: ${formData.email}\n\n${formData.message}`
    );
    return `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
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

    const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail);
    if (!emailValid) {
      setStatus({
        type: "error",
        text: "Please provide a valid email address so I can reply to you.",
      });
      return;
    }

    setSubmitting(true);
    setStatus({ type: "idle", text: "" });

    try {
      await emailjs.send(
        "service_ylrhtfg",
        "template_35euc4b",
        {
          name: trimmedName,
          email: trimmedEmail,
          subject: formData.subject,
          message: `[Subject: ${formData.subject}]\n\n${trimmedMsg}`,
        },
        { publicKey: "77PniSzHR96i7V6Ee" }
      );

      setStatus({
        type: "success",
        text: "Message sent successfully! I will get back to you shortly.",
      });
      setFormData({
        name: "",
        email: "",
        subject: "Mobile App Development Inquiry",
        message: "",
      });
    } catch {
      setStatus({
        type: "error",
        text: `Direct delivery failed right now — you can email me directly at ${PROFILE.email} or use the "Open in Email App" button below.`,
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="contact" className="section-wrap">
      <div className="container-xl">
        <div className="glass-panel contact-shell">
          {/* LEFT INFO COLUMN */}
          <div className="contact-left">
            <span className="section-pill">
              <MessageSquare size={13} />
              <span>Get In Touch</span>
            </span>

            <h2 className="contact-title">
              Let&apos;s Work <span className="gradient-text">Together</span>
            </h2>

            <p className="contact-intro">
              Have a mobile app idea, Flutter architecture challenge, or full-time/freelance opportunity? Feel free to reach out directly.
            </p>

            <div className="contact-cards">
              <a href={`mailto:${PROFILE.email}`} className="contact-info-row">
                <span className="contact-icon-box">
                  <Mail size={18} />
                </span>
                <div>
                  <small>Email</small>
                  <strong>{PROFILE.email}</strong>
                </div>
              </a>

              <a
                href={PROFILE.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="contact-info-row"
              >
                <span className="contact-icon-box">
                  <Phone size={18} />
                </span>
                <div>
                  <small>Phone / WhatsApp</small>
                  <strong>{PROFILE.phone}</strong>
                </div>
              </a>

              <div className="contact-info-row">
                <span className="contact-icon-box">
                  <MapPin size={18} />
                </span>
                <div>
                  <small>Location</small>
                  <strong>{PROFILE.location}</strong>
                </div>
              </div>
            </div>

            <div className="contact-social-row">
              <a
                href="https://www.linkedin.com/in/sabarinathan-profile"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="hero-social-pill"
              >
                <LinkedInIcon size={18} />
              </a>
              <a
                href="https://github.com/Sabarinathan-R"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="hero-social-pill"
              >
                <GitHubIcon size={18} />
              </a>
              <a
                href="https://www.instagram.com/crazy.sabari"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="hero-social-pill"
              >
                <InstagramIcon size={18} />
              </a>
            </div>
          </div>

          {/* CENTER CONTACT FORM */}
          <TiltCard className="contact-form-panel" maxTilt={4}>
            <form ref={formRef} onSubmit={handleSubmit} className="contact-form" noValidate>
              <div className="contact-form-row">
                <div className="contact-field">
                  <label htmlFor="contact-name" className="sr-only">
                    Your Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    name="name"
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
                  <option value="Mobile App Development Inquiry">Mobile App Development Inquiry</option>
                  <option value="Senior Flutter Role / Opportunity">Senior Flutter Role / Opportunity</option>
                  <option value="App Architecture & Performance Audit">App Architecture &amp; Performance Audit</option>
                  <option value="Play Store / App Store Deployment">Play Store / App Store Deployment</option>
                  <option value="General Collaboration">General Collaboration</option>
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
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Tell me about your project, timeline, or role..."
                  className="contact-input contact-textarea"
                  required
                />
              </div>

              {status.type !== "idle" && (
                <div
                  role="status"
                  className={`contact-status ${
                    status.type === "success" ? "contact-status--ok" : "contact-status--err"
                  }`}
                >
                  {status.type === "success" ? <CheckCircle2 size={16} /> : <AlertCircle size={16} />}
                  <span>{status.text}</span>
                </div>
              )}

              <div className="contact-submit-row">
                <button type="submit" disabled={submitting} className="btn-primary contact-submit-btn">
                  <span>{submitting ? "Sending..." : "Send Message"}</span>
                  <Send size={16} />
                </button>

                <a href={buildMailtoHref()} className="btn-glass contact-mailto-btn">
                  <Mail size={15} />
                  <span>Email App</span>
                </a>
              </div>
            </form>
          </TiltCard>

          {/* RIGHT 3D PAPER PLANE */}
          <div className="contact-visual-col" aria-hidden="true">
            <img
              src={MEDIA.contactPlane3D}
              alt="3D glowing glass paper plane"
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
