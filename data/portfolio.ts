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
  coverImage?: {
    src: string;
    alt: string;
    fit?: "contain" | "cover";
    aspectRatio?: string;
    quality?: number;
  };
  overviewPoints: {
    text: string;
    needsConfirmation: boolean;
    moduleStatus?: "done" | "planned";
  }[];
  screenshotSlots: {
    label: string;
    caption: string;
    src?: string;
    alt?: string;
    quality?: number;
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
  fileUrl: string | null;
  fileType: "pdf" | "image";
  verifyUrl?: string;
  fileNote?: string;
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
  linkedinUrl: "https://www.linkedin.com/in/aditya-jadhav29/",
  linkedinLabel: "linkedin.com/in/aditya-jadhav29",
  instagramUrl: "https://www.instagram.com/heyy.adityaaa.a",
  contactInstagramUrl: "https://www.instagram.com/heyy.adityaaa.a?gwpx=cDlpdmc3enZ6cnlu",
  instagramLabel: "Instagram",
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
    category: "Team · Ongoing",
    year: "Ongoing",
    ownershipMode: "team",
    teamLabel: "Team, Ongoing",
    role: "Draft · needs confirmation",
    roleNeedsConfirmation: true,
    status: "Ongoing",
    summary:
      "Team AWS cost-analysis platform retrieving billing data from Cost Explorer and CUR 2.0 into PostgreSQL, with Spring Boot REST APIs and Next.js/React dashboard components.",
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
      "Spring Boot REST APIs for cost data & budget alerts",
      "Next.js & React cost visualization dashboard",
      "AWS billing ingestion from Cost Explorer & CUR 2.0",
    ],
    githubUrl: null,
    liveUrl: null,
    coverImage: {
      src: "/projects/cloudcost-cover-landscape.png",
      alt: "CloudCost AI optimization dashboard showing cost monitoring and optimization insights",
      fit: "cover",
    },
    overviewPoints: [
      {
        text: "Built Spring Boot REST API endpoints for cost data and budget alerts.",
        needsConfirmation: true,
      },
      {
        text: "Built Next.js and React dashboard components for cost visualization and AWS resource discovery.",
        needsConfirmation: true,
      },
      {
        text: "Contributed to AWS billing ingestion from Cost Explorer and CUR 2.0 into PostgreSQL.",
        needsConfirmation: true,
      },
    ],
    screenshotSlots: [
      {
        label: "Dashboard Integration View",
        caption:
          "CUR 2.0 and AWS Cost Explorer billing integration view with service and regional breakdowns.",
        src: "/projects/cloudcost-dashboard.png",
        alt: "CloudCost AI dashboard showing integrated AWS cost data across services and regions",
      },
      {
        label: "Cost Analytics View",
        caption:
          "Monthly cost breakdown chart and itemized spend by AWS service.",
        src: "/projects/cloudcost-analytics.png",
        alt: "CloudCost AI cost analytics page displaying monthly spend breakdown and cost by AWS service",
      },
      {
        label: "AWS Resource Discovery View",
        caption:
          "Live AWS resource discovery inventory across compute, storage, network, and serverless categories.",
        src: "/projects/cloudcost-aws-resources.png",
        alt: "CloudCost AI AWS resource discovery inventory listing cloud resource categories and tables",
      },
      {
        label: "FinOps Report View",
        caption:
          "Monthly FinOps reporting view with service breakdown, top cost drivers, and PDF export control.",
        src: "/projects/cloudcost-finops-report.png",
        alt: "CloudCost AI AWS FinOps report showing service breakdown, top cost drivers, and PDF export option",
      },
    ],
  },
  {
    slug: "roadsense",
    index: "02",
    branchTag: "team · academic project",
    title: "RoadSense",
    subtitle: "IoT Pothole Detection & GPS Tracking System",
    category: "Team · Academic Project",
    year: "2026",
    ownershipMode: "team",
    teamLabel: "Team, Academic Project",
    role: "Draft · needs confirmation",
    roleNeedsConfirmation: true,
    status: "Presented to faculty",
    summary:
      "Academic IoT road-monitoring prototype with Express.js REST APIs, device API-key authentication, PostgreSQL storage, and a React/TypeScript live map dashboard.",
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
      "Express.js REST APIs & device API-key auth",
      "React & TypeScript live map with CSV export",
      "Working prototype presented to faculty",
    ],
    githubUrl: null,
    liveUrl: null,
    coverImage: {
      src: "/projects/roadsense-main.png",
      alt: "RoadSense overview graphic illustrating ESP32, MPU6050, GPS pothole detection, cloud storage, and dashboard alerts",
      fit: "cover",
      aspectRatio: "1672 / 941",
      quality: 90,
    },
    overviewPoints: [
      {
        text: "Built Express.js REST APIs with device API-key authentication and PostgreSQL storage.",
        needsConfirmation: true,
      },
      {
        text: "Built the React and TypeScript dashboard with a live map, filterable detections, and CSV export.",
        needsConfirmation: true,
      },
      {
        text: "Presented the working prototype to faculty.",
        needsConfirmation: true,
      },
    ],
    screenshotSlots: [
      {
        label: "IoT Prototype View",
        caption: "ESP32 Wi-Fi car prototype paired with its browser-based directional control interface.",
        src: "/projects/roadsense-prototype.png",
        alt: "RoadSense IoT prototype car wired with an ESP32 next to a laptop displaying the Wi-Fi control interface",
        quality: 90,
      },
      {
        label: "Detection Events View",
        caption: "Realtime detection events table with severity filter, date filter, and CSV export control.",
        src: "/projects/roadsense-detection.jpeg",
        alt: "RoadSense detection events view listing recorded road-impact events with filter and CSV export controls",
        quality: 90,
      },
      {
        label: "Road Analytics View",
        caption: "Road analytics screen showing report counts, temporal trend chart, and severity breakdown.",
        src: "/projects/roadsense-analytics.jpeg",
        alt: "RoadSense road analytics dashboard displaying report counts, temporal pattern chart, and severity mix",
        quality: 90,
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
        text: "Integrated Mumbai University IT curriculum subject selection.",
        needsConfirmation: false,
      },
      {
        text: "Implemented KMeans clustering (3 clusters) and rule-based career recommendations and study plans.",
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
    branchTag: "team · academic project",
    title: "LifePulse",
    subtitle: "Smart Health Monitoring System",
    category: "Team · Academic Project",
    year: "2025",
    ownershipMode: "team",
    teamLabel: "Team, Academic Project",
    role: "Draft · needs confirmation",
    roleNeedsConfirmation: true,
    status: "Completed",
    summary:
      "Academic computer-vision health monitoring system using OpenCV and MediaPipe for posture detection and eye-care reminders, integrated with Flask routes and SQLite session reports.",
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
      "Eye-care reminders & Python modules",
      "Flask routes with SQLite session reports",
    ],
    githubUrl: null,
    liveUrl: null,
    coverImage: {
      src: "/projects/lifepulse-main.png",
      alt: "LifePulse overview poster highlighting posture monitoring, eye care, ear care, and real-time health alerts",
      fit: "cover",
      aspectRatio: "1536 / 1024",
    },
    overviewPoints: [
      {
        text: "Built computer-vision posture detection and eye-care reminders using OpenCV and MediaPipe.",
        needsConfirmation: true,
      },
      {
        text: "Integrated the Python modules with Flask routes and stored session reports in SQLite.",
        needsConfirmation: true,
      },
    ],
    screenshotSlots: [
      {
        label: "Homepage View",
        caption: "LifePulse landing page introducing posture, eye-care, and ear-care video analytics.",
        src: "/projects/lifepulse-home.png",
        alt: "LifePulse homepage introducing posture, eye care, and ear care assessment using video analytics",
      },
      {
        label: "Eye-Care Reminder View",
        caption: "Live OpenCV eye fatigue and distance monitoring window with blink tracking.",
        src: "/projects/lifepulse-eyecare.png",
        alt: "LifePulse eye-care screen with an active eye fatigue and distance monitor tracking blinks",
      },
      {
        label: "Ear-Care Volume Alert View",
        caption: "Ear-care controls for high-volume notifications and timed hearing-break reminders.",
        src: "/projects/lifepulse-earcare.png",
        alt: "LifePulse ear-care screen showing high-volume notification and reminder controls",
      },
      {
        label: "Posture Control View",
        caption: "Live posture detection window using facial and shoulder landmarks to show posture status.",
        src: "/projects/lifepulse-posture.png",
        alt: "LifePulse posture control screen showing detected posture status",
      },
    ],
  },
  {
    slug: "vivamate-ai",
    index: "05",
    branchTag: "personal · in progress",
    title: "VivaMate AI",
    subtitle: "AI-Powered VS Code Extension for Codebase & Viva Prep",
    category: "Personal Project · In progress",
    year: "In progress",
    ownershipMode: "solo",
    teamLabel: "Personal Project",
    role: "Personal Project · In progress",
    roleNeedsConfirmation: false,
    status: "In progress",
    summary:
      "An AI-powered VS Code extension that helps students understand their codebase and prepare for project presentations and vivas.",
    stack: [],
    previewLabel: "VivaMate AI — VS Code Extension Workspace",
    previewHighlights: [
      "Done: Project Explorer & AI Project Assistant",
      "Done: Viva Preparation module",
      "Planned: AI Mock Viva & Learning Analytics",
    ],
    githubUrl: "https://github.com/ajadhavwork-ops/VivaMate-AI",
    liveUrl: null,
    overviewPoints: [
      {
        text: "Project Explorer",
        needsConfirmation: false,
        moduleStatus: "done",
      },
      {
        text: "AI Project Assistant",
        needsConfirmation: false,
        moduleStatus: "done",
      },
      {
        text: "Viva Preparation",
        needsConfirmation: false,
        moduleStatus: "done",
      },
      {
        text: "AI Mock Viva",
        needsConfirmation: false,
        moduleStatus: "planned",
      },
      {
        text: "Learning Analytics",
        needsConfirmation: false,
        moduleStatus: "planned",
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
    title: "AI/ML & Computer Vision",
    description: "Models, data analysis libraries, and computer-vision tools from the resume.",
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
    meta: "",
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
    meta: "Paid · Offline · Mumbai",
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
    meta: "Remote · Task-based",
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
    detail: "CGPA 8.05 · No Active Backlogs",
  },
  {
    institution: "Government Polytechnic Mumbai",
    degree: "Diploma in Information Technology",
    period: "2021 – 2023",
    detail: "86.08%",
  },
  {
    institution: "KDBJ Vidyalay, Patan, Satara",
    degree: "SSC (Maharashtra State Board)",
    period: "2020 – 2021",
    detail: "91.20%",
  },
];

export const CERTIFICATIONS: CertificationItem[] = [
  {
    title: "Data Visualisation: Empowering Business with Effective Insights",
    issuer: "Tata Consultancy Services",
    platform: "Forage",
    date: "March 2026",
    fileUrl: "/certificates/TATAcertificate.jpg",
    fileType: "image",
  },
  {
    title: "Generative AI – Content Creation",
    issuer: "Adobe",
    platform: "Coursera",
    date: "March 2026",
    fileUrl: "/certificates/Adobe.jpg",
    fileType: "image",
    verifyUrl: "https://coursera.org/verify/2I3K3FEMMHFD",
  },
  {
    title: "Claude Code in Action",
    issuer: "Anthropic",
    platform: "Certificate of Completion",
    date: "2026",
    fileUrl: "/certificates/ClaudeCodeInAction.jpg",
    fileType: "image",
    verifyUrl: "https://verify.skilljar.com/c/wc7vmgrchbfz",
  },
  {
    title: "AI Literacy",
    issuer: "IBM SkillsBuild",
    platform: "Digital Badge",
    date: "08 Dec 2026",
    fileUrl: "/certificates/AILiteracy_Badge20261208-21-hn9elh.pdf",
    fileType: "pdf",
    verifyUrl: "https://www.credly.com/go/uR6hon30",
  },
];

export const EXTRACURRICULAR = [
  "Represented at district level in Athletics: Long Jump and Discus Throw.",
] as const;

export const LANGUAGES = ["English", "Hindi", "Marathi (Native)"] as const;
