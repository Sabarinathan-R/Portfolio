import { useId } from "react";
import "./NeonWaveDivider.css";

/**
 * Animated volumetric neon cyan + electric-blue silk energy wave.
 * Uses seamless 2x repeating bezier ribbons translating smoothly in CSS.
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

      <div className="neon-wave-track neon-wave-track--slow">
        <svg
          viewBox="0 0 2880 180"
          preserveAspectRatio="none"
          className="neon-wave-svg"
          fill="none"
        >
          <defs>
            <linearGradient id={grad1} x1="0%" y1="50%" x2="100%" y2="50%">
              <stop offset="0%" stopColor="#22F2FF" stopOpacity="1" />
              <stop offset="25%" stopColor="#38BDF8" stopOpacity="0.95" />
              <stop offset="50%" stopColor="#A855F7" stopOpacity="0.95" />
              <stop offset="75%" stopColor="#38BDF8" stopOpacity="0.95" />
              <stop offset="100%" stopColor="#22F2FF" stopOpacity="1" />
            </linearGradient>
            <linearGradient id={grad2} x1="0%" y1="50%" x2="100%" y2="50%">
              <stop offset="0%" stopColor="#00F0FF" stopOpacity="0.9" />
              <stop offset="30%" stopColor="#60A5FA" stopOpacity="0.85" />
              <stop offset="60%" stopColor="#00F0FF" stopOpacity="1" />
              <stop offset="85%" stopColor="#8B5CF6" stopOpacity="0.85" />
              <stop offset="100%" stopColor="#00F0FF" stopOpacity="0.9" />
            </linearGradient>
            <linearGradient id={grad3} x1="0%" y1="50%" x2="100%" y2="50%">
              <stop offset="0%" stopColor="#38BDF8" stopOpacity="0.85" />
              <stop offset="50%" stopColor="#22F2FF" stopOpacity="1" />
              <stop offset="100%" stopColor="#38BDF8" stopOpacity="0.85" />
            </linearGradient>
            <linearGradient id={fillGrad1} x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#00F0FF" stopOpacity="0.26" />
              <stop offset="50%" stopColor="#2563EB" stopOpacity="0.22" />
              <stop offset="100%" stopColor="#7C3AED" stopOpacity="0.26" />
            </linearGradient>
            <linearGradient id={fillGrad2} x1="0%" y1="100%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#2563EB" stopOpacity="0.18" />
              <stop offset="50%" stopColor="#00F0FF" stopOpacity="0.24" />
              <stop offset="100%" stopColor="#38BDF8" stopOpacity="0.18" />
            </linearGradient>
            <filter id={bloomId} x="-5%" y="-40%" width="110%" height="180%">
              <feGaussianBlur stdDeviation="5" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          {/* 2x seamlessly tiling 1440px period silk waves */}
          <path
            d="M0,118 C360,34 720,158 1080,84 C1260,48 1350,82 1440,118 C1800,34 2160,158 2520,84 C2700,48 2790,82 2880,118 L2880,180 L0,180 Z"
            fill={`url(#${fillGrad1})`}
          />
          <path
            d="M0,84 C360,158 720,34 1080,108 C1260,144 1350,110 1440,84 C1800,158 2160,34 2520,108 C2700,144 2790,110 2880,84 L2880,180 L0,180 Z"
            fill={`url(#${fillGrad2})`}
          />

          <path
            d="M0,62 C360,148 720,24 1080,102 C1260,136 1350,92 1440,62 C1800,148 2160,24 2520,102 C2700,136 2790,92 2880,62"
            stroke={`url(#${grad1})`}
            strokeWidth="2.8"
            filter={`url(#${bloomId})`}
          />
          <path
            d="M0,126 C360,40 720,162 1080,86 C1260,52 1350,96 1440,126 C1800,40 2160,162 2520,86 C2700,52 2790,96 2880,126"
            stroke={`url(#${grad2})`}
            strokeWidth="2.4"
            filter={`url(#${bloomId})`}
          />
        </svg>
      </div>

      {/* Fast secondary counter-flowing shimmer ribbon */}
      <div className="neon-wave-track neon-wave-track--fast">
        <svg
          viewBox="0 0 2880 180"
          preserveAspectRatio="none"
          className="neon-wave-svg"
          fill="none"
        >
          <path
            d="M0,146 C360,96 720,164 1080,114 C1260,92 1350,128 1440,146 C1800,96 2160,164 2520,114 C2700,92 2790,128 2880,146"
            stroke={`url(#${grad3})`}
            strokeWidth="1.8"
            opacity="0.88"
          />
          <line
            x1="0"
            y1="176"
            x2="2880"
            y2="176"
            stroke={`url(#${grad3})`}
            strokeWidth="2.4"
            opacity="0.78"
          />
        </svg>
      </div>

      <span className="neon-flare neon-flare--left" />
      <span className="neon-flare neon-flare--right" />
    </div>
  );
};

export default NeonWaveDivider;
