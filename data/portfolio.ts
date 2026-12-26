export type OwnershipMode = "solo" | "team";

export interface ProjectItem {
  slug: string;
  index: string;
  branchTag: string;
  title: string;
  subtitle: string;
  category: string;
  year: string;
  ownershipMode: OwnershipMode;
  teamLabel: string;
  role: string;
  roleNeedsConfirmation: boolean;
  status: string;
  summary: string;
  stack: string[];
  previewLabel: string;
  previewHighlights: string[];
  githubUrl: string | null;
  liveUrl: string | null;
  overviewPoints: {
    text: string;
    needsConfirmation: boolean;
  }[];
  screenshotSlots: {
    label: string;
    caption: string;
  }[];
}

export interface ExperienceItem {
  company: string;
  role: string;
  period: string;
  meta: string;
  highlights: string[];
}

export interface EducationItem {
  institution: string;
  degree: string;
  period: string;
  detail: string;
}

export interface SkillGroup {
  index: string;
  title: string;
  description: string;
  items: string[];
}

export interface CertificationItem {
  title: string;
  issuer: string;
  platform: string;
  date: string;
}

export const PROFILE = {
  name: "Aditya Jadhav",
  wordmark: "aditya.jadhav",
  title: "Software Engineer | Full-Stack & AI/ML Developer",
  location: "Mumbai, Maharashtra",
  degreeLine: "Final-year B.E. IT · Mumbai University",
  statusPill: "Open to SWE & AI/ML Roles · 2027",
  email: "a.jadhav.work@gmail.com",
  githubUrl: "https://github.com/ajadhavwork-ops",
  githubLabel: "github.com/ajadhavwork-ops",
  linkedinUrl: "https://linkedin.com/in/aditya-jadhav29",
  linkedinLabel: "linkedin.com/in/aditya-jadhav29",
  instagramUrl: "https://www.instagram.com/heyy.adityaaa.a",
  instagramLabel: "Instagram profile",
  resumeUrl: "/AdityaJadhavResume.pdf",
  heroEyebrow: "Aditya Jadhav — B.E. IT, Mumbai University",
  heroHeadlineTop: "Full-stack code.",
  heroHeadlineBottom: "Applied AI systems.",
  heroBio:
    "Final-year IT student building web applications, REST APIs, and applied ML projects with Python, TypeScript, Java, and PostgreSQL.",
} as const;

export const NAV_LINKS = [
  { label: "About", href: "/#about" },
  { label: "Projects", href: "/#projects" },
  { label: "Skills", href: "/#skills" },
  { label: "Experience", href: "/#experience" },
  { label: "Education", href: "/#education" },
  { label: "Certifications", href: "/#certifications" },
  { label: "Contact", href: "/#contact" },
] as const;

export const PROJECTS: ProjectItem[] = [
  {
    slug: "cloudcost-ai",
    index: "01",
    branchTag: "team · ongoing",
    title: "CloudCost AI",
    subtitle: "FinOps & Cloud Cost Optimization Platform",
    category: "Full-Stack · Cloud FinOps",
    year: "Ongoing",
    ownershipMode: "team",
    teamLabel: "Team Project (3 Members)",
    role: "Contributions: needs confirmation",
    roleNeedsConfirmation: true,
    status: "Ongoing",
    summary:
      "Full-stack AWS cost-analysis platform retrieving billing data through Cost Explorer and CUR 2.0 (Amazon S3), storing historical cost records in PostgreSQL, and surfacing cost visualizations, anomaly detection, budget alerts, and optimization recommendations.",
    stack: [
      "Java 25",
      "Spring Boot 4.1",
      "Next.js",
      "React",
      "TypeScript",
      "PostgreSQL",
      "AWS SDK",
    ],
    previewLabel: "CloudCost AI — Dashboard & FinOps Overview",
    previewHighlights: [
      "AWS Cost Explorer & CUR 2.0 ingestion",
      "EC2, S3, RDS, Lambda resource discovery",
      "Statistical anomaly detection & PDF reports",
    ],
    githubUrl: "https://github.com/ajadhavwork-ops/eduai-student-performance",
    liveUrl: null,
    overviewPoints: [
      {
        text: "Retrieves AWS billing data through Cost Explorer and CUR 2.0 (Amazon S3) and stores historical cost records in PostgreSQL.",
        needsConfirmation: true,
      },
      {
        text: "Spring Boot REST APIs and Next.js/React dashboard components for cost visualization, budget monitoring, and AWS resource discovery (EC2, S3, RDS, Lambda).",
        needsConfirmation: true,
      },
      {
        text: "Statistical cost-anomaly detection, rule-based optimization recommendations, budget alerts, and PDF financial reports.",
        needsConfirmation: true,
      },
      {
        text: "Resume notes evaluation on a live AWS billing dataset flagging 4 cost anomalies and generating 5 optimization recommendations.",
        needsConfirmation: true,
      },
    ],
    screenshotSlots: [
      {
        label: "Cost Overview Dashboard",
        caption: "Placeholder — billing trends and budget monitoring view.",
      },
      {
        label: "Anomaly Detection & Alerts",
        caption: "Placeholder — flagged anomalies and rule-based recommendations.",
      },
      {
        label: "AWS Resource Discovery",
        caption: "Placeholder — EC2, S3, RDS, and Lambda inventory view.",
      },
    ],
  },
  {
    slug: "roadsense",
    index: "02",
    branchTag: "team · 2026",
    title: "RoadSense",
    subtitle: "IoT Pothole Detection & GPS Tracking System",
    category: "IoT · Full-Stack",
    year: "2026",
    ownershipMode: "team",
    teamLabel: "Academic Team Project",
    role: "Contributions: needs confirmation",
    roleNeedsConfirmation: true,
    status: "Presented to faculty",
    summary:
      "Working IoT road-monitoring prototype that detects road impacts from accelerometer readings, tags each event with GPS coordinates, stores events in PostgreSQL via authenticated Express.js APIs, and visualizes detections on a live React/Leaflet map dashboard.",
    stack: [
      "ESP32",
      "MPU6050",
      "NEO-6M GPS",
      "Node.js",
      "Express.js",
      "PostgreSQL",
      "React",
      "TypeScript",
      "Leaflet",
    ],
    previewLabel: "RoadSense — Live Map & Telemetry View",
    previewHighlights: [
      "ESP32 + MPU6050 impact detection & GPS",
      "API-key auth & duplicate-record prevention",
      "Leaflet map, CSV export & device monitoring",
    ],
    githubUrl: "https://github.com/ajadhavwork-ops/eduai-student-performance",
    liveUrl: null,
    overviewPoints: [
      {
        text: "Working IoT prototype detecting road impacts from accelerometer readings and tagging each event with GPS coordinates.",
        needsConfirmation: true,
      },
      {
        text: "Express.js REST APIs with device API-key authentication and PostgreSQL storage for sensor readings and detections, with duplicate-record prevention.",
        needsConfirmation: true,
      },
      {
        text: "React and TypeScript dashboard with a live map, filterable detection events with CSV export, road analytics, and device monitoring.",
        needsConfirmation: true,
      },
      {
        text: "Working prototype presented to faculty.",
        needsConfirmation: true,
      },
    ],
    screenshotSlots: [
      {
        label: "Live Pothole Map",
        caption: "Placeholder — Leaflet map with GPS-tagged road impact pins.",
      },
      {
        label: "Detection Events & CSV Export",
        caption: "Placeholder — filterable table of road impact logs.",
      },
      {
        label: "Hardware Prototype",
        caption: "Placeholder — ESP32, MPU6050, and NEO-6M GPS setup.",
      },
    ],
  },
  {
    slug: "eduai",
    index: "03",
    branchTag: "solo · 2025",
    title: "EduAI",
    subtitle: "Academic Performance & Career Guidance System",
    category: "AI/ML · Python",
    year: "2025",
    ownershipMode: "solo",
    teamLabel: "Solo Project",
    role: "Sole Developer",
    roleNeedsConfirmation: false,
    status: "Completed",
    summary:
      "Student performance prediction and guidance app built solo with scikit-learn and Streamlit, combining classification models, Mumbai University IT curriculum subject selection, KMeans clustering, and rule-based study plans.",
    stack: [
      "Python",
      "Streamlit",
      "pandas",
      "NumPy",
      "scikit-learn",
      "Matplotlib",
    ],
    previewLabel: "EduAI — ML Prediction & Clustering Console",
    previewHighlights: [
      "Random Forest, Decision Tree, Logistic Reg.",
      "Mumbai University IT subject selector",
      "KMeans (3 clusters) & study guidance",
    ],
    githubUrl: "https://github.com/ajadhavwork-ops/eduai-student-performance",
    liveUrl: null,
    overviewPoints: [
      {
        text: "Built a student performance prediction app using Random Forest, Decision Tree, and Logistic Regression, with a Streamlit dashboard for predictions, probabilities, and feature importance.",
        needsConfirmation: false,
      },
      {
        text: "Integrated Mumbai University IT curriculum subject selection so performance analysis reflects actual semester subjects.",
        needsConfirmation: false,
      },
      {
        text: "Implemented KMeans clustering (3 clusters) to group students by academic patterns, plus rule-based career recommendations and study plans.",
        needsConfirmation: false,
      },
    ],
    screenshotSlots: [
      {
        label: "Prediction Dashboard",
        caption: "Placeholder — model predictions, probabilities, and feature importance.",
      },
      {
        label: "Curriculum Subject Selector",
        caption: "Placeholder — Mumbai University IT semester subject inputs.",
      },
      {
        label: "Clustering & Study Plan",
        caption: "Placeholder — 3-cluster student pattern view and guidance.",
      },
    ],
  },
  {
    slug: "lifepulse",
    index: "04",
    branchTag: "team · 2025",
    title: "LifePulse",
    subtitle: "Smart Health Monitoring System",
    category: "Computer Vision · Flask",
    year: "2025",
    ownershipMode: "team",
    teamLabel: "Team Project (3 Members)",
    role: "Contributions: needs confirmation",
    roleNeedsConfirmation: true,
    status: "Completed",
    summary:
      "Computer-vision health monitoring system using OpenCV and MediaPipe for posture detection, eye-care reminders, and ear-care volume alerts, backed by Flask routes and SQLite session reporting.",
    stack: [
      "Python",
      "Flask",
      "OpenCV",
      "MediaPipe",
      "Pygame",
      "Pycaw",
      "SQLite",
      "HTML",
      "CSS",
      "JavaScript",
    ],
    previewLabel: "LifePulse — Computer Vision & Alerts",
    previewHighlights: [
      "OpenCV & MediaPipe posture detection",
      "Eye-care reminders & Pycaw volume alerts",
      "Flask routes with SQLite session reports",
    ],
    githubUrl: "https://github.com/ajadhavwork-ops/eduai-student-performance",
    liveUrl: null,
    overviewPoints: [
      {
        text: "Computer-vision health monitoring system for posture detection, eye-care reminders, and ear-care volume alerts using OpenCV and MediaPipe.",
        needsConfirmation: true,
      },
      {
        text: "Geometric posture classification, real-time Pygame audio alerts, and Windows system-volume monitoring with Pycaw.",
        needsConfirmation: true,
      },
      {
        text: "Independent Python modules integrated with Flask routes and SQLite session storage for a report page.",
        needsConfirmation: true,
      },
    ],
    screenshotSlots: [
      {
        label: "Posture & Eye-Care Monitor",
        caption: "Placeholder — live MediaPipe/OpenCV tracking interface.",
      },
      {
        label: "Ear-Care Volume Alert",
        caption: "Placeholder — Windows system-volume monitoring alert view.",
      },
      {
        label: "Session Report Page",
        caption: "Placeholder — Flask + SQLite session summary view.",
      },
    ],
  },
  {
    slug: "vivamate-ai",
    index: "05",
    branchTag: "personal · in progress",
    title: "VivaMate AI",
    subtitle: "AI-Assisted Project Explorer & Viva Preparation",
    category: "Personal Project · AI",
    year: "In progress",
    ownershipMode: "solo",
    teamLabel: "Personal Project",
    role: "Personal Project · In progress",
    roleNeedsConfirmation: false,
    status: "In progress",
    summary:
      "Personal project built to help explore projects, ask questions with an AI assistant, and prepare for vivas. Completed modules include Project Explorer, AI Project Assistant, and Viva Preparation, with AI Mock Viva and Learning Analytics planned.",
    stack: [],
    previewLabel: "VivaMate AI — Explorer & Viva Prep Workspace",
    previewHighlights: [
      "Done: Project Explorer & AI Project Assistant",
      "Done: Viva Preparation module",
      "Planned: AI Mock Viva & Learning Analytics",
    ],
    githubUrl: "https://github.com/ajadhavwork-ops/VivaMate-AI",
    liveUrl: null,
    overviewPoints: [
      {
        text: "Done: Project Explorer module.",
        needsConfirmation: false,
      },
      {
        text: "Done: AI Project Assistant module.",
        needsConfirmation: false,
      },
      {
        text: "Done: Viva Preparation module.",
        needsConfirmation: false,
      },
      {
        text: "Planned: AI Mock Viva.",
        needsConfirmation: false,
      },
      {
        text: "Planned: Learning Analytics.",
        needsConfirmation: false,
      },
    ],
    screenshotSlots: [
      {
        label: "Project Explorer",
        caption: "Placeholder — completed Project Explorer module.",
      },
      {
        label: "AI Project Assistant",
        caption: "Placeholder — completed AI Project Assistant interface.",
      },
      {
        label: "Viva Preparation",
        caption: "Placeholder — completed Viva Preparation workspace.",
      },
    ],
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    index: "01",
    title: "Languages",
    description: "Core programming and markup languages used across coursework and projects.",
    items: ["Python", "Java", "JavaScript", "TypeScript", "SQL", "HTML", "CSS"],
  },
  {
    index: "02",
    title: "Frameworks & Libraries",
    description: "Full-stack web, backend API, and interactive dashboard frameworks.",
    items: ["Spring Boot", "Next.js", "React", "Express.js", "Flask", "Streamlit"],
  },
  {
    index: "03",
    title: "AI, ML & Computer Vision",
    description: "Applied supervised/unsupervised modeling, data analysis, and vision tooling.",
    items: [
      "Random Forest",
      "Decision Tree",
      "Logistic Regression",
      "KMeans Clustering",
      "Statistical Anomaly Detection",
      "pandas",
      "NumPy",
      "scikit-learn",
      "Matplotlib",
      "OpenCV",
      "MediaPipe",
    ],
  },
  {
    index: "04",
    title: "Databases",
    description: "Relational and document stores for API persistence and analytics.",
    items: ["PostgreSQL", "MySQL", "MongoDB", "SQLite"],
  },
  {
    index: "05",
    title: "Tools & Platforms",
    description: "Version control, API verification, cloud SDKs, and microcontroller tooling.",
    items: ["Git", "GitHub", "VS Code", "Postman", "AWS SDK", "Arduino IDE"],
  },
  {
    index: "06",
    title: "Core Concepts",
    description: "Foundational software engineering principles applied in internships and builds.",
    items: [
      "Object-Oriented Programming",
      "REST APIs",
      "CRUD Operations",
      "Database Design",
      "API Testing",
      "Error Handling",
    ],
  },
];

export const EXPERIENCE: ExperienceItem[] = [
  {
    company: "Syntecxhub",
    role: "Backend Development Intern",
    period: "July 2026 – Aug 2026",
    meta: "Backend Engineering",
    highlights: [
      "Built REST APIs using Node.js and Express.js, implementing CRUD operations with MongoDB and Mongoose.",
      "Added input validation and error handling; tested endpoints and responses using Postman.",
      "Gained practical understanding of how backend services communicate with databases and how APIs are tested.",
    ],
  },
  {
    company: "Break the Code",
    role: "Business Development Intern",
    period: "Jan 2024 – Jul 2024",
    meta: "Paid · Offline – Mumbai",
    highlights: [
      "Pitched social media and performance marketing services to prospective clients daily and converted multiple leads into paying clients.",
      "Learned to communicate and negotiate with clients, strengthening English communication skills through daily client conversations.",
      "Recognized by the company head for fast learning and clear improvement in communication.",
    ],
  },
  {
    company: "Aayaan Softtech",
    role: "Web Developer Intern",
    period: "Jan 2024 – Jul 2024",
    meta: "Remote · Task-based internship",
    highlights: [
      "Built responsive web page components using HTML, CSS, and JavaScript; tested pages and fixed bugs.",
      "Learned front-end development through assigned tasks, building layouts that adapt to different screen sizes.",
    ],
  },
];

export const EDUCATION: EducationItem[] = [
  {
    institution: "A.C. Patil College of Engineering, Kharghar, Navi Mumbai (Mumbai University)",
    degree: "B.E. Information Technology",
    period: "2024 – 2027",
    detail: "CGPA: 8.05 · No Active Backlogs",
  },
  {
    institution: "Government Polytechnic Mumbai",
    degree: "Diploma in Information Technology",
    period: "2021 – 2023",
    detail: "Percentage: 86.08%",
  },
  {
    institution: "KDBJ Vidyalay, Patan, Satara (SSC)",
    degree: "Maharashtra State Board",
    period: "2020 – 2021",
    detail: "Percentage: 91.20%",
  },
];

export const CERTIFICATIONS: CertificationItem[] = [
  {
    title: "Data Visualisation: Empowering Business with Effective Insights",
    issuer: "Tata Consultancy Services",
    platform: "Forage",
    date: "March 2026",
  },
  {
    title: "Generative AI – Content Creation",
    issuer: "Adobe",
    platform: "Coursera",
    date: "March 2026",
  },
  {
    title: "Claude Code in Action",
    issuer: "Anthropic",
    platform: "Certification",
    date: "2026",
  },
];

export const EXTRACURRICULAR = [
  "Represented at district level in Athletics: Long Jump and Discus Throw.",
] as const;

export const LANGUAGES = ["English", "Hindi", "Marathi (Native)"] as const;
