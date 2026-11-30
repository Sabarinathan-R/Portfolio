import { useId } from "react";
import "./NeonWaveDivider.css";

/**
 * Volumetric neon cyan + electric-blue silk energy wave divider
 * matching the luminous multi-ribbon light wave aesthetic.
 */
const NeonWaveDivider = ({ variant = "default", flip = false }) => {
  const uid = useId().replace(/:/g, "");
  const grad1 = `neonSilk1-${uid}`;
  const grad2 = `neonSilk2-${uid}`;
  const fillGrad = `neonSilkFill-${uid}`;
  const bloomId = `neonBloom-${uid}`;

  return (
    <div
      className={`neon-wave-divider neon-wave-divider--${variant} ${
        flip ? "neon-wave-divider--flip" : ""
      }`}
      aria-hidden="true"
    >
      <div className="neon-wave-ambient" />
      <svg
        viewBox="0 0 1440 160"
        preserveAspectRatio="none"
        className="neon-wave-svg"
        fill="none"
      >
        <defs>
          <linearGradient id={grad1} x1="0%" y1="50%" x2="100%" y2="50%">
            <stop offset="0%" stopColor="#00F0FF" stopOpacity="0.95" />
            <stop offset="30%" stopColor="#38BDF8" stopOpacity="0.9" />
            <stop offset="65%" stopColor="#2563EB" stopOpacity="0.85" />
            <stop offset="100%" stopColor="#A855F7" stopOpacity="0.95" />
          </linearGradient>
          <linearGradient id={grad2} x1="0%" y1="50%" x2="100%" y2="50%">
            <stop offset="0%" stopColor="#3B82F6" stopOpacity="0.15" />
            <stop offset="25%" stopColor="#00F0FF" stopOpacity="0.9" />
            <stop offset="55%" stopColor="#38BDF8" stopOpacity="0.6" />
            <stop offset="85%" stopColor="#00F0FF" stopOpacity="0.95" />
            <stop offset="100%" stopColor="#6366F1" stopOpacity="0.25" />
          </linearGradient>
          <linearGradient id={fillGrad} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#00F0FF" stopOpacity="0.18" />
            <stop offset="50%" stopColor="#2563EB" stopOpacity="0.12" />
            <stop offset="100%" stopColor="#7C3AED" stopOpacity="0.18" />
          </linearGradient>
          <filter id={bloomId} x="-10%" y="-40%" width="120%" height="180%">
            <feGaussianBlur stdDeviation="4" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        <path
          d="M0,120 C240,42 460,148 740,86 C1020,24 1220,132 1440,68 L1440,160 L0,160 Z"
          fill={`url(#${fillGrad})`}
        />
        <path
          d="M0,74 C290,146 530,36 860,104 C1120,156 1290,54 1440,98 L1440,160 L0,160 Z"
          fill={`url(#${fillGrad})`}
          opacity="0.7"
        />

        <path
          d="M-20,52 C220,132 480,128 740,78 C1000,28 1220,126 1460,46"
          stroke={`url(#${grad1})`}
          strokeWidth="2.4"
          filter={`url(#${bloomId})`}
        />
        <path
          d="M-20,118 C250,38 520,148 800,92 C1080,36 1260,130 1460,82"
          stroke={`url(#${grad2})`}
          strokeWidth="2"
          filter={`url(#${bloomId})`}
        />
        <path
          d="M-20,140 C340,94 640,146 980,106 C1180,84 1320,126 1460,112"
          stroke={`url(#${grad1})`}
          strokeWidth="1.2"
          opacity="0.75"
        />
      </svg>

      <span className="neon-flare neon-flare--left" />
      <span className="neon-flare neon-flare--right" />
    </div>
  );
};

export default NeonWaveDivider;
