
export const SRMonogram = ({ size = 38 }) => (
  <svg width={size} height={size} viewBox="0 0 64 64" fill="none" aria-hidden="true">
    <rect width="64" height="64" rx="16" fill="rgba(5, 13, 35, 0.9)" />
    <rect x="1.5" y="1.5" width="61" height="61" rx="14.5" stroke="url(#srBorder)" strokeWidth="2" />
    <path
      d="M29 19H19C15.686 19 13 21.686 13 25C13 28.314 15.686 31 19 31H25C28.314 31 31 33.686 31 37C31 40.314 28.314 43 25 43H14"
      stroke="url(#srCyan)"
      strokeWidth="5.2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M36 43V19H46C49.866 19 53 22.134 53 26C53 29.866 49.866 33 46 33H36M44 33L52 43"
      stroke="url(#srViolet)"
      strokeWidth="5.2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <defs>
      <linearGradient id="srBorder" x1="0" y1="0" x2="64" y2="64" gradientUnits="userSpaceOnUse">
        <stop stopColor="#00F0FF" />
        <stop offset="0.5" stopColor="#2563EB" />
        <stop offset="1" stopColor="#7C3AED" />
      </linearGradient>
      <linearGradient id="srCyan" x1="13" y1="19" x2="31" y2="43" gradientUnits="userSpaceOnUse">
        <stop stopColor="#00F0FF" />
        <stop offset="1" stopColor="#3B82F6" />
      </linearGradient>
      <linearGradient id="srViolet" x1="36" y1="19" x2="53" y2="43" gradientUnits="userSpaceOnUse">
        <stop stopColor="#38BDF8" />
        <stop offset="1" stopColor="#8B5CF6" />
      </linearGradient>
    </defs>
  </svg>
);

export const LinkedInIcon = ({ size = 18 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
  </svg>
);

export const GitHubIcon = ({ size = 18 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M12 2A10 10 0 0 0 2 12c0 4.42 2.87 8.17 6.84 9.5c.5.08.66-.23.66-.5v-1.69c-2.77.6-3.36-1.34-3.36-1.34c-.46-1.16-1.11-1.47-1.11-1.47c-.91-.62.07-.6.07-.6c1 .07 1.53 1.03 1.53 1.03c.87 1.52 2.34 1.07 2.91.83c.09-.65.35-1.09.63-1.34c-2.22-.25-4.55-1.11-4.55-4.92c0-1.11.38-2 1.03-2.71c-.1-.25-.45-1.29.1-2.64c0 0 .84-.27 2.75 1.02c.79-.22 1.65-.33 2.5-.33c.85 0 1.71.11 2.5.33c1.91-1.29 2.75-1.02 2.75-1.02c.55 1.35.2 2.39.1 2.64c.65.71 1.03 1.6 1.03 2.71c0 3.82-2.34 4.66-4.57 4.91c.36.31.69.92.69 1.85V21c0 .27.16.59.67.5C19.14 20.16 22 16.42 22 12A10 10 0 0 0 12 2Z" />
  </svg>
);

export const InstagramIcon = ({ size = 18 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
  </svg>
);

export const FlutterLogo = ({ size = 30 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <path d="M14.314 2L3.5 12.814L6.84 16.154L20.994 2H14.314Z" fill="#38BDF8" />
    <path d="M14.314 11.298L8.532 17.08L11.872 20.42L14.314 17.978L20.994 11.298H14.314Z" fill="#00F0FF" />
    <path d="M11.872 20.42L14.314 22.862H20.994L15.212 17.08L11.872 20.42Z" fill="#2563EB" />
    <path d="M8.532 17.08L11.872 13.74L15.212 17.08L11.872 20.42L8.532 17.08Z" fill="#0284C7" />
  </svg>
);

const TechLogo = ({ id, color = "#38BDF8", size = 30 }) => {
  switch (id) {
    case "flutter":
      return <FlutterLogo size={size} />;
    case "dart":
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M5.5 5.5L12.5 2L21 10.5V18.5L17.5 21H9L3 15V7.5L5.5 5.5Z" fill="#0284C7" />
          <path d="M5.5 5.5H14L21 12.5V18.5L14 18.5L5.5 10V5.5Z" fill="#38BDF8" />
          <path d="M5.5 5.5L12.5 2L16.5 6H9.5L5.5 5.5Z" fill="#00F0FF" />
        </svg>
      );
    case "firebase":
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M5 18.5L7.8 3.2C8 2.3 9.2 2.1 9.6 2.9L12.2 7.8L5 18.5Z" fill="#F59E0B" />
          <path d="M5 18.5L15.4 8.2C16 7.6 17 7.9 17.2 8.7L19 18.5L12 22.3L5 18.5Z" fill="#FBBF24" />
          <path d="M5 18.5L12.2 7.8L14.1 11.4L5 18.5Z" fill="#D97706" />
        </svg>
      );
    case "getx":
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M4 6L10 12L4 18" stroke="#A855F7" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M20 6L14 12L20 18" stroke="#00F0FF" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="12" cy="12" r="2.2" fill="#E879F9" />
        </svg>
      );
    case "bloc":
    case "cubit":
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M12 2.5L20 7V17L12 21.5L4 17V7L12 2.5Z" stroke={color} strokeWidth="2" fill="rgba(59,130,246,0.16)" />
          <path d="M12 2.5V12M12 12L20 7M12 12L4 7M12 12V21.5" stroke="#00F0FF" strokeWidth="1.6" />
        </svg>
      );
    case "provider":
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <circle cx="12" cy="6" r="3" fill="#00F0FF" />
          <circle cx="6" cy="17" r="3" fill="#3B82F6" />
          <circle cx="18" cy="17" r="3" fill="#8B5CF6" />
          <path d="M10.5 8.5L7.5 14.5M13.5 8.5L16.5 14.5M9 17H15" stroke="#38BDF8" strokeWidth="1.8" />
        </svg>
      );
    case "rest":
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M7 8L3 12L7 16M17 8L21 12L17 16" stroke="#00F0FF" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M13.5 5L10.5 19" stroke="#3B82F6" strokeWidth="2.2" strokeLinecap="round" />
        </svg>
      );
    case "nodejs":
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M12 2.5L20.5 7.3V16.7L12 21.5L3.5 16.7V7.3L12 2.5Z" fill="rgba(34,197,94,0.18)" stroke="#22C55E" strokeWidth="2" />
          <path d="M9.5 15V9L14.5 15V9" stroke="#4ADE80" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case "mongodb":
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M12 2.5C15.5 6.5 17 10.5 17 13.8C17 17.2 14.6 19.6 12 21.5C9.4 19.6 7 17.2 7 13.8C7 10.5 8.5 6.5 12 2.5Z" fill="#10B981" fillOpacity="0.85" />
          <path d="M12 6V21.5" stroke="#A7F3D0" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      );
    case "mysql":
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <ellipse cx="12" cy="6.5" rx="7.5" ry="3" stroke="#38BDF8" strokeWidth="2" fill="rgba(56,189,248,0.18)" />
          <path d="M4.5 6.5V17.5C4.5 19.16 7.86 20.5 12 20.5C16.14 20.5 19.5 19.16 19.5 17.5V6.5" stroke="#38BDF8" strokeWidth="2" />
          <path d="M4.5 12C4.5 13.66 7.86 15 12 15C16.14 15 19.5 13.66 19.5 12" stroke="#00F0FF" strokeWidth="1.8" />
        </svg>
      );
    case "git":
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <rect x="3.5" y="12" width="12" height="12" rx="2.2" transform="rotate(-45 3.5 12)" fill="rgba(249,115,22,0.2)" stroke="#F97316" strokeWidth="1.8" />
          <circle cx="12" cy="7.5" r="1.8" fill="#FB923C" />
          <circle cx="12" cy="16" r="1.8" fill="#FB923C" />
          <circle cx="16" cy="12" r="1.8" fill="#FB923C" />
          <path d="M12 9.3V14.2M12 9.5L14.8 11" stroke="#FDBA74" strokeWidth="1.6" />
        </svg>
      );
    case "cicd":
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M19 8A7.5 7.5 0 0 0 5.5 9M5 16A7.5 7.5 0 0 0 18.5 15" stroke="#A78BFA" strokeWidth="2.2" strokeLinecap="round" />
          <path d="M19 4.5V8.5H15M5 19.5V15.5H9" stroke="#00F0FF" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case "supabase":
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M13.5 3L5 13.5H12L10.5 21L19 10.5H12L13.5 3Z" fill="#34D399" stroke="#6EE7B7" strokeWidth="1.4" strokeLinejoin="round" />
        </svg>
      );
    case "maps":
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M12 21C12 21 18.5 14.4 18.5 9.5C18.5 5.9 15.6 3 12 3C8.4 3 5.5 5.9 5.5 9.5C5.5 14.4 12 21 12 21Z" fill="rgba(56,189,248,0.2)" stroke="#38BDF8" strokeWidth="2" />
          <circle cx="12" cy="9.5" r="2.6" fill="#00F0FF" />
        </svg>
      );
    case "razorpay":
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M14.5 3L9 13.5L13.5 11.5L10.5 21L18.5 9.5L13.5 11.5L14.5 3Z" fill="#3B82F6" stroke="#60A5FA" strokeWidth="1.2" strokeLinejoin="round" />
          <path d="M5.5 21L8.5 14" stroke="#00F0FF" strokeWidth="2.4" strokeLinecap="round" />
        </svg>
      );
    case "cashfree":
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <rect x="3" y="5" width="18" height="14" rx="3" stroke="#A855F7" strokeWidth="2" fill="rgba(168,85,247,0.16)" />
          <path d="M3 10H21M7 15H12" stroke="#00F0FF" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );
    case "mlkit":
    default:
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <rect x="6" y="6" width="12" height="12" rx="2.5" stroke="#00F0FF" strokeWidth="2" fill="rgba(0,240,255,0.14)" />
          <circle cx="12" cy="12" r="2.5" fill="#38BDF8" />
          <path d="M12 2V6M12 18V22M2 12H6M18 12H22" stroke="#3B82F6" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );
  }
};

export default TechLogo;
