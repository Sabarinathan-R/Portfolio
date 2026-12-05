
import flutterWebp from "../../assets/tech/flutter.webp";
import dartWebp from "../../assets/tech/dart.webp";
import firebaseWebp from "../../assets/tech/firebase.webp";
import getxWebp from "../../assets/tech/getx.webp";
import blocWebp from "../../assets/tech/bloc.webp";
import providerWebp from "../../assets/tech/provider.webp";
import cubitWebp from "../../assets/tech/cubit.webp";
import restWebp from "../../assets/tech/rest.webp";
import nodejsWebp from "../../assets/tech/nodejs.webp";
import mongodbWebp from "../../assets/tech/mongodb.webp";
import mysqlWebp from "../../assets/tech/mysql.webp";
import gitWebp from "../../assets/tech/git.webp";
import cicdWebp from "../../assets/tech/cicd.webp";
import supabaseWebp from "../../assets/tech/supabase.webp";
import mapsWebp from "../../assets/tech/maps.webp";
import razorpayWebp from "../../assets/tech/razorpay.webp";
import cashfreeWebp from "../../assets/tech/cashfree.webp";
import mlkitWebp from "../../assets/tech/mlkit.webp";
import agoraWebp from "../../assets/tech/agora.webp";
import websocketsWebp from "../../assets/tech/websockets.webp";
import riverpodWebp from "../../assets/tech/riverpod.webp";
import cleanarchWebp from "../../assets/tech/cleanarch.webp";
import offlineWebp from "../../assets/tech/offline.webp";
import i18nWebp from "../../assets/tech/i18n.webp";
import deeplinkingWebp from "../../assets/tech/deeplinking.webp";
import onnxWebp from "../../assets/tech/onnx.webp";
import tensorflowWebp from "../../assets/tech/tensorflow.webp";
import geminiWebp from "../../assets/tech/gemini.webp";
import appleiapWebp from "../../assets/tech/appleiap.webp";
import biometricWebp from "../../assets/tech/biometric.webp";
import awsWebp from "../../assets/tech/aws.webp";
import pythonWebp from "../../assets/tech/python.webp";
import laravelWebp from "../../assets/tech/laravel.webp";
import storeopsWebp from "../../assets/tech/storeops.webp";
import devtoolsWebp from "../../assets/tech/devtools.webp";

const TECH_WEBP_ICONS = {
  flutter: flutterWebp,
  dart: dartWebp,
  firebase: firebaseWebp,
  getx: getxWebp,
  bloc: blocWebp,
  provider: providerWebp,
  cubit: cubitWebp,
  rest: restWebp,
  nodejs: nodejsWebp,
  mongodb: mongodbWebp,
  mysql: mysqlWebp,
  git: gitWebp,
  cicd: cicdWebp,
  supabase: supabaseWebp,
  maps: mapsWebp,
  razorpay: razorpayWebp,
  cashfree: cashfreeWebp,
  mlkit: mlkitWebp,
  agora: agoraWebp,
  websockets: websocketsWebp,
  riverpod: riverpodWebp,
  cleanarch: cleanarchWebp,
  offline: offlineWebp,
  i18n: i18nWebp,
  deeplinking: deeplinkingWebp,
  onnx: onnxWebp,
  tensorflow: tensorflowWebp,
  gemini: geminiWebp,
  appleiap: appleiapWebp,
  biometric: biometricWebp,
  aws: awsWebp,
  python: pythonWebp,
  laravel: laravelWebp,
  storeops: storeopsWebp,
  devtools: devtoolsWebp,
};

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

export const WhatsAppIcon = ({ size = 18 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M12.031 2c-5.516 0-9.969 4.453-9.969 9.969 0 1.766.469 3.484 1.344 5l-1.406 5.156 5.281-1.391c1.469.797 3.109 1.219 4.75 1.219 5.516 0 9.969-4.453 9.969-9.984C22 6.453 17.547 2 12.031 2zm5.813 14.125c-.25.703-1.438 1.344-2 1.422-.516.078-1.156.109-1.875-.125-.438-.141-1-.328-1.719-.641-3.016-1.297-4.984-4.328-5.141-4.531-.156-.203-1.234-1.641-1.234-3.125s.781-2.219 1.063-2.516c.281-.297.609-.375.813-.375.203 0 .406 0 .578.016.188.016.438-.078.688.531.25.609.859 2.094.938 2.25.078.156.125.344.031.547-.109.203-.156.328-.313.5-.156.172-.328.391-.469.531-.156.156-.328.328-.141.641.188.313.844 1.391 1.813 2.25 1.25 1.109 2.297 1.453 2.609 1.609.313.156.5.125.688-.078.188-.203.797-.922 1.016-1.25.219-.313.438-.266.734-.156.297.109 1.891.891 2.219 1.047.328.172.547.25.625.391.078.141.078.813-.172 1.516z" />
  </svg>
);

export const AndroidLogo = ({ size = 16, className = "" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
    {/* Antennae */}
    <path
      d="M8.6 3.9L7.1 1.6M15.4 3.9L16.9 1.6"
      stroke="currentColor"
      strokeWidth="1.25"
      strokeLinecap="round"
    />
    {/* Head with crisp cutout eyes */}
    <path
      fillRule="evenodd"
      clipRule="evenodd"
      d="M6.4 8.6a5.6 5.6 0 0 1 11.2 0H6.4ZM9.3 5.5a.75.75 0 1 0 0 1.5.75.75 0 0 0 0-1.5Zm5.4 0a.75.75 0 1 0 0 1.5.75.75 0 0 0 0-1.5Z"
    />
    {/* Full torso */}
    <path d="M6.4 9.5h11.2v7.3a1.3 1.3 0 0 1-1.3 1.3H7.7a1.3 1.3 0 0 1-1.3-1.3V9.5Z" />
    {/* Arms */}
    <rect x="3.5" y="9.5" width="2.1" height="6.8" rx="1.05" />
    <rect x="18.4" y="9.5" width="2.1" height="6.8" rx="1.05" />
    {/* Legs */}
    <rect x="8.2" y="17.6" width="2.2" height="4.4" rx="1.1" />
    <rect x="13.6" y="17.6" width="2.2" height="4.4" rx="1.1" />
  </svg>
);

export const AppleLogo = ({ size = 16, className = "" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
    <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M15.96 6.32c.68-.83 1.14-1.97 1.01-3.12-.98.04-2.17.65-2.87 1.47-.63.72-1.18 1.89-1.03 3 1.1.09 2.21-.53 2.89-1.35z" />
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

const TechLogo = ({ id, size = 30 }) => {
  const src = TECH_WEBP_ICONS[id];
  if (src) {
    return (
      <img
        src={src}
        alt=""
        width={size}
        height={size}
        className="tech-logo-img"
        loading="lazy"
        decoding="async"
        draggable={false}
      />
    );
  }
  return <FlutterLogo size={size} />;
};

export default TechLogo;
