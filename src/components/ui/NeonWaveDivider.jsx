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
  const grad3 = `neonSilk3-${uid}`;
  const fillGrad1 = `neonSilkFill1-${uid}`;
  const fillGrad2 = `neonSilkFill2-${uid}`;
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
        viewBox="0 0 1440 180"
        preserveAspectRatio="none"
        className="neon-wave-svg"
        fill="none"
      >
        <defs>
          <linearGradient id={grad1} x1="0%" y1="50%" x2="100%" y2="50%">
            <stop offset="0%" stopColor="#22F2FF" stopOpacity="1" />
            <stop offset="32%" stopColor="#38BDF8" stopOpacity="0.95" />
            <stop offset="68%" stopColor="#3B82F6" stopOpacity="0.9" />
            <stop offset="100%" stopColor="#A855F7" stopOpacity="1" />
          </linearGradient>
          <linearGradient id={grad2} x1="0%" y1="50%" x2="100%" y2="50%">
            <stop offset="0%" stopColor="#0EA5E9" stopOpacity="0.25" />
            <stop offset="22%" stopColor="#22F2FF" stopOpacity="1" />
            <stop offset="52%" stopColor="#60A5FA" stopOpacity="0.85" />
            <stop offset="82%" stopColor="#00F0FF" stopOpacity="1" />
            <stop offset="100%" stopColor="#8B5CF6" stopOpacity="0.45" />
          </linearGradient>
          <linearGradient id={grad3} x1="0%" y1="50%" x2="100%" y2="50%">
            <stop offset="0%" stopColor="#38BDF8" stopOpacity="0.7" />
            <stop offset="50%" stopColor="#22F2FF" stopOpacity="1" />
            <stop offset="100%" stopColor="#7C3AED" stopOpacity="0.75" />
          </linearGradient>
          <linearGradient id={fillGrad1} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#00F0FF" stopOpacity="0.28" />
            <stop offset="48%" stopColor="#2563EB" stopOpacity="0.22" />
            <stop offset="100%" stopColor="#7C3AED" stopOpacity="0.26" />
          </linearGradient>
          <linearGradient id={fillGrad2} x1="0%" y1="100%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#2563EB" stopOpacity="0.16" />
            <stop offset="50%" stopColor="#00F0FF" stopOpacity="0.26" />
            <stop offset="100%" stopColor="#38BDF8" stopOpacity="0.14" />
          </linearGradient>
          <filter id={bloomId} x="-10%" y="-45%" width="120%" height="190%">
            <feGaussianBlur stdDeviation="5.5" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* Volumetric layered silk fills */}
        <path
          d="M0,126 C220,38 470,156 750,86 C1030,18 1220,144 1440,64 L1440,180 L0,180 Z"
          fill={`url(#${fillGrad1})`}
        />
        <path
          d="M0,78 C290,158 560,34 880,112 C1140,174 1300,52 1440,104 L1440,180 L0,180 Z"
          fill={`url(#${fillGrad2})`}
        />

        {/* Crisp glowing silk ribbon strokes */}
        <path
          d="M-20,56 C230,148 480,138 750,82 C1020,26 1230,136 1460,44"
          stroke={`url(#${grad1})`}
          strokeWidth="2.8"
          filter={`url(#${bloomId})`}
        />
        <path
          d="M-20,128 C260,38 530,162 820,96 C1100,32 1265,142 1460,84"
          stroke={`url(#${grad2})`}
          strokeWidth="2.4"
          filter={`url(#${bloomId})`}
        />
        <path
          d="M-20,154 C320,104 640,166 980,116 C1190,88 1330,140 1460,120"
          stroke={`url(#${grad3})`}
          strokeWidth="1.6"
          filter={`url(#${bloomId})`}
        />
        {/* Glowing neon horizon beam */}
        <line
          x1="0"
          y1="176"
          x2="1440"
          y2="176"
          stroke={`url(#${grad3})`}
          strokeWidth="2.5"
          opacity="0.82"
          filter={`url(#${bloomId})`}
        />
      </svg>

      <span className="neon-flare neon-flare--left" />
      <span className="neon-flare neon-flare--right" />
    </div>
  );
};

export default NeonWaveDivider;
