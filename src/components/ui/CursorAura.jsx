import { useEffect, useRef } from "react";

/**
 * Ambient desktop-only cursor spotlight using smooth rAF interpolation
 * for GPU-composited zero-reflow luxury lighting feedback.
 */
const CursorAura = () => {
  const orbRef = useRef(null);

  useEffect(() => {
    const el = orbRef.current;
    if (!el) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const coarse = window.matchMedia("(pointer: coarse)").matches;
    if (reduced || coarse) return;

    let targetX = window.innerWidth * 0.5;
    let targetY = window.innerHeight * 0.35;
    let curX = targetX;
    let curY = targetY;
    let rafId;

    const onMove = (e) => {
      targetX = e.clientX;
      targetY = e.clientY;
    };

    const loop = () => {
      curX += (targetX - curX) * 0.1;
      curY += (targetY - curY) * 0.1;
      el.style.transform = `translate3d(${(curX - 240).toFixed(1)}px, ${(curY - 240).toFixed(1)}px, 0)`;
      rafId = requestAnimationFrame(loop);
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    rafId = requestAnimationFrame(loop);

    return () => {
      window.removeEventListener("pointermove", onMove);
      cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <div
      ref={orbRef}
      aria-hidden="true"
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        width: "480px",
        height: "480px",
        borderRadius: "50%",
        pointerEvents: "none",
        zIndex: 1,
        background:
          "radial-gradient(circle, rgba(0, 240, 255, 0.12) 0%, rgba(37, 99, 235, 0.08) 38%, transparent 72%)",
        filter: "blur(36px)",
        willChange: "transform",
      }}
    />
  );
};

export default CursorAura;
