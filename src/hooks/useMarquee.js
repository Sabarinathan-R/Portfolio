import { useEffect, useRef, useState } from "react";

/**
 * Smooth requestAnimationFrame infinite horizontal marquee hook.
 * Optimizations for mobile/WebView/tablet/desktop scroll smoothness:
 * - Caches track halfWidth via ResizeObserver (avoids per-frame forced reflow)
 * - Pauses rAF automatically via IntersectionObserver when off-screen
 * - Uses axis-lock threshold before starting drag so vertical touch scroll stays native
 */
export const useMarquee = ({ speed = 0.65, direction = -1 } = {}) => {
  const viewportRef = useRef(null);
  const trackRef = useRef(null);
  const halfWidthRef = useRef(0);
  const visibleRef = useRef(true);
  const offsetRef = useRef(0);
  const pausedRef = useRef(false);
  const draggingRef = useRef(false);
  const pointerActiveRef = useRef(false);
  const startXRef = useRef(0);
  const startYRef = useRef(0);
  const startOffsetRef = useRef(0);
  const movedDistanceRef = useRef(0);
  const dirRef = useRef(direction);

  const [isPaused, setIsPaused] = useState(false);
  const [isDragging, setIsDragging] = useState(false);

  useEffect(() => {
    dirRef.current = direction;
  }, [direction]);

  useEffect(() => {
    const track = trackRef.current;
    const viewport = viewportRef.current;
    if (!track) return;

    const reducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const updateHalfWidth = () => {
      halfWidthRef.current = track.scrollWidth / 2;
    };
    updateHalfWidth();

    const ro = typeof ResizeObserver !== "undefined" ? new ResizeObserver(updateHalfWidth) : null;
    ro?.observe(track);

    let rafId = 0;
    let lastTime = performance.now();

    const step = (now) => {
      rafId = 0;
      if (!visibleRef.current) return;

      const dt = Math.min((now - lastTime) / 16.667, 3);
      lastTime = now;

      const halfWidth = halfWidthRef.current;
      if (halfWidth > 0) {
        if (!pausedRef.current && !draggingRef.current && !reducedMotion) {
          offsetRef.current += dirRef.current * speed * dt;
        }

        if (offsetRef.current <= -halfWidth) {
          offsetRef.current += halfWidth;
        } else if (offsetRef.current > 0) {
          offsetRef.current -= halfWidth;
        }

        track.style.transform = `translate3d(${offsetRef.current.toFixed(2)}px, 0, 0)`;
      }

      rafId = requestAnimationFrame(step);
    };

    const startLoop = () => {
      if (!rafId && visibleRef.current) {
        lastTime = performance.now();
        rafId = requestAnimationFrame(step);
      }
    };

    const stopLoop = () => {
      if (rafId) {
        cancelAnimationFrame(rafId);
        rafId = 0;
      }
    };

    const io =
      typeof IntersectionObserver !== "undefined" && viewport
        ? new IntersectionObserver(
            (entries) => {
              const inView = Boolean(entries[0]?.isIntersecting);
              visibleRef.current = inView;
              if (inView) startLoop();
              else stopLoop();
            },
            { rootMargin: "140px 0px" }
          )
        : null;

    if (io && viewport) {
      io.observe(viewport);
    } else {
      startLoop();
    }

    return () => {
      stopLoop();
      ro?.disconnect();
      io?.disconnect();
    };
  }, [speed]);

  const setHovered = (hovering) => {
    pausedRef.current = hovering;
    setIsPaused(hovering);
  };

  const nudge = (deltaPx) => {
    const track = trackRef.current;
    if (!track) return;
    const halfWidth = halfWidthRef.current || track.scrollWidth / 2 || 1;
    halfWidthRef.current = halfWidth;
    offsetRef.current += deltaPx;
    if (offsetRef.current <= -halfWidth) offsetRef.current += halfWidth;
    if (offsetRef.current > 0) offsetRef.current -= halfWidth;
    track.style.transform = `translate3d(${offsetRef.current.toFixed(2)}px, 0, 0)`;
  };

  const onPointerDown = (e) => {
    if (e.button !== 0 && e.pointerType === "mouse") return;
    pointerActiveRef.current = true;
    draggingRef.current = false;
    startXRef.current = e.clientX;
    startYRef.current = e.clientY;
    startOffsetRef.current = offsetRef.current;
    movedDistanceRef.current = 0;
  };

  const onPointerMove = (e) => {
    if (!pointerActiveRef.current) return;
    const dx = e.clientX - startXRef.current;
    const dy = e.clientY - startYRef.current;

    if (!draggingRef.current) {
      if (Math.abs(dy) > Math.abs(dx) && Math.abs(dy) > 6) {
        // User is scrolling vertically; release immediately so native/Lenis vertical scroll stays smooth.
        pointerActiveRef.current = false;
        return;
      }
      if (Math.abs(dx) < 6) return;
      draggingRef.current = true;
      setIsDragging(true);
    }

    movedDistanceRef.current = Math.abs(dx);
    offsetRef.current = startOffsetRef.current + dx;
  };

  const onPointerUpOrCancel = () => {
    pointerActiveRef.current = false;
    if (draggingRef.current) {
      draggingRef.current = false;
      setIsDragging(false);
    }
  };

  const wasDragged = () => movedDistanceRef.current > 8;

  return {
    viewportRef,
    trackRef,
    isPaused,
    isDragging,
    setHovered,
    nudge,
    wasDragged,
    pointerHandlers: {
      onPointerDown,
      onPointerMove,
      onPointerUp: onPointerUpOrCancel,
      onPointerCancel: onPointerUpOrCancel,
      onPointerLeave: () => {
        onPointerUpOrCancel();
        setHovered(false);
      },
      onPointerEnter: (e) => {
        if (e.pointerType !== "touch") setHovered(true);
      },
    },
  };
};
