export interface CaseStudy {
  slug: string;
  idCode: string;
  title: string;
  role: string;
  year: string;
  accent: "lime" | "vibrant" | "deep";
  status: string;
  tagline: string;
  screenshots?: string[];
  framedScreenshots?: string[];
  storeLinks?: { label: string; url: string }[];
  metrics: { label: string; value: string }[];
  overview: string;
  challenge: string;
  solution: string[];
  stack: string[];
  liveUrl?: string;
  repoUrl?: string;
}

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  period: string;
  location: string;
  summary: string;
  highlights: string[];
}

export const profile = {
  name: "Solomon George",
  role: "Mobile Engineer",
  location: "Open to thoughtful projects",
  headline: "I make apps feel as good as they work.",
  bio: "Mobile software developer helping founders and teams ship production-ready cross-platform applications with React Native, Expo, and TypeScript. I currently lead mobile app development at Setorial, managing bug fixes, new feature integration, and deployment.",
  email: "otuturusolomom@gmail.com",
  bookingUrl: "https://cal.com/solomon-george-fymp5r",
  resumeUrl: "/about#experience",
  githubUrl: "https://github.com/wygeorgealt",
  instagramUrl: "https://www.instagram.com/george_all.day/",
  xUrl: "https://x.com/georgensync",
  stats: [
    { label: "Current lane", value: "Mobile + Web" },
    { label: "Favorite detail", value: "Motion" },
    { label: "Status", value: "Building" },
  ],
};

export const caseStudies: CaseStudy[] = [
  {
    slug: "setorial",
    idCode: "CASE_STUDY // 01",
    title: "Setorial",
    role: "Product and mobile development",
    year: "2026",
    accent: "lime",
    status: "Live on iOS and Android",
    tagline:
      "A more engaging way to prepare for JAMB, WAEC, and NECO—with guided lessons, practice questions, and progress that makes the next step feel clear.",
    framedScreenshots: [
      "/projects/setorial/framed-2.png",
      "/projects/setorial/framed-1.png",
      "/projects/setorial/framed-3.png",
    ],
    screenshots: [
      "/projects/setorial/learning-path.png",
      "/projects/setorial/splash.png",
      "/projects/setorial/quiz.png",
      "/projects/setorial/home.png",
      "/projects/setorial/discover.png",
      "/projects/setorial/profile.png",
      "/projects/setorial/store.png",
      "/projects/setorial/leaderboard.png",
      "/projects/setorial/history.png",
    ],
    storeLinks: [
      { label: "App Store", url: "https://apps.apple.com/us/app/setorial/id6826394007" },
      { label: "Google Play", url: "https://play.google.com/store/apps/details?id=com.scholarsedge.setorial" },
    ],
    metrics: [
      { label: "Platforms", value: "iOS + Android" },
      { label: "Focus", value: "Exam prep" },
      { label: "Status", value: "Live" },
    ],
    overview:
      "Setorial is a mobile learning app built around the way Nigerian students prepare for JAMB, WAEC, and NECO. Learners can find a subject, follow a lesson path, practise with questions, and track their consistency from one home base.",
    challenge:
      "Exam preparation can feel like a long list of topics with no obvious place to begin. The product needed to make discovery, study, and practice feel connected, while giving students useful signs of progress along the way.",
    solution: [
      "Made the path from browsing subjects to opening a lesson and answering practice questions easy to understand.",
      "Brought streaks, points, badges, and a leaderboard into the experience to make steady practice visible and rewarding.",
      "Used a friendly lion mascot and clear answer feedback to give the study flow more personality and encouragement.",
    ],
    stack: [
      "Expo",
      "React Native",
      "TypeScript",
      "Reanimated",
      "NativeWind",
      "Superwall",
    ],
  },
  {
    slug: "skeeme",
    idCode: "CASE_STUDY // 02",
    title: "Skeeme",
    role: "Product and app development",
    year: "2025",
    accent: "vibrant",
    status: "In progress",
    tagline:
      "Turn class notes into a study session. Skeeme brings summaries, quizzes, and flashcards together so it’s easier to move from reading to remembering.",
    screenshots: [
      "/projects/skeeme/daily-glow.png",
      "/projects/skeeme/bright-ideas.jpg",
      "/projects/skeeme/daily-glow-blue.jpg",
      "/projects/skeeme/full-glow-night.jpg",
      "/projects/skeeme/splash.png",
      "/projects/skeeme/notes.png",
      "/projects/skeeme/note-detail.png",
      "/projects/skeeme/daily-glow-blue-alt.jpg",
      "/projects/skeeme/study-history.png",
      "/projects/skeeme/profile.png",
      "/projects/skeeme/daily-glow-menu.jpg",
      "/projects/skeeme/reminders.png",
    ],
    metrics: [
      { label: "Starting point", value: "Notes + PDFs" },
      { label: "Study tools", value: "Quiz + cards" },
      { label: "Status", value: "In progress" },
    ],
    overview:
      "Skeeme is a study companion currently in progress. It starts with material a student already has, then helps shape it into a more active session with summaries, quizzes, flashcards, and a record of recent study.",
    challenge:
      "Notes are useful, but rereading them does not always show what has actually stuck. Skeeme is being built to shorten the gap between collecting study material and using it to practise recall.",
    solution: [
      "Designed a home screen that turns a small daily goal into a clear invitation to study.",
      "Connected notes with summaries and study tools, keeping the source material close to the practice it can generate.",
      "Added study history and settings so learners can return to recent work and shape reminders around their routine.",
    ],
    stack: [
      "Expo",
      "React Native",
      "Go",
      "PostgreSQL",
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "Superwall",
      "Zustand",
    ],
  },
  {
    slug: "makar",
    idCode: "CASE_STUDY // 03",
    title: "Makar",
    role: "Product design, UI systems, frontend & backend integration consultation",
    year: "2026",
    accent: "deep",
    status: "Campus PWA",
    tagline:
      "A university campus platform bringing student activities, communities, events, and campus updates into one connected mobile-first PWA.",
    screenshots: [
      "/projects/makar/screen-4.png",
      "/projects/makar/screen-1.png",
      "/projects/makar/screen-7.png",
      "/projects/makar/screen-5.png",
      "/projects/makar/screen-9.png",
      "/projects/makar/screen-2.png",
      "/projects/makar/screen-8.png",
      "/projects/makar/screen-3.png",
      "/projects/makar/screen-6.png",
    ],
    metrics: [
      { label: "Platform", value: "Mobile PWA" },
      { label: "Key flow", value: "Events + QR" },
      { label: "Stage", value: "In progress" },
    ],
    overview:
      "Makar is a university campus platform designed to bring student activities, communities, events, and campus updates into one connected experience.",
    challenge:
      "Announcements live in group chats, societies manage their own communities, event registrations happen elsewhere, and important updates can easily get buried.",
    solution: [
      "Campus Feed: A central stream for campus announcements, updates, and event posts with scannable venues, dates, and available seats.",
      "Events & QR Ticketing: Dedicated event discovery and registration with accessible QR entry passes and ticket codes.",
      "Communities, Messages & Notifications: Spaces for societies, guilds, and departments paired with real-time updates.",
    ],
    stack: ["Next.js", "TypeScript", "Tailwind CSS"],
  },
];
export const experiences: ExperienceItem[] = [
  {
    id: "exp-1",
    role: "Personal and product builds",
    company: "Selected practice",
    period: "Ongoing",
    location: "Remote",
    summary:
      "A growing collection of app and web experiments focused on product thinking, interface craft, and learning by building.",
    highlights: [
      "Practicing React Native interface patterns, motion, and touch interactions.",
      "Exploring how design systems can keep related product surfaces coherent.",
      "Sharing selected progress, decisions, and lessons from the build process.",
    ],
  },
  {
    id: "exp-2",
    role: "Frontend exploration",
    company: "Ongoing learning",
    period: "In progress",
    location: "Remote",
    summary:
      "Building web interfaces to get sharper at layout, accessibility, and the small details that make products feel considered.",
    highlights: [
      "Turning ideas and references into responsive React and Next.js screens.",
      "Learning to keep interfaces accessible, quick, and comfortable to use.",
      "Documenting the decisions and iterations behind each build.",
    ],
  },
];

export const capabilities = [
  {
    title: "Mobile Engineering",
    items: ["Expo & React Native", "Reanimated & Gestures", "Liquid Glass & Native UI", "Superwall Paywalls"],
  },
  {
    title: "Backend & APIs",
    items: ["Go", "REST APIs", "PostgreSQL", "Authentication & integrations"],
  },
  {
    title: "Web & Frontend",
    items: ["Next.js & TypeScript", "Tailwind CSS", "Framer Motion", "Accessible Design Systems"],
  },
  {
    title: "Product Craft",
    items: ["Onboarding Funnels", "Case Study Architecture", "Micro-interactions", "Performance Audits"],
  },
];

export interface ServiceItem {
  id: string;
  code: string;
  title: string;
  description: string;
  deliverables: string[];
  pricing: string;
  accent: "lime" | "vibrant" | "deep";
}

export const serviceRates = [
  {
    id: "01 — PROJECT DELIVERY",
    term: "3–6 months",
    headerBg: "lime",
    title: "Focused Build",
    description:
      "I take your idea from concept to production, building the application, backend and integrations needed to bring it to life.",
    features: [
      "MVPs, major features or rebuilds",
      "iOS and Android applications",
      "Figma-to-code implementation",
      "API integrations, authentication and payments",
      "App Store and Play Store launch",
      "30 days of post-launch bug-fix support",
    ],
    priceLabel: "From",
    price: "$2,000",
  },
  {
    id: "02 — ONGOING COLLABORATION",
    term: "Contract based",
    headerBg: "vibrant",
    title: "Embedded Product Engineer",
    description:
      "An extra pair of engineering hands, integrated into your team to help turn ideas, requirements and roadmaps into shipped software.",
    features: [
      "New feature development",
      "API integrations",
      "Bug fixes and maintenance",
      "Code reviews and technical improvements",
      "Product and engineering collaboration",
      "AI integrations and intelligent workflows",
    ],
    priceLabel: "Starting at",
    price: "$500/mo",
  },
] as const;

export const services: ServiceItem[] = [
  {
    id: "srv-mobile",
    code: "SERVICE // 01",
    title: "Mobile App Engineering",
    description:
      "Mobile product work from interface to implementation, with thoughtful motion and the details needed to feel at home on a phone.",
    deliverables: ["Expo & React Native", "iOS and Android", "Onboarding and paywalls"],
    pricing: "Project quote after a quick scope chat",
    accent: "lime",
  },
  {
    id: "srv-paywall",
    code: "SERVICE // 02",
    title: "Go Backend & APIs",
    description:
      "Backend services and API integrations designed to give your app a dependable foundation and a clear path to grow.",
    deliverables: ["Go services and REST APIs", "Database design", "Auth and integrations"],
    pricing: "Project quote after a quick scope chat",
    accent: "vibrant",
  },
  {
    id: "srv-web",
    code: "SERVICE // 03",
    title: "Web Products & UI Systems",
    description:
      "Responsive web experiences with a clear visual system, careful interaction details, and maintainable foundations.",
    deliverables: ["Next.js + TypeScript", "Responsive UI", "Design systems"],
    pricing: "Project quote after a quick scope chat",
    accent: "deep",
  },
];
