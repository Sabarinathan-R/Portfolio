import { useId, useMemo } from "react";
import "./NeonWaveDivider.css";

/**
 * Generates an infinitely smooth periodic harmonic sine curve across 0..2880px
 * (exact 1440px period so seamless infinite CSS translation has zero seams or kinks).
 */
function buildSmoothWavePath({
  baseY,
  amp1,
  amp2 = 0,
  phase1 = 0,
  phase2 = 0,
  closeToBottom = false,
}) {
  const width = 2880;
  const period = 1440;
  const step = 24;
  const points = [];

  for (let x = 0; x <= width; x += step) {
    const theta = (2 * Math.PI * x) / period;
    const y =
      baseY +
      amp1 * Math.sin(theta + phase1) +
      amp2 * Math.sin(2 * theta + phase2);
    points.push(`${x === 0 ? "M" : "L"}${x},${y.toFixed(2)}`);
  }

  if (closeToBottom) {
    points.push(`L${width},180 L0,180 Z`);
  }

  return points.join(" ");
}

const NeonWaveDivider = ({ variant = "default", flip = false }) => {
  const uid = useId().replace(/:/g, "");
  const grad1 = `neonSilk1-${uid}`;
  const grad2 = `neonSilk2-${uid}`;
  const grad3 = `neonSilk3-${uid}`;
  const fillGrad1 = `neonSilkFill1-${uid}`;
  const fillGrad2 = `neonSilkFill2-${uid}`;
  const bloomId = `neonBloom-${uid}`;

  const paths = useMemo(
    () => ({
      fill1: buildSmoothWavePath({
        baseY: 102,
        amp1: 32,
        amp2: 10,
        phase1: 0.2,
        phase2: 1.1,
        closeToBottom: true,
      }),
      fill2: buildSmoothWavePath({
        baseY: 112,
        amp1: -28,
        amp2: 12,
        phase1: 0.9,
        phase2: 0.4,
        closeToBottom: true,
      }),
      stroke1: buildSmoothWavePath({
        baseY: 88,
        amp1: 36,
        amp2: 11,
        phase1: 0.2,
        phase2: 1.1,
      }),
      stroke2: buildSmoothWavePath({
        baseY: 98,
        amp1: -32,
        amp2: 12,
        phase1: 0.9,
        phase2: 0.4,
      }),
      stroke3: buildSmoothWavePath({
        baseY: 118,
        amp1: 22,
        amp2: -8,
        phase1: 2.1,
        phase2: 0.6,
      }),
    }),
    []
  );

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
              <stop offset="30%" stopColor="#60A5FA" stopOpacity="0.88" />
              <stop offset="60%" stopColor="#00F0FF" stopOpacity="1" />
              <stop offset="85%" stopColor="#8B5CF6" stopOpacity="0.88" />
              <stop offset="100%" stopColor="#00F0FF" stopOpacity="0.9" />
            </linearGradient>
            <linearGradient id={grad3} x1="0%" y1="50%" x2="100%" y2="50%">
              <stop offset="0%" stopColor="#38BDF8" stopOpacity="0.85" />
              <stop offset="50%" stopColor="#22F2FF" stopOpacity="1" />
              <stop offset="100%" stopColor="#38BDF8" stopOpacity="0.85" />
            </linearGradient>
            <linearGradient id={fillGrad1} x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#00F0FF" stopOpacity="0.22" />
              <stop offset="50%" stopColor="#2563EB" stopOpacity="0.18" />
              <stop offset="100%" stopColor="#7C3AED" stopOpacity="0.22" />
            </linearGradient>
            <linearGradient id={fillGrad2} x1="0%" y1="100%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#2563EB" stopOpacity="0.14" />
              <stop offset="50%" stopColor="#00F0FF" stopOpacity="0.22" />
              <stop offset="100%" stopColor="#38BDF8" stopOpacity="0.14" />
            </linearGradient>
            <filter id={bloomId} x="-5%" y="-40%" width="110%" height="180%">
              <feGaussianBlur stdDeviation="5.5" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          <path d={paths.fill1} fill={`url(#${fillGrad1})`} />
          <path d={paths.fill2} fill={`url(#${fillGrad2})`} />

          <path
            d={paths.stroke1}
            stroke={`url(#${grad1})`}
            strokeWidth="2.8"
            strokeLinecap="round"
            strokeLinejoin="round"
            filter={`url(#${bloomId})`}
          />
          <path
            d={paths.stroke2}
            stroke={`url(#${grad2})`}
            strokeWidth="2.4"
            strokeLinecap="round"
            strokeLinejoin="round"
            filter={`url(#${bloomId})`}
          />
        </svg>
      </div>

      <div className="neon-wave-track neon-wave-track--fast">
        <svg
          viewBox="0 0 2880 180"
          preserveAspectRatio="none"
          className="neon-wave-svg"
          fill="none"
        >
          <path
            d={paths.stroke3}
            stroke={`url(#${grad3})`}
            strokeWidth="1.9"
            strokeLinecap="round"
            strokeLinejoin="round"
            opacity="0.88"
          />
        </svg>
      </div>

      <span className="neon-flare neon-flare--left" />
      <span className="neon-flare neon-flare--right" />
    </div>
  );
};

export default NeonWaveDivider;
