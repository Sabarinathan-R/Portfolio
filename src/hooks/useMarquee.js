import { useEffect, useRef, useState } from "react";

/**
 * Smooth requestAnimationFrame infinite horizontal marquee hook.
 * Supports:
 * - Independent speed & direction per instance
 * - Hover pause (only pauses this instance)
 * - Pointer drag / touch swipe
 * - Programmatic step nudge (left/right arrow buttons)
 * - Prefers-reduced-motion compliance
 */
export const useMarquee = ({ speed = 0.65, direction = -1 } = {}) => {
  const viewportRef = useRef(null);
  const trackRef = useRef(null);
  const offsetRef = useRef(0);
  const pausedRef = useRef(false);
  const draggingRef = useRef(false);
  const startXRef = useRef(0);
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
    if (!track) return;

    const reducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let rafId;
    let lastTime = performance.now();

    const step = (now) => {
      const dt = Math.min((now - lastTime) / 16.667, 3);
      lastTime = now;

      const halfWidth = track.scrollWidth / 2;
      if (halfWidth > 0) {
        if (!pausedRef.current && !draggingRef.current && !reducedMotion) {
          offsetRef.current += dirRef.current * speed * dt;
        }

        // Wrap seamlessly around [-halfWidth, 0]
        if (offsetRef.current <= -halfWidth) {
          offsetRef.current += halfWidth;
        } else if (offsetRef.current > 0) {
          offsetRef.current -= halfWidth;
        }

        track.style.transform = `translate3d(${offsetRef.current.toFixed(2)}px, 0, 0)`;
      }

      rafId = requestAnimationFrame(step);
    };

    rafId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafId);
  }, [speed]);

  const setHovered = (hovering) => {
    pausedRef.current = hovering;
    setIsPaused(hovering);
  };

  const nudge = (deltaPx) => {
    const track = trackRef.current;
    if (!track) return;
    const halfWidth = track.scrollWidth / 2 || 1;
    offsetRef.current += deltaPx;
    if (offsetRef.current <= -halfWidth) offsetRef.current += halfWidth;
    if (offsetRef.current > 0) offsetRef.current -= halfWidth;
    track.style.transform = `translate3d(${offsetRef.current.toFixed(2)}px, 0, 0)`;
  };

  const onPointerDown = (e) => {
    if (e.button !== 0 && e.pointerType === "mouse") return;
    draggingRef.current = true;
    setIsDragging(true);
    startXRef.current = e.clientX;
    startOffsetRef.current = offsetRef.current;
    movedDistanceRef.current = 0;
  };

  const onPointerMove = (e) => {
    if (!draggingRef.current) return;
    const dx = e.clientX - startXRef.current;
    movedDistanceRef.current = Math.abs(dx);
    offsetRef.current = startOffsetRef.current + dx;
  };

  const onPointerUpOrCancel = () => {
    draggingRef.current = false;
    setIsDragging(false);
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
      onPointerEnter: () => setHovered(true),
    },
  };
};
