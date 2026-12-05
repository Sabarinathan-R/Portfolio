import profileHero from "../assets/profile1.webp";
import profileWorkspace from "../assets/profile.webp";
import resumePdf from "../assets/Sabarinathan_R Resume.pdf";

import heroCenterpiece3D from "../assets/generated/hero-centerpiece-3d.png";
import aboutPortraitFrame3D from "../assets/generated/about-portrait-frame-3d.png";
import aboutLaptop3D from "../assets/generated/about-laptop-3d.png";
import experienceBriefcase3D from "../assets/generated/experience-briefcase-3d.png";
import achievementsTrophy3D from "../assets/generated/achievements-trophy-3d.png";
import achExp3D from "../assets/generated/ach-exp-3d.png";
import achApps3D from "../assets/generated/ach-apps-3d.png";
import achPerf3D from "../assets/generated/ach-perf-3d.png";
import highlightsPhone3D from "../assets/generated/highlights-phone-3d.png";
import contactPlane3D from "../assets/generated/contact-plane-3d.png";

import {
  dlr,
  catbuild,
  expert,
  lm,
  ayush,
  community,
  spaceexplorer,
  siddha360,
  nutask,
  onstruSuper,
  aiAtSite,
  driversDeck,
  dacdiag,
  cogosmart,
  onstruMart,
  onstruPorter,
  rootmentsLogo,
  cTechLogo,
  velanCalendarLogo,
  infinityCNX,
  magaranthamMart,
  livingBrains,
  gradenvy,
  calgen,
  eminenceGifts,
  rskAcademy,
  merakaam,
  nulinzHrms,
  calgen3D,
  gradEnvy3D,
  rskAcademy3D,
  eminenceGifts3D,
  driversDeck3D,
  dacdiag3D,
  expertInternal3D,
  onstruPorter3D,
  onstruSocial3D,
  cogosmart3D,
  merakaam3D,
  dlr3D,
  nulinzHrms3D,
  velanCalendar3D,
  aiAtSite3D,
  cnxLeads3D,
} from "../assets/projects";

export const MEDIA = {
  profileHero,
  profileWorkspace,
  resumePdf,
  heroCenterpiece3D,
  aboutPortraitFrame3D,
  aboutLaptop3D,
  experienceBriefcase3D,
  achievementsTrophy3D,
  achExp3D,
  achApps3D,
  achPerf3D,
  highlightsPhone3D,
  contactPlane3D,
};

export const PROFILE = {
  brandInitials: "SR",
  name: "Sabarinathan R",
  greeting: "Hello, I'm",
  title: "Senior Flutter Developer | Mobile Application Engineer",
  heroIntro:
    "Engineering scalable, production-grade Android & iOS applications with Flutter, Dart, Firebase, AI automation, and clean architecture — delivering 25+ real-world apps across diverse industries.",
  aboutHeading: "Turning Ideas Into Reality",
  aboutParagraphs: [
    "I'm Sabarinathan R, a Senior Flutter Developer based in Salem, Tamil Nadu, India with 3+ years of hands-on experience designing, architecting, and shipping cross-platform mobile applications for Android and iOS.",
    "At Nulinz Technology, I lead a team of 5 Flutter developers, oversee sprint execution and store deployments, and specialize in state management, REST API integration, real-time tracking, AI-powered workflows, and 30% performance optimization.",
  ],
  education: {
    degree: "B.Tech Information Technology",
    institution: "Park College of Engineering and Technology, Coimbatore",
    period: "Aug 2019 – Jul 2023 • CGPA 8.26 / 10",
  },
  company: "Nulinz Technology",
  location: "Salem, Tamil Nadu, India",
  languages: "Tamil, English",
  email: "gurusabari00@gmail.com",
  phone: "+91 81245 19096",
  whatsappUrl: "https://wa.me/8124519096",
  socials: [
    {
      name: "LinkedIn",
      url: "https://www.linkedin.com/in/sabarinathan-profile",
      icon: "linkedin",
    },
    {
      name: "GitHub",
      url: "https://github.com/Sabarinathan-R",
      icon: "github",
    },
    {
      name: "Instagram",
      url: "https://www.instagram.com/crazy.sabari",
      icon: "instagram",
    },
    {
      name: "Phone",
      url: "tel:+918124519096",
      icon: "phone",
    },
  ],
  heroStats: [
    { value: 3, suffix: "+", label: "Years Experience", icon: "briefcase" },
    { value: 25, suffix: "+", label: "Apps Delivered", icon: "rocket" },
    { value: 5, suffix: "+", label: "Team Members Led", icon: "users" },
  ],
};

export const TECHNOLOGIES = [
  { id: "flutter", name: "Flutter", category: "Cross-Platform SDK", color: "#38BDF8" },
  { id: "dart", name: "Dart", category: "Core Language", color: "#00F0FF" },
  { id: "firebase", name: "Firebase", category: "Auth • FCM • Cloud", color: "#F59E0B" },
  { id: "getx", name: "GetX", category: "State & Routing", color: "#A855F7" },
  { id: "bloc", name: "BLoC", category: "Reactive State", color: "#3B82F6" },
  { id: "provider", name: "Provider", category: "Dependency State", color: "#06B6D4" },
  { id: "cubit", name: "Cubit", category: "Lightweight BLoC", color: "#60A5FA" },
  { id: "rest", name: "REST APIs", category: "Backend Sync", color: "#00F0FF" },
  { id: "nodejs", name: "Node.js", category: "Backend Runtime", color: "#22C55E" },
  { id: "mongodb", name: "MongoDB", category: "NoSQL Database", color: "#10B981" },
  { id: "mysql", name: "MySQL", category: "Relational DB", color: "#38BDF8" },
  { id: "git", name: "Git", category: "Version Control", color: "#F97316" },
  { id: "cicd", name: "CI/CD", category: "Store Automation", color: "#8B5CF6" },
  { id: "supabase", name: "Supabase", category: "Realtime Backend", color: "#34D399" },
  { id: "maps", name: "Google Maps", category: "Live GPS Tracking", color: "#38BDF8" },
  { id: "razorpay", name: "Razorpay", category: "Payment Gateway", color: "#3B82F6" },
  { id: "cashfree", name: "Cashfree", category: "Payment Gateway", color: "#A855F7" },
  { id: "mlkit", name: "ML Kit & CV", category: "Face Recognition AI", color: "#00F0FF" },
  { id: "agora", name: "Agora SDK", category: "Voice • Video • Whiteboard", color: "#099DFD" },
  { id: "websockets", name: "WebSockets", category: "Realtime Sync & Chat", color: "#00F0FF" },
  { id: "riverpod", name: "Riverpod", category: "Reactive State & DI", color: "#38BDF8" },
  { id: "cleanarch", name: "Clean Architecture", category: "Modular • MVVM", color: "#6366F1" },
  { id: "offline", name: "Offline Sync", category: "Local DB • Offline Maps", color: "#22C55E" },
  { id: "i18n", name: "Localization (ARB)", category: "Multi-Language i18n", color: "#F59E0B" },
  { id: "deeplinking", name: "Deep Linking", category: "App & Universal Links", color: "#A855F7" },
  { id: "onnx", name: "ONNX Runtime AI", category: "Edge Face Verification", color: "#3B82F6" },
  { id: "tensorflow", name: "TensorFlow & CV", category: "OpenCV • Attendance AI", color: "#FF6F00" },
  { id: "gemini", name: "Gemini AI & RAG", category: "FastAPI • Vector Search", color: "#38BDF8" },
  { id: "appleiap", name: "Apple IAP", category: "In-App Purchase • AutoPay", color: "#E2E8F0" },
  { id: "biometric", name: "Biometric Auth", category: "FaceID & Fingerprint", color: "#10B981" },
  { id: "aws", name: "AWS S3 & Cloud", category: "Cloud Storage & Media", color: "#FF9900" },
  { id: "python", name: "Python", category: "FastAPI & Django APIs", color: "#3776AB" },
  { id: "laravel", name: "Laravel & PHP", category: "Backend REST APIs", color: "#FF2D20" },
  { id: "storeops", name: "App Publishing", category: "Play Console & App Store", color: "#34D399" },
  { id: "devtools", name: "Flutter DevTools", category: "60fps & Memory Profiling", color: "#00F0FF" },
];

export const PROJECTS_ROW_1 = [
  {
    id: "calgen",
    name: "Calgen",
    featured: true,
    category: "Voice • Social & Gaming",
    platform: "Android & iOS",
    shortDesc:
      "A live voice-chat app where users call verified hosts 1-on-1, play quick games, and send gifts.",
    coreSummary:
      "Calgen is a live voice marketplace where people talk one-on-one with verified hosts on topics like sports, business, tech, or motivation. Users buy coins to make voice calls, play interactive games like Carrom, Chess, and Ludo, and follow daily leaderboards, while hosts manage online availability, verify KYC, and withdraw earnings.",
    techSummary:
      "Built for Android and iOS using Flutter, Next.js, and AWS. Live 1-on-1 calling runs on Agora Voice SDK, real-time chats and status updates use WebSockets, mini games run smoothly at high frame rates, and coin purchases plus host payouts use In-App Purchases and automated KYC checks.",
    metrics: ["Agora 1-on-1 Voice", "High-FPS Mini Games", "Automated KYC Payouts"],
    stacks: [
      "Flutter",
      "Next.js",
      "AWS",
      "Agora Voice SDK",
      "WebSockets",
      "In-App Purchase",
      "KYC & Payouts",
      "High-FPS Games",
    ],
    image: calgen,
    cardVisual: calgen3D,
    accent: "#22C55E",
    androidLink: "https://play.google.com/store/apps/details?id=com.calgen.app",
    iosLink: "https://apps.apple.com/us/app/calgen/id6792811332",
  },
  {
    id: "grad-envy",
    name: "GradEnvy",
    featured: true,
    category: "CareerTech • Jobs & AI",
    platform: "Android & iOS",
    shortDesc:
      "An all-in-one career app for students and freshers to find jobs, build resumes, and join events.",
    coreSummary:
      "GradEnvy helps college students, fresh graduates, and freelancers find verified jobs, internships, and paid gigs in one place. Users can create ATS-friendly PDF resumes, explore AI tools, check in to events with QR passes, earn XP rewards, and store verified certificates in their Career Wallet.",
    techSummary:
      "Built for Android and iOS with Flutter, a Node.js backend, and Firebase. Real-time notifications and job updates run over WebSockets, resumes export cleanly to PDF, and subscriptions support Razorpay, Apple In-App Purchase, and AutoPay.",
    metrics: ["Cross-Platform Career Hub", "WebSocket Live Sync", "AutoPay & Apple IAP"],
    stacks: [
      "Flutter",
      "Node.js",
      "Firebase",
      "WebSockets",
      "Razorpay",
      "Apple In-App Purchase",
      "AutoPay",
    ],
    image: gradenvy,
    cardVisual: gradEnvy3D,
    accent: "#38BDF8",
    androidLink: "https://play.google.com/store/apps/details?id=com.grad.envy",
    iosLink: "https://apps.apple.com/us/app/grad-envy/id6830155823",
  },
  {
    id: "rsk-academy",
    name: "RSK Academy",
    featured: true,
    category: "EdTech • Live Classrooms",
    platform: "Android",
    shortDesc:
      "A NEET exam learning app with live teacher classes, recorded videos, and instant practice tests.",
    coreSummary:
      "RSK Academy (RSK Edge) helps medical students prepare for NEET through live online classes, recorded video lectures, chapter-wise practice tests, full mock exams, and PDF study notes. Teachers, students, and admins each get a dedicated view.",
    techSummary:
      "Built for phones and tablets using Flutter, Laravel, and AWS with Riverpod and GetX state management. Live classes and digital whiteboards run on Agora SDK, online tests show instant scores, and course payments run through Cashfree.",
    metrics: ["Agora Live Whiteboard", "3-Role Access Control", "Phone + Tablet UI"],
    stacks: [
      "Flutter",
      "Laravel",
      "AWS",
      "Agora SDK",
      "Agora Whiteboard",
      "Riverpod",
      "GetX",
      "Cashfree",
    ],
    image: rskAcademy,
    cardVisual: rskAcademy3D,
    accent: "#EF4444",
    androidLink: "https://play.google.com/store/apps/details?id=com.rskedge.app",
  },
  {
    id: "eminence-gifts",
    name: "Eminence Gifts",
    featured: true,
    category: "Corporate Gifting • ERP",
    platform: "Android & iOS",
    shortDesc:
      "A corporate gifting business app that tracks customer enquiries, orders, catalogues, and deliveries.",
    coreSummary:
      "Eminence Gifts helps corporate gifting teams manage every step from the first customer enquiry to final delivery. Staff can prepare quotations, build product catalogues, track branding requirements, monitor payments, and oversee field deliveries in one app.",
    techSummary:
      "Built for Android and iOS with Flutter, Python, and Django. Includes automatic PDF catalogue and report downloads, automated email tasks, employee attendance, and live field location tracking.",
    metrics: ["Enquiry-to-Delivery ERP", "Auto PDF & Mail Engine", "Live Field Tracking"],
    stacks: [
      "Flutter",
      "Python",
      "Django",
      "Catalogue PDF",
      "Auto Mail",
      "Attendance System",
      "Location Tracking",
    ],
    image: eminenceGifts,
    cardVisual: eminenceGifts3D,
    accent: "#3B82F6",
    androidLink: "https://play.google.com/store/apps/details?id=com.eminence.gifts.app",
    iosLink: "https://apps.apple.com/us/app/eminence-gifts/id6819972380",
  },
  {
    id: "drivers-deck",
    name: "Drivers Deck",
    featured: true,
    category: "Mobility • Live GPS Tracking",
    platform: "Android",
    shortDesc:
      "A driver hiring app where car owners book verified drivers and watch their live trip on a map.",
    coreSummary:
      "Drivers Deck connects car owners with verified acting and permanent drivers for daily or outstation trips. Owners can book drivers in multiple languages, watch live trip progress on a map, and pay inside the app — making driver booking 45% faster.",
    techSummary:
      "Built with Flutter and a Laravel backend. Live driver tracking uses Google Maps API, online payments run through Razorpay, and the interface supports multiple languages.",
    metrics: ["45% Faster Allocation", "Realtime Google Maps", "Razorpay + Multilingual"],
    stacks: ["Flutter", "Dart", "Laravel", "Google Maps API", "Razorpay", "Live Tracking"],
    image: driversDeck,
    cardVisual: driversDeck3D,
    accent: "#3B82F6",
    androidLink: "https://play.google.com/store/apps/details?id=com.driversdeck.app",
  },
  {
    id: "dacdiag",
    name: "DacDiag",
    featured: true,
    category: "Healthcare • Telemedicine",
    platform: "Android",
    shortDesc:
      "A healthcare app for booking doctor appointments, joining video checkups, and viewing lab reports.",
    coreSummary:
      "DacDiag makes it simple for patients to book doctor appointments, attend private video consultations from home, and receive digital medical reports without extra clinic visits — improving patient access by 50% and cutting admin work by 40%.",
    techSummary:
      "Built with Flutter and Firebase. Encrypted HD doctor-patient video calls run on Agora SDK, backed by appointment notifications and digital report sharing.",
    metrics: ["50% Higher Reach", "40% Less Admin Load", "Encrypted Agora HD"],
    stacks: ["Flutter", "Agora SDK", "Firebase", "Healthcare Workflows", "Notifications"],
    image: dacdiag,
    cardVisual: dacdiag3D,
    accent: "#06B6D4",
    androidLink: "https://play.google.com/store/apps/details?id=com.dacdiag.app",
  },
  {
    id: "expert-internal",
    name: "Expert Internal",
    featured: true,
    category: "Enterprise • Workforce",
    platform: "Android & iOS",
    shortDesc:
      "A company team app to assign daily tasks, map field visits, and share instant work updates.",
    coreSummary:
      "Expert Internal helps company staff and field teams organize daily tasks, check in from client visit locations on a map, and keep managers updated on work progress from one shared place.",
    techSummary:
      "Built for Android and iOS with Flutter, PHP, MySQL, and Firebase. Supports real-time task syncing, GPS map check-ins, and instant Firebase alerts.",
    metrics: ["Android + iOS Live", "GPS Geo-Check-Ins", "Realtime Task Sync"],
    stacks: ["Flutter", "Dart", "PHP", "MySQL", "Firebase", "Mapping"],
    image: expert,
    cardVisual: expertInternal3D,
    accent: "#38BDF8",
    androidLink: "https://play.google.com/store/apps/details?id=com.nulinz.expert",
    iosLink: "https://apps.apple.com/in/app/expert-corporate-solutions/id6737750418",
  },
  {
    id: "onstru-porter",
    name: "Onstru Porter",
    featured: true,
    category: "Logistics • Last-Mile",
    platform: "Android",
    shortDesc:
      "A delivery partner app for couriers to follow live routes and verify handovers with OTP codes.",
    coreSummary:
      "Onstru Porter helps delivery drivers pick up packages, follow live delivery routes, get new dispatch alerts right away, and confirm safe customer drop-offs using a one-time password (OTP).",
    techSummary:
      "Built with Flutter and REST APIs. Keeps background GPS location running smoothly during deliveries, updates live dispatch lists, and verifies deliveries with OTP codes.",
    metrics: ["Background GPS Engine", "Live Dispatch Routing", "OTP Handover Lock"],
    stacks: ["Flutter", "Location Services", "Product Tracking", "REST APIs"],
    image: onstruPorter,
    cardVisual: onstruPorter3D,
    accent: "#00F0FF",
    androidLink: "https://play.google.com/store/apps/details?id=com.onstru.porter",
  },
];

export const PROJECTS_ROW_2 = [
  {
    id: "onstru-social",
    name: "Onstru Social",
    featured: true,
    category: "Social • E-Commerce • Jobs",
    platform: "Android & iOS",
    shortDesc:
      "A construction super app combining social feeds, real-time chat, job listings, and e-commerce.",
    coreSummary:
      "Onstru Social brings construction professionals together in one app where users can share updates, chat in real time, search construction jobs, and buy or sell materials across 20+ modules — increasing user engagement by 40%.",
    techSummary:
      "Built for Android and iOS with Flutter, GetX, Laravel, AWS S3, Cashfree, and Firebase. Delivers 95% payment success, deep links for easy sharing, and 30% faster screen loading.",
    metrics: ["20+ Live Modules", "95% Tx Reliability", "30% Faster Rendering"],
    stacks: ["Flutter", "Dart", "GetX", "Cashfree", "AWS S3", "Laravel", "Deep Linking", "Firebase"],
    image: onstruSuper,
    cardVisual: onstruSocial3D,
    accent: "#FACC15",
    androidLink: "https://play.google.com/store/apps/details?id=com.onstru.superapp",
    iosLink: "https://apps.apple.com/us/app/onstru/id6748594477",
  },
  {
    id: "cogosmart",
    name: "CogoSmart",
    featured: true,
    category: "Agri-Commerce • Billing",
    platform: "Android",
    shortDesc:
      "A fast wholesale billing app built specifically for tender coconut traders and bulk orders.",
    coreSummary:
      "CogoSmart (Cogo Bazaar) helps tender coconut wholesalers calculate bulk order prices quickly, create customer bills and invoices in seconds, and track daily trading revenue easily.",
    techSummary:
      "Built with Flutter and Laravel. Features fast unit and pricing calculators, instant digital invoice generation, bulk order logs, and live sales analytics.",
    metrics: ["Instant Wholesale Billing", "Bulk Order Engine", "Live Trade Analytics"],
    stacks: ["Flutter", "Laravel", "Financial Analysis", "Trading Workflows"],
    image: cogosmart,
    cardVisual: cogosmart3D,
    accent: "#22C55E",
    androidLink: "https://play.google.com/store/apps/details?id=com.cogosmart.app",
  },
  {
    id: "merakaam",
    name: "MeraKaam",
    featured: true,
    category: "Construction • Job Portal",
    platform: "Android",
    shortDesc:
      "A 7-language construction job portal connecting workers, contractors, and principal contractors.",
    coreSummary:
      "MeraKaam is a construction job portal where construction labours, specialist contractors, and principal contractors find jobs and hire teams directly. Every user can browse opportunities and connect in the language they prefer.",
    techSummary:
      "Built with Flutter, Laravel, and GetX, localized into 7 Indian languages (Tamil, Hindi, Marathi, English, Oriya, Bhojpuri, and Bengali) via ARB files. Includes a Razorpay credit system and usage analytics.",
    metrics: ["7 Languages (ARB)", "3-Tier Hiring Portal", "Razorpay Credits"],
    stacks: [
      "Flutter",
      "Laravel",
      "GetX",
      "Multilingual (ARB)",
      "Job Portal",
      "Razorpay",
      "Credit System",
      "Usage Analytics",
    ],
    image: merakaam,
    cardVisual: merakaam3D,
    accent: "#F59E0B",
    androidLink: "https://play.google.com/store/apps/details?id=com.onstru.merapayment",
  },
  {
    id: "dlr",
    name: "DLR",
    featured: true,
    category: "AI Workforce • Construction",
    platform: "Android",
    shortDesc:
      "A construction attendance app that marks daily worker attendance automatically with AI face scans.",
    coreSummary:
      "DLR makes daily worker attendance on construction sites quick and accurate — supervisors scan a worker's face instead of taking paper roll calls, achieving 95% accuracy, cutting manual effort by 60%, and boosting site efficiency by 40%.",
    techSummary:
      "Built with Flutter, Python, PHP, MySQL, and Firebase. Runs AI face recognition using TensorFlow, OpenCV, and ML Kit and syncs site attendance records in real time.",
    metrics: ["95% Face AI Accuracy", "60% Less Manual Work", "40% Efficiency Gain"],
    stacks: ["Flutter", "TensorFlow", "OpenCV", "ML Kit", "Python", "PHP", "MySQL", "Firebase"],
    image: dlr,
    cardVisual: dlr3D,
    accent: "#38BDF8",
    androidLink: "https://play.google.com/store/apps/details?id=com.onstru.dlr",
  },
  {
    id: "hrms",
    name: "Nulinz HRMS",
    featured: true,
    category: "AI Workforce • Enterprise HR",
    platform: "Android & iOS",
    shortDesc:
      "A smart HR app with quick selfie face attendance, payroll calculation, leaves, and offline map tracking.",
    coreSummary:
      "Nulinz HRMS helps HR teams and business owners manage employee attendance, leave applications, expense claims, loans, and salaries in one app. Staff verify attendance with a live selfie or approved GPS location, even in low-network field areas.",
    techSummary:
      "Built for Android and iOS with Flutter and a fast on-device ONNX AI face recognition model. Calculates salaries automatically and tracks field routes using offline maps that sync once internet returns.",
    metrics: ["Edge ONNX Face AI", "Offline Map Track Sync", "Automated Payroll"],
    stacks: [
      "Flutter",
      "ONNX AI Model",
      "Face Recognition",
      "Salary Calculation",
      "Location Tracking",
      "Offline Maps",
      "Offline Track Sync",
    ],
    image: nulinzHrms,
    cardVisual: nulinzHrms3D,
    accent: "#0EA5E9",
    androidLink: "https://play.google.com/store/apps/details?id=com.nulinz.hrms",
    iosLink: "https://apps.apple.com/us/app/nulinz-hrms/id6798188053",
  },
  {
    id: "velan-calendar",
    name: "Velan Calendar",
    featured: true,
    category: "Utility • Offline Tamil App",
    platform: "Android & iOS",
    shortDesc:
      "A 100% offline Tamil calendar and daily panchangam app with easy Excel data export.",
    coreSummary:
      "Velan Calendar lets users look up Tamil dates, monthly panchangam details, festivals, and daily cultural guides anytime without mobile internet, plus export schedules directly to Excel spreadsheets.",
    techSummary:
      "Built for Android and iOS with Flutter using offline local storage. Converts Tamil and English dates directly on the phone and exports tables to Excel files.",
    metrics: ["Android + iOS Live", "100% Offline Engine", "One-Tap Excel Export"],
    stacks: ["Flutter", "Dart", "Offline Storage", "Excel Export", "Time Conversion"],
    image: velanCalendarLogo,
    cardVisual: velanCalendar3D,
    accent: "#F59E0B",
    androidLink: "https://play.google.com/store/apps/details?id=com.velan.calendar",
    iosLink: "https://apps.apple.com/us/app/velan-calendar/id6758392934",
  },
  {
    id: "ai-at-site",
    name: "AI@site",
    featured: true,
    category: "Generative AI • RAG Assistant",
    platform: "Android",
    shortDesc:
      "An AI construction site assistant that answers team questions from project files and documents.",
    coreSummary:
      "AI@site acts like a smart chat assistant for construction site teams — engineers ask simple questions about drawings, rules, or manuals and get quick answers right away, cutting document search time by 70%.",
    techSummary:
      "Built with Flutter connected to a Python and FastAPI backend using RAG (document search + AI) and Google Gemini models, helping teams work 45% more productively.",
    metrics: ["70% Faster Doc Search", "45% Field Productivity", "Gemini + FastAPI RAG"],
    stacks: ["Flutter", "Python", "FastAPI", "RAG", "Gemini AI", "Swagger"],
    image: aiAtSite,
    cardVisual: aiAtSite3D,
    accent: "#00F0FF",
    androidLink: "https://play.google.com/store/apps/details?id=com.aisite.app",
  },
  {
    id: "cnx-leads",
    name: "CNX - Leads",
    featured: true,
    category: "B2B Sales • Biometric CRM",
    platform: "Android",
    shortDesc:
      "A secure construction sales app to track client leads, protect data with fingerprint lock, and set reminders.",
    coreSummary:
      "CNX - Leads helps construction sales teams keep track of customer enquiries, follow deals through each stage, and get smart alarm reminders so no follow-up call is ever missed.",
    techSummary:
      "Built with Flutter. Locks sensitive sales records behind phone biometric security (fingerprint or face unlock) and triggers scheduled local follow-up alarms.",
    metrics: ["Biometric Vault Lock", "Smart Follow-Up Alarms", "B2B Lead Pipeline"],
    stacks: ["Flutter", "Biometric Security", "Lead Management", "Sales Automation"],
    image: infinityCNX,
    cardVisual: cnxLeads3D,
    accent: "#3B82F6",
    androidLink: "https://play.google.com/store/apps/details?id=com.infinity.cnx",
  },
];

export const OTHER_PROJECTS = [
  {
    id: "rootments",
    name: "Rootments",
    category: "Enterprise CRM • Logistics",
    platform: "Android & iOS",
    shortDesc:
      "A textile store operations app to manage employee tasks and stock movement across branches.",
    coreSummary:
      "Rootments helps textile retail teams assign daily staff tasks, manage store operations, and track stock movement cleanly between multiple retail locations.",
    techSummary:
      "Built for Android and iOS with Flutter, combining CRM task assignment workflows and multi-branch logistics syncing.",
    metrics: ["Android + iOS", "Textile CRM", "Logistics Sync"],
    stacks: ["Flutter", "Dart", "CRM", "Task Management", "Logistics"],
    image: rootmentsLogo,
    accent: "#38BDF8",
    androidLink: "https://play.google.com/store/apps/details?id=com.rootments.app",
    iosLink: "https://apps.apple.com/us/app/rootments/id6742770148",
  },
  {
    id: "onstru-mart",
    name: "Onstru Mart",
    category: "E-Commerce • Reseller",
    platform: "Android",
    shortDesc:
      "A reseller shopping app where partners place and track customer orders with zero inventory.",
    coreSummary:
      "Onstru Mart lets resellers browse wholesale products, take customer orders without stocking inventory themselves, calculate their profit margins, and follow every delivery step.",
    techSummary:
      "Built with Flutter, connecting product catalogs, online payment gateways, margin math, and live order status tracking.",
    metrics: ["Reseller Model", "Payment Gateway", "Order Tracking"],
    stacks: ["Flutter", "E-Commerce", "Payment Integration", "Order Management"],
    image: onstruMart,
    accent: "#F59E0B",
    androidLink: "https://play.google.com/store/apps/details?id=com.onstru.mart",
  },
  {
    id: "ayush-clinic",
    name: "Ayush Clinic",
    category: "Healthcare • Hospital ERP",
    platform: "Android",
    shortDesc:
      "A clinic management app covering patient appointments, history, prescriptions, and vendors.",
    coreSummary:
      "Ayush Clinic helps Siddha clinics manage patient bookings, save treatment history, issue digital prescriptions, and coordinate with medicine vendors from one simple dashboard.",
    techSummary:
      "Built with Flutter, PHP, MySQL, and Firebase for doctor scheduling, digital medical records, and instant alerts.",
    metrics: ["Patient Records", "Prescriptions", "Vendor ERP"],
    stacks: ["Flutter", "Dart", "PHP", "MySQL", "Firebase"],
    image: ayush,
    accent: "#10B981",
    androidLink: "https://play.google.com/store/apps/details?id=com.nulinz.ayushclinicapp",
  },
  {
    id: "lucky-matrimony",
    name: "LuckyMatrimony",
    category: "Social • Matchmaking",
    platform: "Android",
    shortDesc:
      "A safe matrimony app with partner matching filters, privacy controls, and in-app chat.",
    coreSummary:
      "LuckyMatrimony helps individuals and families discover compatible life partners using personal preference filters, private contact controls, and direct in-app messaging.",
    techSummary:
      "Built with Flutter, PHP, MySQL, and Firebase featuring real-time chat, privacy settings, and paid membership subscriptions.",
    metrics: ["Realtime Chat", "Privacy Controls", "Subscriptions"],
    stacks: ["Flutter", "Dart", "PHP", "MySQL", "Firebase"],
    image: lm,
    accent: "#EC4899",
    androidLink: "https://play.google.com/store/apps/details?id=com.luckymatrimony.app",
  },
  {
    id: "magarantham-mart",
    name: "Magarantham Mart",
    category: "Retail • Grocery Delivery",
    platform: "Android",
    shortDesc:
      "A daily grocery and household shopping app built for quick browsing and easy checkout.",
    coreSummary:
      "Magarantham Mart lets customers browse fresh groceries, snacks, and daily essentials effortlessly, add items to their cart, pay online, and track doorstep delivery.",
    techSummary:
      "Built with Flutter featuring smooth category browsing, cart calculations, online payments, and order tracking.",
    metrics: ["Consumer Retail", "Payment Flow", "Order Tracking"],
    stacks: ["Flutter", "E-Commerce", "Retail Management", "Payment Integration"],
    image: magaranthamMart,
    accent: "#22C55E",
    androidLink: "https://play.google.com/store/apps/details?id=com.magarantham.customer",
  },
  {
    id: "living-brains",
    name: "Living Brains",
    category: "B2B • Report Workflows",
    platform: "Android",
    shortDesc:
      "An enterprise report app where teams submit inspection reports for instant manager approval.",
    coreSummary:
      "Living Brains lets company teams create structured audit reports and get fast online verification and sign-offs from managers and enterprise clients.",
    techSummary:
      "Built with Flutter, integrating report document workflows, client review screens, and real-time approval updates.",
    metrics: ["Smart Reports", "Live Approvals", "Client Portal"],
    stacks: ["Flutter", "Workflow Management", "Client Portal", "Logistics"],
    image: livingBrains,
    accent: "#60A5FA",
    androidLink: "https://play.google.com/store/apps/details?id=com.lb.internal.app",
  },
  {
    id: "nulinz-community",
    name: "Nulinz Community",
    category: "Networking • Career Hub",
    platform: "Android",
    shortDesc:
      "A professional networking app for discovering jobs, global events, and peer groups.",
    coreSummary:
      "Nulinz Community helps students and professionals explore career openings, RSVP to global industry events, and connect with peers and mentors.",
    techSummary:
      "Built with Flutter, PHP, MySQL, and Firebase powering job boards, event bookings, and community notifications.",
    metrics: ["Job Discovery", "Global Events", "Networking"],
    stacks: ["Flutter", "Dart", "PHP", "MySQL", "Firebase"],
    image: community,
    accent: "#00F0FF",
    androidLink: "https://play.google.com/store/apps/details?id=com.nulinz.community",
  },
  {
    id: "catbuild",
    name: "Catbuild",
    category: "Construction • Project ERP",
    platform: "Android",
    shortDesc:
      "A construction project app for tracking site schedules, budgets, and team updates.",
    coreSummary:
      "Catbuild helps builders and site engineers keep projects on schedule, monitor construction spending, and communicate daily site updates clearly.",
    techSummary:
      "Built with Flutter, PHP, MySQL, and Firebase for live project budgets, scheduling timelines, and team syncing.",
    metrics: ["Budget Tracking", "Site Schedules", "Team Sync"],
    stacks: ["Flutter", "Dart", "PHP", "MySQL", "Firebase"],
    image: catbuild,
    accent: "#F97316",
    androidLink: "https://play.google.com/store/apps/details?id=com.nulinz.catbuild",
  },
  {
    id: "nutask",
    name: "Nutask",
    category: "Productivity • Team Ops",
    platform: "Android",
    shortDesc:
      "A team task workspace with urgent priority queues and real-time push alerts.",
    coreSummary:
      "Nutask helps workplace teams create daily tasks, set priority levels, update status boards, and stay notified when anything changes.",
    techSummary:
      "Built with Flutter, PHP, MySQL, and Firebase Cloud Messaging (FCM) for live push notifications and status updates.",
    metrics: ["Realtime Push", "Priority Queues", "Team Sync"],
    stacks: ["Flutter", "Dart", "PHP", "MySQL", "Firebase"],
    image: nutask,
    accent: "#8B5CF6",
    androidLink: "https://play.google.com/store/apps/details?id=com.nulinz.nutask",
  },
  {
    id: "siddha-360",
    name: "Siddha 360",
    category: "EdTech • Medical Learning",
    platform: "Android",
    shortDesc:
      "An animated medical learning app with structured Siddha courses for students.",
    coreSummary:
      "Siddha 360 helps Siddha medicine students study structured lessons and practical medical topics through easy-to-follow visual animations.",
    techSummary:
      "Built with Flutter, PHP, MySQL, and Firebase using smooth custom Flutter animations for interactive course modules.",
    metrics: ["Custom Motion", "Course Modules", "EdTech"],
    stacks: ["Flutter", "Dart", "Animations", "PHP", "MySQL", "Firebase"],
    image: siddha360,
    accent: "#34D399",
    androidLink: "https://play.google.com/store/apps/details?id=com.nulinz.siddhaedu",
  },
  {
    id: "space-explorer",
    name: "Space Explorer",
    category: "EdTech • 3D Simulations",
    platform: "Android",
    shortDesc:
      "An interactive astronomy app teaching students about planets and solar system orbits.",
    coreSummary:
      "Space Explorer makes learning about planets and the solar system fun with interactive orbit visuals and bite-sized astronomy facts.",
    techSummary:
      "Built with Flutter and Firebase combining custom Flutter orbit animations with curated educational content.",
    metrics: ["Planetary Sim", "Interactive UI", "STEM Learning"],
    stacks: ["Flutter", "Dart", "Custom Animations", "Firebase"],
    image: spaceexplorer,
    accent: "#38BDF8",
    androidLink: "https://play.google.com/store/apps/details?id=com.nulinz.spaceexplorer",
  },
  {
    id: "c-tech",
    name: "C-Tech",
    category: "Enterprise • Verification",
    platform: "iOS",
    shortDesc:
      "An iOS business app for viewing verified company profiles and documents via secure links.",
    coreSummary:
      "C-Tech lets clients and partners open verified company profiles and official corporate documents directly through private secure links on iPhone.",
    techSummary:
      "Built with Flutter for iOS, using deep linking and an in-app document viewer for verified corporate access.",
    metrics: ["App Store Live", "Secure Links", "Doc Viewer"],
    stacks: ["Flutter", "iOS", "Deep Linking", "Document Viewer"],
    image: cTechLogo,
    accent: "#00F0FF",
    iosLink: "https://apps.apple.com/us/app/c-tech/id6753121830",
  },
];

export const EXPERIENCE_TIMELINE = [
  {
    id: "nulinz-senior",
    period: "Aug 2023 – Present",
    role: "Senior Flutter Developer",
    organization: "Nulinz Technology • Salem, India",
    badge: "Current Role",
    summary:
      "Engineered and deployed 25+ production Flutter applications for Android & iOS across healthcare, construction, logistics, CRM, AI automation, and e-commerce.",
    highlights: [
      "Engineered & shipped 25+ Android & iOS apps across FinTech, Healthcare, CRM & E-Commerce.",
    ],
  },
  {
    id: "team-leadership",
    period: "Team Leadership",
    role: "Led 5 Flutter Developers",
    organization: "Sprint Planning & Code Reviews",
    badge: "Tech Coordination",
    summary:
      "Led sprint planning, code reviews, technical mentoring, and end-to-end Google Play Store & Apple App Store release management.",
    highlights: [
      "Managed sprint planning, code reviews, technical mentoring & Play Store / App Store releases.",
    ],
  },
  {
    id: "architecture-perf",
    period: "Architecture & Scale",
    role: "30% Performance Gain",
    organization: "GetX • Provider • Clean Architecture",
    badge: "Production Impact",
    summary:
      "Improved app load times by 30% via state optimization, lazy loading, secure REST APIs, FCM, live GPS, and payment gateways.",
    highlights: [
      "Cut screen load time by 30% using state optimization, lazy loading, REST APIs & Razorpay/Cashfree.",
    ],
  },
];

export const ACHIEVEMENTS = [
  {
    id: "exp",
    value: 3,
    suffix: "+",
    label: "Years Experience",
    detail: "Cross-platform Android & iOS engineering",
  },
  {
    id: "apps",
    value: 25,
    suffix: "+",
    label: "Apps Delivered",
    detail: "Published on Play Store & App Store",
  },
  {
    id: "perf",
    value: 30,
    suffix: "%",
    label: "Performance Gain",
    detail: "Faster load & memory optimization",
  },
  {
    id: "team",
    value: 5,
    suffix: "+",
    label: "Developers Led",
    detail: "Sprint planning, reviews & mentoring",
  },
  {
    id: "domains",
    value: 7,
    suffix: "+",
    label: "Industry Domains",
    detail: "AI, Healthcare, Construction, CRM, FinTech",
  },
  {
    id: "accuracy",
    value: 95,
    suffix: "%",
    label: "AI & Tx Reliability",
    detail: "Facial attendance & Cashfree checkout",
  },
];

export const SERVICES = [
  {
    id: "mobile-dev",
    title: "Mobile Application Development",
    description:
      "End-to-end Flutter engineering for Android & iOS — from clean architecture and custom animations to Play Store & App Store release management.",
    icon: "smartphone",
    tag: "Android & iOS",
    highlights: ["Flutter & Dart", "Custom Animations", "Play & App Store"],
  },
  {
    id: "arch-perf",
    title: "Application Architecture & Performance",
    description:
      "Scalable feature-modularized codebases with GetX, BLoC, Provider, Clean Architecture & MVVM — proven 30% load time reduction.",
    icon: "cpu",
    tag: "Clean Architecture",
    highlights: ["GetX • BLoC • Provider", "Clean MVVM", "30% Faster Load"],
  },
  {
    id: "api-backend",
    title: "API Integration & Backend Communication",
    description:
      "Secure REST APIs, Firebase Auth & FCM, Supabase, payment gateways (Razorpay, Cashfree, PhonePe), live GPS tracking, and AI/RAG endpoints.",
    icon: "network",
    tag: "Realtime & Cloud",
    highlights: ["REST • Firebase • Supabase", "Razorpay • Cashfree • PhonePe", "Live GPS & RAG AI"],
  },
  {
    id: "team-lead",
    title: "Team Leadership & Mentoring",
    description:
      "Leading Agile sprints for a 5-developer Flutter team, driving code quality through structured PR reviews, release checklists, and mentorship.",
    icon: "users",
    tag: "Agile Execution",
    highlights: ["5-Dev Flutter Squad", "Sprint Planning", "PR Reviews & Checklists"],
  },
  {
    id: "ui-ux",
    title: "UI/UX Implementation",
    description:
      "Translating complex multi-role product designs into fluid 60fps responsive mobile interfaces, custom widgets, and intuitive user flows.",
    icon: "sparkles",
    tag: "Pixel-Crafted UI",
    highlights: ["Fluid 60fps UI", "Multi-Role Flows", "Custom Widgets"],
  },
];

export const CERTIFICATIONS_AND_HIGHLIGHTS = [
  {
    id: "google-play",
    badge: "Certification • 2025",
    title: "Google Play Academy — Store Listing Certificate",
    issuer: "Google Play Academy",
    description:
      "Mastered App Store Optimization (ASO), Play Store listing strategy, keyword optimization, user acquisition funnels, and store compliance.",
  },
  {
    id: "jpmorgan",
    badge: "Virtual Internship • Oct 2023",
    title: "Software Engineering & Agile Job Simulation",
    issuer: "JPMorgan Chase & Co. via Forage",
    description:
      "Applied Agile engineering workflows, backlog prioritization, interface integration, and production-grade software development practices.",
  },
  {
    id: "ibm-ai",
    badge: "Certification • Feb – Apr 2023",
    title: "AI Chatbot Development for Banking Industry",
    issuer: "IBM",
    description:
      "Designed and implemented an AI-powered conversational banking assistant applying NLP intents, dialog orchestration, and workflow automation.",
  },
  {
    id: "promotion-highlight",
    badge: "Career Milestone • Nulinz Technology",
    title: "Promoted to Senior Flutter Developer",
    issuer: "Production Engineering Excellence",
    description:
      "Recognized for shipping 25+ high-performance mobile applications, mentoring a 5-member Flutter squad, and pioneering AI facial attendance & RAG workflows.",
  },
];
