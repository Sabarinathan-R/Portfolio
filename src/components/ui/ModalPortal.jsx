import { useEffect } from "react";
import { createPortal } from "react-dom";

/**
 * Renders dialog overlays at document.body level (escaping section stacking contexts),
 * locks background scrolling, prevents Lenis wheel hijacking, and handles Escape key.
 */
const ModalPortal = ({ open, onClose, ariaLabel, children }) => {
  useEffect(() => {
    if (!open) return;

    const prevBodyOverflow = document.body.style.overflow;
    const prevHtmlOverflow = document.documentElement.style.overflow;
    document.body.style.overflow = "hidden";
    document.documentElement.style.overflow = "hidden";

    const onKeyDown = (e) => {
      if (e.key === "Escape") onClose?.();
    };
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = prevBodyOverflow;
      document.documentElement.style.overflow = prevHtmlOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open, onClose]);

  if (!open) return null;

  return createPortal(
    <div
      className="project-modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label={ariaLabel}
      data-lenis-prevent="true"
      onClick={onClose}
    >
      {children}
    </div>,
    document.body
  );
};

export default ModalPortal;
