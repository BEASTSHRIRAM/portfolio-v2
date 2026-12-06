export const resumeLink = "/Resume3.pdf";

export const siteConfig = {
  name: "Sriram Kulkarni",
  title: "Sriram Kulkarni | AI & Full-Stack Engineer",
  description:
    "AI Engineer Intern at Zysk Technologies & Open Source Contributor (AgentScope Java). Building GenAI systems, multi-agent workflows, compilers, and scalable full-stack software.",
  // Set NEXT_PUBLIC_SITE_URL before deployment to override this local fallback.
  url: "http://localhost:3000",
  githubUsername: "BEASTSHRIRAM",
  role: "AI Engineer Intern",
  tagline: "AI Engineer Intern @ Zysk Technologies · Bengaluru, India",
  email: "shrikulk20@gmail.com",
  phone: "+91 90364 18885",
  leetcodeUrl: "https://leetcode.com/u/shriramthebeast/",
  codeforcesUrl: "https://codeforces.com/profile/Beast7878",
};

export const githubGraphConfig = {
  months: 12,
  cellSize: 11,
  cellGap: 3,
  showLegend: true,
  showWeekdayLabels: true,
  showMonthLabels: true,
} as const;

export type SocialLink = {
  id: string;
  platform: "linkedin" | "github" | "mail" | "twitter" | "leetcode" | "codeforces";
  link: string;
  label: string;
};

export const socialMedia: SocialLink[] = [
  { id: "github", platform: "github", link: "https://github.com/BEASTSHRIRAM", label: "GitHub" },
  { id: "linkedin", platform: "linkedin", link: "https://linkedin.com/in/sriramkulkarni7878", label: "LinkedIn" },
  { id: "leetcode", platform: "leetcode", link: "https://leetcode.com/u/shriramthebeast/", label: "LeetCode" },
  { id: "codeforces", platform: "codeforces", link: "https://codeforces.com/profile/Beast7878", label: "Codeforces" },
  { id: "email", platform: "mail", link: "mailto:shrikulk20@gmail.com", label: "Email" },
];

export const connectLink = "mailto:shrikulk20@gmail.com";

export type HeroStat = {
  id: string;
  value: string;
  label: string;
  detail: string;
};

export const heroStats: HeroStat[] = [
  { id: "projects", value: "16+", label: "Shipped Systems", detail: "AI agents, full-stack & security" },
  { id: "iisc", value: "3rd Place", label: "IISc · IBM · Cisco", detail: "IndiaAI Impact Gen-AI" },
  { id: "technoverse", value: "Top 24", label: "Technoverse 2026", detail: "Out of 5,600+ teams" },
  { id: "oss", value: "PR #1274", label: "AgentScope Java", detail: "Merged OSS + Level 6 Hacktoberfest" },
];

export type IntroSegment =
  | { type: "text"; value: string }
  | { type: "hand"; value: string }
  | { type: "link"; label: string; href: string; previewTitle?: string; previewDescription?: string };

export type IntroBullet = { id: string; segments: IntroSegment[] };

export const introBullets: IntroBullet[] = [
  {
    id: "role",
    segments: [
      { type: "text", value: "I am an " },
      { type: "hand", value: "AI Engineer Intern" },
      { type: "text", value: " at " },
      {
        type: "link",
        label: "Zysk Technologies",
        href: "https://zysk.tech/",
        previewTitle: "Zysk Technologies",
        previewDescription: "Technology and product engineering company.",
      },
      { type: "text", value: ", building practical GenAI products, multi-agent workflows, and production integrations." },
    ],
  },
  {
    id: "oss",
    segments: [
      { type: "text", value: "Open Source Contributor to " },
      { type: "hand", value: "AgentScope Java" },
      { type: "text", value: " (PR #1274 merged), " },
      { type: "hand", value: "Level 6 Hacktoberfest" },
      { type: "text", value: " Super Contributor, and " },
      { type: "hand", value: "Google Student Ambassador" },
      { type: "text", value: "." },
    ],
  },
  {
    id: "stack",
    segments: [
      { type: "text", value: "Core engineering across " },
      { type: "hand", value: "Java, Python, TypeScript, Spring Boot, FastAPI & React" },
      { type: "text", value: " — with RAG, MCP, Qdrant, AWS, compilers, and secure software architecture." },
    ],
  },
  {
    id: "education",
    segments: [
      { type: "text", value: "Pursuing a B.E. in Information Science (8.2 GPA) at " },
      { type: "hand", value: "JSS Academy of Technical Education" },
      { type: "text", value: " in Bengaluru (2023 – 2027)." },
    ],
  },
];

export type CutoutSticker = {
  id: string;
  src: string;
  width: number;
  height: number;
  tooltip: string;
  rotate: number;
  top?: string;
  bottom?: string;
  left?: string;
  right?: string;
  displayWidth: string;
  zIndex: number;
  outline?: "default" | "thin" | "plain";
  emit?: "notes";
};

export const experienceStickers: CutoutSticker[] = [];
export const projectStickers: CutoutSticker[] = [];

export type SkillCategory = {
  id: string;
  title: string;
  tagline: string;
  accent: string;
  items: string[];
};

export const skillCategories: SkillCategory[] = [
  {
    id: "ai-ml",
    title: "AI, Agents & RAG",
    tagline: "Multi-agent orchestration & evaluation",
    accent: "var(--color-accent)",
    items: [
      "Generative AI",
      "LangChain",
      "LangGraph",
      "Langflow",
      "RAG",
      "MCP",
      "Agentic AI",
      "Prompt Engineering",
      "RAGAS",
      "Qdrant",
      "ChromaDB",
      "TensorFlow",
    ],
  },
  {
    id: "languages",
    title: "Languages",
    tagline: "Typed systems & scripting",
    accent: "var(--color-accent-secondary)",
    items: ["Java", "Python", "TypeScript", "JavaScript", "SQL", "HTML", "CSS"],
  },
  {
    id: "frameworks",
    title: "Frameworks & Libraries",
    tagline: "Full-stack & high-throughput APIs",
    accent: "var(--color-accent)",
    items: ["Spring Boot", "React.js", "Next.js", "FastAPI", "Django", "Streamlit", "Three.js", "Tailwind CSS"],
  },
  {
    id: "cloud-db",
    title: "Databases & Cloud",
    tagline: "Storage, caching & edge delivery",
    accent: "var(--color-accent-secondary)",
    items: ["PostgreSQL", "MongoDB", "MySQL", "Redis", "AWS", "Azure", "Supabase", "Vercel"],
  },
  {
    id: "devops-core",
    title: "Tools, DevOps & Core CS",
    tagline: "Foundations & shipping pipelines",
    accent: "var(--color-accent)",
    items: [
      "Docker",
      "Git",
      "GitHub Actions",
      "Apache Kafka",
      "SonarQube",
      "REST APIs",
      "Spring Security",
      "Data Structures & Algorithms",
      "DBMS",
      "Operating Systems",
      "Compilers",
      "Computer Networks",
    ],
  },
];

export type ContentBlock = { text: string; link?: string };
export type Position = { title: string; duration: string; content: ContentBlock[] };
export type Experience = {
  id: string;
  organisation: string;
  badgeKey: string;
  logo?: string;
  link?: string;
  positions: Position[];
};

export const experiences: Experience[] = [
  {
    id: "zysk",
    organisation: "Zysk Technologies",
    badgeKey: "zysk",
    logo: "/assets/zysk-logo.webp",
    link: "https://zysk.tech/",
    positions: [
      {
        title: "AI Engineer Intern · Bengaluru, India",
        duration: "August 2026 - Present",
        content: [
          { text: "Building AI-powered products and intelligent workflows for practical business use cases." },
          { text: "Working with LLM workflows, prompt design, agentic application patterns, backend services, and modern product experiences." },
          { text: "Developing production-ready integrations that connect AI capabilities with APIs and user-facing applications." },
        ],
      },
    ],
  },
  {
    id: "agentscope",
    organisation: "AgentScope Java Framework",
    badgeKey: "agentscope",
    link: "https://github.com/agentscope-ai/agentscope-java",
    positions: [
      {
        title: "Open Source Contributor · Remote (PR #1274 Merged)",
        duration: "January 2026 - Present",
        content: [
          { text: "Contributed to AgentScope Java, an agent orchestration framework for building multi-agent systems and LLM integrations." },
          { text: "Implemented strict mode configuration propagation across tool registration paths (annotation-based, schema-based, and AgentTool implementations) for consistent API contract validation." },
          { text: "Added backward-compatible strict mode accessor in AgentTool, resolved tool schema preservation issues in SchemaOnlyTool wrapper, and added regression test coverage." },
        ],
      },
    ],
  },
  {
    id: "community",
    organisation: "Developer Communities & Open Source",
    badgeKey: "gsa",
    positions: [
      {
        title: "Google Student Ambassador · Campus Lead",
        duration: "2024 - Present",
        content: [
          { text: "Conducted hands-on coding workshops for juniors and promoted developer community initiatives on campus." },
        ],
      },
      {
        title: "Hacktoberfest Level 6 Super Contributor",
        duration: "October 2025",
        content: [
          { text: "Recognized as a Level 6 (Super Contributor) in Open Source, contributing across repositories including ServiceNow and TheAlgorithms." },
        ],
      },
    ],
  },
];

export type Education = {
  id: string;
  badgeKey: string;
  title: string;
  degree: string;
  duration: string;
  content: string[];
  link?: string;
};

export const educationList: Education[] = [
  {
    id: "jss",
    badgeKey: "jss",
    title: "JSS Academy of Technical Education (VTU)",
    degree: "Bachelor of Engineering in Information Science",
    duration: "Aug 2023 - May 2027",
    content: [
      "CGPA: 8.2 / 10.0 · Bengaluru, Karnataka.",
      "Coursework & focus: Data Structures & Algorithms, DBMS, Operating Systems, Compilers, AI & Secure Software Engineering.",
    ],
  },
  {
    id: "pu",
    badgeKey: "pu",
    title: "Shree Guru Independent PU College",
    degree: "Pre-University Course, Science (PCMC)",
    duration: "2021 - 2023",
    content: ["Physics, Chemistry, Mathematics, and Computer Science · Scored 92% in final examinations."],
  },
  {
    id: "school",
    badgeKey: "school",
    title: "Aryan English Medium School",
    degree: "Secondary School Education (SSLC)",
    duration: "Completed 2021",
    content: ["Strong foundation in mathematics and sciences · Scored 82% in SSLC examinations."],
  },
];

export type Achievement = {
  id: string;
  badgeKey: string;
  companyIcon?: string;
  photo?: string;
  event: string;
  position: string;
  highlight: string;
  article?: string;
  project?: string;
  youtube?: string;
  github?: string;
  rotation?: number;
};

export const achievements: Achievement[] = [
  {
    id: "indiaai",
    badgeKey: "indiaai",
    event: "IndiaAI Impact Gen-AI (IISc · IBM · Cisco)",
    position: "3rd Place (Track 3)",
    highlight: "Secured 3rd Place in Track 3 at the IndiaAI Impact Gen-AI Hackathon organized by IISc Bengaluru, IBM, and Cisco.",
    article: "https://drive.google.com/file/d/1Lhw8LlxyFyyW-I5j8guY5hF1QDxxT_D5/view?usp=sharing",
  },
  {
    id: "technoverse",
    badgeKey: "technoverse",
    event: "Cognizant Technoverse 2026",
    position: "Top 24 Finalist",
    highlight: "Selected as a Top 24 Finalist out of 5,600+ teams and 22,000+ participants nationwide.",
  },
  {
    id: "hacktoberfest",
    badgeKey: "hacktoberfest",
    event: "Hacktoberfest Open Source",
    position: "Level 6 Super Contributor",
    highlight: "Recognized as a Level 6 Super Contributor for impactful PRs to ServiceNow, TheAlgorithms, and more.",
    github: "https://github.com/BEASTSHRIRAM",
  },
  {
    id: "lingo",
    badgeKey: "lingo",
    event: "lingo.dev Hackathon",
    position: "4th Place",
    highlight: "Built ReadyIndiaAI, a multilingual disaster-management platform for community preparedness and response.",
    article: "https://drive.google.com/file/d/1DqFiR6xUAoitF-atjg9w0WtmIlr23yOC/view?usp=sharing",
    github: "https://github.com/BEASTSHRIRAM/ReadyIndiaAI",
  },
  {
    id: "backend",
    badgeKey: "backend",
    event: "Backend Reloaded Hackathon",
    position: "Finalist · Completion",
    highlight: "Built AyuMitraAI, an agent-driven healthcare discovery & RAG prescription platform via Motia.",
    article: "https://drive.google.com/file/d/1eoWmvUy5e1VUzHXbz92D7YouEWwF39bD/view?usp=sharing",
    github: "https://github.com/BEASTSHRIRAM/AyuMitraAI",
  },
  {
    id: "rilo",
    badgeKey: "rilo",
    event: "RILO Automation Hackathon",
    position: "Completion",
    highlight: "Created AI automation copilots for product management and campus-event operations.",
    article: "https://drive.google.com/file/d/1wRlEghaWw8N6pDVqFNTFBFZ9OxiYAo8E/view?usp=sharing",
  },
  {
    id: "sjbit",
    badgeKey: "sjbit",
    event: "SJBIT Axiom Hackathon",
    position: "Completion",
    highlight: "Built TICE, a threat-intelligence correlation platform with OSINT integration and 3D globe visualization.",
    github: "https://github.com/BEASTSHRIRAM/Novatron_58",
  },
  {
    id: "zenith",
    badgeKey: "zenith",
    event: "Zenith Hackathon",
    position: "Completion",
    highlight: "Built ExpediteAI, an evidence-first outbound intelligence & outreach automation platform.",
    article: "https://drive.google.com/file/d/1TwoT0cuiYX9W7BSBXG-mDPWpaKwjjCqs/view?usp=sharing",
    github: "https://github.com/BEASTSHRIRAM/OutboundAI",
  },
];

export type Certification = {
  id: string;
  title: string;
  issuer: string;
  year: string;
  image: string;
  verificationUrl: string;
  badgeText: string;
};

export const certifications: Certification[] = [
  {
    id: "oci-ai",
    title: "OCI 2025 Certified AI Foundations Associate",
    issuer: "Oracle University",
    year: "2025",
    image: "/assets/certs/cert1.webp",
    verificationUrl: "https://drive.google.com/file/d/1MQClyJB_BUIIVFwETiQIA2T32YZuCBOL/view?usp=sharing",
    badgeText: "Oracle Cloud",
  },
  {
    id: "aws-ml",
    title: "AWS Academy Machine Learning Foundations",
    issuer: "Amazon Web Services",
    year: "2025",
    image: "/assets/certs/cert2.webp",
    verificationUrl: "https://www.credly.com/badges/0ffafb5b-6391-4a21-9fac-0f098c09ae33/public_url",
    badgeText: "AWS ML",
  },
  {
    id: "aws-genai",
    title: "AWS Educate Introduction to Generative AI",
    issuer: "Amazon Web Services",
    year: "2025",
    image: "/assets/certs/cert3.webp",
    verificationUrl: "https://www.credly.com/badges/3af4cf58-3548-44a9-98f9-b9334c7023fa/public_url",
    badgeText: "AWS GenAI",
  },
  {
    id: "deloitte-tech",
    title: "Technology Job Simulation",
    issuer: "Deloitte",
    year: "2025",
    image: "/assets/certs/cert4.webp",
    verificationUrl:
      "https://forage-uploads-prod.s3.amazonaws.com/completion-certificates/9PBTqmSxAf6zZTseP/udmxiyHeqYQLkTPvf_9PBTqmSxAf6zZTseP_uJqdtugTYiH5DbEiZ_1748887990805_completion_certificate.pdf",
    badgeText: "Deloitte",
  },
];

export type ProjectCategory = "ai" | "fullstack" | "security";

export type ProjectStackItem = { name: string; icon?: string };
export type Project = {
  id: string;
  title: string;
  tagline: string;
  category: ProjectCategory;
  github?: string;
  link?: string;
  youtube?: string;
  image?: string;
  video?: string;
  content: string;
  highlights?: string[];
  stack: ProjectStackItem[];
  highlight?: string;
};

const github = "https://github.com/BEASTSHRIRAM";

export const projects: Project[] = [
  {
    id: "nexus",
    title: "NEXUS",
    tagline: "Microservice campus clubs & events platform on AWS",
    category: "fullstack",
    content:
      "College-wide platform managing clubs, events, and memberships with microservice architecture, RBAC, Redis caching, AWS EC2/S3/CloudFront, and GitHub Actions CI/CD.",
    highlights: [
      "Microservice architecture with role-based access control and separate admin/member dashboards.",
      "Event scheduling, member applications, and real-time notifications.",
      "Scalable AWS EC2, S3, CloudFront + Redis caching with automated GitHub Actions CI/CD.",
    ],
    stack: [
      { name: "React" },
      { name: "TypeScript" },
      { name: "Java" },
      { name: "Spring Boot" },
      { name: "MongoDB" },
      { name: "AWS" },
      { name: "Redis" },
      { name: "GitHub Actions" },
    ],
    highlight: "Resume Featured · Cloud Microservices",
  },
  {
    id: "ayumitra",
    title: "AyuMitraAI",
    tagline: "Multi-agent healthcare triage & RAG prescription platform",
    category: "ai",
    github: `${github}/AyuMitraAI`,
    link: "https://ayu-mitra-ai.vercel.app/",
    content:
      "AI-powered healthcare platform with multi-agent LLM workflows for symptom analysis, triage, doctor matching, Qdrant RAG prescriptions, FireCrawl scraping, and RAGAS evaluation.",
    highlights: [
      "Multi-agent LLM workflows for symptom analysis, patient triage, specialization matching, and follow-up.",
      "RAG-based prescription system processing medical PDFs via Qdrant + real-time FireCrawl discovery.",
      "FastAPI backend with RAGAS evaluation pipeline measuring faithfulness, relevancy, and context precision.",
    ],
    stack: [
      { name: "React" },
      { name: "FastAPI" },
      { name: "Python" },
      { name: "LangChain" },
      { name: "LangGraph" },
      { name: "Gemini" },
      { name: "Qdrant" },
    ],
    highlight: "Resume Featured · RAGAS Evaluated",
  },
  {
    id: "vidyut",
    title: "VidyutSeva",
    tagline: "4-agent Voice AI power outage intelligence & dispatch",
    category: "ai",
    github: `${github}/VidyutSeva`,
    content:
      "Citizen power-outage platform replacing static IVR with Vapi Voice AI and a 4-agent AgentScope pipeline (Location, Outage, Diagnosis, Escalation) plus live Leaflet outage heatmaps.",
    highlights: [
      "Vapi Voice AI + 4-agent AgentScope pipeline for real-time fault detection and automated lineman dispatch.",
      "Qdrant semantic RAG correlating citizen reports & BESCOM records with 30-minute smart crowd clustering.",
      "FireCrawl BESCOM scraping + Twitter Sentinel parsed by Groq Llama 3.3 onto a React Leaflet heatmap.",
    ],
    stack: [
      { name: "React" },
      { name: "FastAPI" },
      { name: "LangGraph" },
      { name: "Supabase" },
      { name: "Qdrant" },
      { name: "Leaflet" },
    ],
    highlight: "Resume Featured · 4-Agent AgentScope",
  },
  {
    id: "expedite",
    title: "ExpediteAI",
    tagline: "Autonomous B2B outbound intelligence & ROI analytics",
    category: "ai",
    github: `${github}/OutboundAI`,
    link: "https://expediteai.vercel.app/",
    content:
      "Evidence-first outbound intelligence platform combining LangGraph orchestration, verified lead discovery, ROI analytics, and adaptive personalized outreach.",
    stack: [
      { name: "TypeScript" },
      { name: "Python" },
      { name: "FastAPI" },
      { name: "LangGraph" },
      { name: "React" },
      { name: "MongoDB" },
    ],
    highlight: "Zenith Hackathon Build",
  },
  {
    id: "kaisen",
    title: "Kaisen",
    tagline: "Dual-layer security telemetry & LLM agent monitoring",
    category: "security",
    github: `${github}/Kaisen`,
    content:
      "Dual-layer security platform monitoring infrastructure telemetry and LLM-agent behavior with deep Q-learning anomaly detection, D3 attack graphs, and explainable interventions.",
    stack: [
      { name: "Python" },
      { name: "React" },
      { name: "TypeScript" },
      { name: "Electron" },
      { name: "Flask" },
      { name: "TensorFlow" },
    ],
    highlight: "AI Agent Defense",
  },
  {
    id: "voice-agent",
    title: "VoiceAgent",
    tagline: "Real-time LiveKit multimodal voice assistant",
    category: "ai",
    github: `${github}/VoiceAgent`,
    link: "https://voice-agent-theta-lilac.vercel.app/",
    content:
      "Voice-first agent experience built for low-latency real-time conversations with speech-to-text, text-to-speech, tool execution, and Convex-backed context.",
    stack: [
      { name: "Next.js" },
      { name: "Python" },
      { name: "OpenAI" },
    ],
  },
  {
    id: "eliyonix",
    title: "Eliyonix",
    tagline: "Rural solar mini-grid telemetry & predictive AI alerts",
    category: "security",
    github: `${github}/Eliyonix`,
    content:
      "AI-powered solar mini-grid monitoring for rural India combining MQTT IoT telemetry, LangGraph agents, AWS Bedrock recommendations, and multilingual voice alerts.",
    stack: [
      { name: "Python" },
      { name: "FastAPI" },
      { name: "React" },
      { name: "LangGraph" },
      { name: "AWS Bedrock" },
    ],
  },
  {
    id: "tice",
    title: "TICE",
    tagline: "OSINT threat-intelligence correlation & 3D SOC globe",
    category: "security",
    github: `${github}/Novatron_58`,
    content:
      "Cybersecurity threat-intelligence engine correlating AbuseIPDB, Shodan, and IPInfo for risk scoring, AI attribution reports, and Three.js 3D geolocation visualization.",
    stack: [
      { name: "Python" },
      { name: "FastAPI" },
      { name: "React" },
      { name: "Three.js" },
      { name: "MongoDB" },
    ],
    highlight: "SJBIT Axiom Hackathon",
  },
  {
    id: "glaze",
    title: "Glaze",
    tagline: "Semantic search over Google Drive via Chrome extension",
    category: "ai",
    github: `${github}/Glaze`,
    content:
      "Turns Google Drive documents into searchable knowledge using natural-language queries, Qdrant vector embeddings, Gemini, and a Chrome extension.",
    stack: [
      { name: "Python" },
      { name: "FastAPI" },
      { name: "Gemini" },
      { name: "Tailwind CSS" },
    ],
  },
  {
    id: "readyindia",
    title: "ReadyIndiaAI",
    tagline: "Multilingual disaster alerts & geolocation safety guidance",
    category: "fullstack",
    github: `${github}/ReadyIndiaAI`,
    link: "https://ready-india-ai.vercel.app/",
    content:
      "Multilingual disaster alert PWA for India delivering real-time alerts, Gemini AI simplification, Leaflet geolocation insights, and emergency safety guidance.",
    stack: [
      { name: "Node.js" },
      { name: "React" },
      { name: "MongoDB" },
      { name: "Gemini" },
      { name: "Leaflet" },
    ],
    highlight: "4th Place · lingo.dev Hackathon",
  },
  {
    id: "issuepilot",
    title: "IssuePilot",
    tagline: "Automated AI support-ticket triage & metrics dashboard",
    category: "fullstack",
    github: `${github}/IssuePilot`,
    content:
      "Support-ticket platform that auto-classifies incoming issues with Gemini, drafts resolution actions, and tracks team SLA metrics.",
    stack: [
      { name: "Django" },
      { name: "React" },
      { name: "PostgreSQL" },
      { name: "Gemini" },
      { name: "Docker" },
    ],
  },
  {
    id: "briefify",
    title: "Briefify AI",
    tagline: "Spring Security OCR & high-speed document summarizer",
    category: "fullstack",
    github: `${github}/BriefifyAI`,
    link: "https://briefify-ai.vercel.app/",
    content:
      "Document summarization web app featuring JWT authentication via Spring Security, Tesseract OCR text extraction, and Groq-powered generative summaries.",
    stack: [
      { name: "Spring Boot" },
      { name: "React" },
      { name: "MongoDB" },
      { name: "Vercel" },
    ],
  },
  {
    id: "wanderpal",
    title: "Wanderpal AI",
    tagline: "Contextual AI travel planner with agentic search",
    category: "ai",
    github: `${github}/Wanderpal-AI`,
    content:
      "Full-stack AI travel assistant with persistent user profiles, Langflow agentic search over SerpAPI & OpenTripMap, and tailored itinerary generation.",
    stack: [
      { name: "FastAPI" },
      { name: "React" },
      { name: "TypeScript" },
      { name: "Langflow" },
      { name: "MongoDB" },
    ],
  },
  {
    id: "rakshak",
    title: "RakshakAI",
    tagline: "Adaptive AI threat detection & protection system",
    category: "security",
    github: `${github}/RakshakAI`,
    link: "https://rakshak-ai-two.vercel.app/",
    content:
      "Security and protection platform built with contextual ML threat detection and adaptive safeguards for users and connected systems.",
    stack: [
      { name: "Python" },
      { name: "React" },
      { name: "TypeScript" },
    ],
  },
  {
    id: "beastxfitness",
    title: "BeastXFitness AI",
    tagline: "Spring Boot wellness & PR tracking with AI coach",
    category: "fullstack",
    github: `${github}/FitnessAppAI`,
    content:
      "Full-stack fitness & wellness platform with PR tracking, workout logs, Botpress AI coaching, Spring Security JWT auth, and MongoDB Atlas.",
    stack: [
      { name: "Spring Boot" },
      { name: "React" },
      { name: "TypeScript" },
      { name: "MongoDB" },
    ],
  },
  {
    id: "workoutapp",
    title: "WorkoutApp",
    tagline: "RAG-powered personal fitness & macro planner",
    category: "ai",
    github: `${github}/WorkoutApp`,
    content:
      "Contextual workout generator combining Astra DB vector search with Langflow RAG to adapt routines around gym equipment constraints and macro goals.",
    stack: [
      { name: "Python" },
      { name: "Streamlit" },
      { name: "Langflow" },
    ],
  },
];

export const navSections = [
  { id: "profile", label: "About" },
  { id: "hackathons", label: "Awards" },
  { id: "skills", label: "Skills" },
  { id: "experience", label: "Experience" },
  { id: "certifications", label: "Certs" },
  { id: "projects", label: "Projects" },
  { id: "blogs", label: "Blogs" },
];
