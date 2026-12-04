import profileHero from "../assets/profile1.webp";
import profileWorkspace from "../assets/profile.webp";
import resumePdf from "../assets/Sabarinathan_R Resume.pdf";

import heroCenterpiece3D from "../assets/generated/hero-centerpiece-3d.png";
import aboutPortraitFrame3D from "../assets/generated/about-portrait-frame-3d.png";
import aboutLaptop3D from "../assets/generated/about-laptop-3d.png";
import experienceBriefcase3D from "../assets/generated/experience-briefcase-3d.png";
import achievementsTrophy3D from "../assets/generated/achievements-trophy-3d.png";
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
];

export const PROJECTS_ROW_1 = [
  {
    id: "calgen",
    name: "Calgen",
    featured: true,
    category: "Voice • Social & Gaming",
    platform: "Android & iOS",
    shortDesc:
      "Real-time voice marketplace & high-FPS social gaming hub built on Agora Voice, WebSockets, coin wallets, and KYC payouts.",
    description:
      "Engineered across Android and iOS with Flutter, Next.js, AWS, Agora Voice SDK, and persistent WebSocket signaling. Powers real-time 1-on-1 voice conversations, interactive virtual gifting, live chat, and smooth high-FPS casual games (Carrom, Chess, Ludo, Truth or Dare), backed by time-sliced leaderboards, coin In-App Purchases, identity KYC verification, and automated host payout workflows.",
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
      "All-in-one career launchpad uniting real-time job discovery, ATS PDF resumes, Career Wallet credentials, and Razorpay + Apple IAP AutoPay.",
    description:
      "Delivered across Android and iOS on Flutter, Node.js, Firebase, and WebSockets to connect students, fresh graduates, and freelancers with verified internships, gigs, and hiring pipelines. Combines instant ATS-ready PDF resume generation, curated AI productivity tools, QR-code event check-in passes, XP Career Map gamification, verifiable Career Wallet certificates, and resilient Razorpay + Apple In-App Purchase AutoPay subscriptions.",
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
      "Responsive phone & tablet NEET prep suite featuring Agora live classrooms, interactive whiteboards, timed mock exams, and Cashfree billing.",
    description:
      "Architected with Flutter, Laravel, AWS, Riverpod, and GetX across responsive mobile and tablet viewports for NEET aspirants, faculty, and administrators. Integrates multi-role access control (Teacher, Student, Admin), Agora live classrooms with collaborative interactive whiteboards, HD recorded lecture streaming, timed online NEET mock tests with instant scoring, PDF study banks, and Cashfree checkout.",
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
      "End-to-end corporate gifting ERP streamlining client enquiries, instant catalogue PDFs, branding production, live GPS logistics, and billing.",
    description:
      "Built for Android and iOS using Flutter, Python, and Django to digitize the entire B2B corporate gifting lifecycle. Automates customer enquiry pipelines, instant branded PDF catalogue and quotation generation, sales-to-purchase order tracking, customization oversight, automated email dispatch, staff attendance, live field location tracking, and downloadable PDF logistics reports.",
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
      "On-demand chauffeur & fleet telemetry platform cutting driver dispatch time by 45% with live Google Maps tracking and Razorpay billing.",
    description:
      "Architected a multilingual driver-hiring and real-time fleet tracking ecosystem uniting car owners with verified acting and permanent drivers. Combines low-latency Google Maps GPS telemetry, instant booking state orchestration, and secure Razorpay payment flows — accelerating driver allocation efficiency by 45%.",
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
      "Encrypted telemedicine & diagnostics suite boosting patient consultation reach by 50% with HD Agora video calls and digital lab reports.",
    description:
      "Engineered a clinical patient-doctor telemedicine application powering seamless appointment scheduling, encrypted HD Agora video consultations, push follow-up reminders, and instant digital medical report delivery — expanding consultation accessibility by 50% while cutting manual administrative overhead by 40%.",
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
      "Cross-platform enterprise command center uniting live field geo-mapping, task orchestration, and instant Firebase operational alerts.",
    description:
      "Shipped across Google Play and the Apple App Store with Flutter, PHP, MySQL, and Firebase to empower distributed corporate field teams. Synchronizes task assignments in real time with GPS geo-mapped check-ins, field verification trails, and centralized executive operational dashboards.",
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
      "Resilient last-mile courier & logistics app engineered with continuous background GPS telemetry, live dispatch routing, and OTP security.",
    description:
      "Built a high-reliability last-mile delivery partner platform supporting persistent background geolocation streaming under varying network conditions, turn-by-turn dispatch queue updates, and OTP-verified recipient handover workflows.",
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
      "Flagship 20+ module construction super app achieving 95% checkout reliability, 40% higher engagement, and 30% faster screen loads.",
    description:
      "Architected a flagship cross-platform construction ecosystem on Flutter, GetX, Laravel, AWS S3, Cashfree, and Firebase uniting 20+ production modules — social feeds, real-time messaging, hiring boards, ad campaigns, and integrated e-commerce. Lifted payment success rate to 95%, grew user engagement by 40%, and shaved 30% off screen load times.",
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
      "High-speed agri-commerce billing & bulk trade engine purpose-built for wholesale tender coconut invoicing and margin tracking.",
    description:
      "Engineered a high-throughput wholesale billing and accounting mobile system tailored to bulk tender coconut distribution hubs — automating unit/weight calculations, instant invoice generation, and real-time trade analytics.",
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
      "7-language construction job portal uniting construction labours, specialist contractors, and principal contractors with Razorpay hiring credits.",
    description:
      "Built on Flutter, Laravel, and GetX as a dedicated construction job and recruitment portal connecting construction labours, specialist contractors, and principal contractors across 7 localized Indian languages via Flutter ARB files (Tamil, Hindi, Marathi, English, Oriya, Bhojpuri, Bengali) — complete with Razorpay-powered hiring credits, role-based discovery, and usage analytics.",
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
      "Computer-vision labour attendance platform delivering 95% facial verification accuracy while cutting manual site monitoring by 60%.",
    description:
      "Engineered an on-site AI workforce verification platform powered by TensorFlow, OpenCV, and ML Kit facial recognition alongside PHP, MySQL, and Firebase sync. Achieved 95% automated attendance accuracy, reduced manual monitoring effort by 60%, and lifted site operational efficiency by 40%.",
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
      "Enterprise HR & field-tracking suite running an on-device ONNX face model for instant anti-proxy check-ins, payroll math, and offline map sync.",
    description:
      "Shipped across Android and iOS using Flutter and an edge ONNX AI facial-recognition runtime for sub-second anti-proxy selfie attendance. Unifies leave, expense, and loan approval workflows, automated payroll calculation, geofenced field check-ins, work-progress analytics, offline route maps, and resilient offline-to-cloud track synchronization.",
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
      "Zero-network Tamil Panchangam & cultural utility across Android & iOS with instant calendar engines and one-tap Excel export.",
    description:
      "Developed and published across Google Play and the Apple App Store with an offline-first local storage engine delivering instant Tamil-Gregorian date conversions, daily panchangam and cultural guides, and structured Excel spreadsheet export without requiring connectivity.",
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
      "Generative AI construction co-pilot powered by Gemini & FastAPI RAG pipelines — cutting blueprint & document lookup time by 70%.",
    description:
      "Built a production generative-AI site assistant uniting Flutter with Python, FastAPI, vector RAG retrieval pipelines, and Gemini AI models. Enables field engineers to query technical site manuals and documentation conversationally — slashing document search time by 70% and boosting productivity by 45%.",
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
      "High-security B2B construction sales CRM safeguarded by hardware biometric authentication and smart alarm follow-up automation.",
    description:
      "Engineered a contractor lead acquisition and conversion pipeline CRM fortified with device biometric lock security, scheduled smart-alarm follow-up reminders, stage tracking, and automated sales workflow progression.",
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
      "Task management and textile operations CRM built to streamline employee workflows and store logistics.",
    description:
      "Delivered cross-platform Android and iOS CRM tooling for textile retail operations, task delegation, and inter-store logistics tracking.",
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
      "Zero-inventory reseller e-commerce app enabling partners to place and track customer orders effortlessly.",
    description:
      "Engineered a reseller commerce platform featuring catalog browsing, integrated digital payments, margin calculation, and full order lifecycle management.",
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
      "Complete hospital management app handling appointments, patient histories, prescriptions, treatments, and vendors.",
    description:
      "Engineered an end-to-end Siddha and clinical management application uniting doctor scheduling, digital prescriptions, treatment logs, and pharmacy/vendor operations.",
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
      "Modern matrimony platform with personalized matchmaking, real-time chat, privacy controls, and subscriptions.",
    description:
      "Built a full-featured matrimonial application supporting preference-driven discovery, real-time messaging, granular profile privacy, and subscription payment flows.",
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
      "Daily essentials and grocery e-commerce platform designed for effortless browsing and fast checkout.",
    description:
      "Delivered a consumer retail app covering groceries, household supplies, and personal care with smooth cart management and integrated payments.",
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
      "Secure report generation and client verification platform with real-time admin approval workflows.",
    description:
      "Created a transparent document and audit approval app linking administrators and enterprise clients with instant verification sign-offs.",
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
      "Professional networking app connecting talent with career opportunities, global events, and peer groups.",
    description:
      "Built a community platform enabling professionals to discover job openings, RSVP for global events, and expand industry networks.",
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
      "Construction management app tracking site progress, budgets, schedules, and team communications.",
    description:
      "Engineered a site management application streamlining project scheduling, cost tracking, and contractor communication.",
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
      "Collaborative task workspace featuring real-time FCM notifications, priorities, and status pipelines.",
    description:
      "Developed a responsive team productivity app with live status updates, priority queues, and push notifications.",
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
      "Interactive e-learning app with immersive animations and structured courses for Siddha medicine students.",
    description:
      "Created an animated educational application delivering structured Siddha medicine modules and interactive practical references.",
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
      "Interactive educational astronomy app featuring animated planetary orbits and solar system explorations.",
    description:
      "Built an interactive science app combining rich custom animations with curated planetary data for engaging solar system discovery.",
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
      "Streamlined iOS application for viewing verified company profiles and official documents via secure deep links.",
    description:
      "Published on Apple App Store for verified business document inspection and secure link-based corporate profile access.",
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
    period: "Feb 2024 – Present",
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
  },
  {
    id: "arch-perf",
    title: "Application Architecture & Performance",
    description:
      "Scalable feature-modularized codebases with GetX, BLoC, Provider, Clean Architecture & MVVM — proven 30% load time reduction.",
    icon: "cpu",
    tag: "Clean Architecture",
  },
  {
    id: "api-backend",
    title: "API Integration & Backend Communication",
    description:
      "Secure REST APIs, Firebase Auth & FCM, Supabase, payment gateways (Razorpay, Cashfree, PhonePe), live GPS tracking, and AI/RAG endpoints.",
    icon: "network",
    tag: "Realtime & Cloud",
  },
  {
    id: "team-lead",
    title: "Team Leadership & Mentoring",
    description:
      "Leading Agile sprints for a 5-developer Flutter team, driving code quality through structured PR reviews, release checklists, and mentorship.",
    icon: "users",
    tag: "Agile Execution",
  },
  {
    id: "ui-ux",
    title: "UI/UX Implementation",
    description:
      "Translating complex multi-role product designs into fluid 60fps responsive mobile interfaces, custom widgets, and intuitive user flows.",
    icon: "sparkles",
    tag: "Pixel-Crafted UI",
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
