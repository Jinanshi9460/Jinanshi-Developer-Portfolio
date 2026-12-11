export type ProjectCategory = 'All' | 'Full-Stack' | 'AI/ML' | 'IoT';

export interface SkillGroup {
  id: string;
  title: string;
  items: string[];
  icon: 'code' | 'layout' | 'server' | 'database' | 'brain' | 'wrench';
}

export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  category: Exclude<ProjectCategory, 'All'>;
  description: string;
  highlights: string[];
  stack: string[];
  githubUrl: string;
  liveUrl?: string;
  metricBadge: string;
  accentLabel: string;
}

export interface ExperienceItem {
  id: string;
  company: string;
  badgeText: string;
  badgeVariant: 'codec' | 'edunet';
  role: string;
  period: string;
  location: string;
  bullets: string[];
}

export interface AchievementHighlight {
  id: string;
  title: string;
  subtitle?: string;
  icon: 'trophy' | 'adobe' | 'isro';
}

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
}

export interface EducationItem {
  id: string;
  degree: string;
  institution: string;
  period: string;
  isCurrent?: boolean;
}

export const PORTFOLIO_PROFILE = {
  name: 'Jinanshi',
  fullTitle: 'Software Engineer · Full-Stack Developer',
  heroGreeting: "Hey, I'm",
  heroSubtitle:
    'Software Engineer & Full-Stack Developer building scalable web systems grounded in strong C++ and Data Structures & Algorithms.',
  aboutSummary:
    'A software developer focused on writing clean, efficient code and building scalable products—with strong foundations in C++, Data Structures & Algorithms, and full-stack engineering.',
  aboutExtended:
    'Experienced with React, Node.js, FastAPI, and core CS fundamentals across two remote internships and end-to-end web, backend, and real-time systems.',
  focusStatement: 'Software Engineering • C++ & DSA • Full-Stack & Scalable Systems',
  email: 'jainjinanshi18@gmail.com',
  github: 'https://github.com/Jinanshi9460',
  linkedin: 'https://www.linkedin.com/in/jinanshi-jain-2793a1357',
  resumePath: '/Jinanshi_Resume_SWE_FullStack.pdf',
  availability: 'Available for Opportunities',
  metrics: [
    { value: '3+', label: 'Projects' },
    { value: '2', label: 'Internships' },
    { value: '5+', label: 'Achievements' },
  ],
  heroTechStrip: ['React', 'Node.js', 'FastAPI', 'MongoDB'],
  softSkills: [
    'Time Management',
    'Team Coordination',
    'Conflict Resolution',
    'Positive Attitude',
    'Rapid Prototyping',
    'Collaborative Development',
  ],
};

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: 'languages',
    title: 'Languages',
    items: ['C++', 'Python', 'JavaScript (ES6+)', 'Java'],
    icon: 'code',
  },
  {
    id: 'frontend',
    title: 'Frontend',
    items: ['React.js', 'HTML5', 'CSS3', 'Tailwind CSS', 'Vite'],
    icon: 'layout',
  },
  {
    id: 'backend',
    title: 'Backend',
    items: ['Node.js', 'Express.js', 'FastAPI', 'REST APIs', 'JWT', 'OAuth 2.0', 'Socket.io'],
    icon: 'server',
  },
  {
    id: 'databases',
    title: 'Databases',
    items: ['MongoDB', 'MySQL', 'SQLite', 'SQLAlchemy'],
    icon: 'database',
  },
  {
    id: 'ai-ml',
    title: 'AI / ML',
    items: ['Machine Learning', 'NLP', 'RAG', 'Google Gemini API'],
    icon: 'brain',
  },
  {
    id: 'tools-core',
    title: 'Tools & Core',
    items: ['Git', 'GitHub', 'Streamlit', 'Data Structures & Algorithms', 'Problem Solving'],
    icon: 'wrench',
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'lobby',
    title: 'LOBBy',
    subtitle: 'Multi-Vendor Campus Marketplace',
    category: 'Full-Stack',
    description:
      'Multi-vendor campus marketplace with 4 user roles, Razorpay & COD payments, real-time Socket.io chat and admin panel.',
    highlights: [
      'Built a multi-vendor campus marketplace with 4 user roles (student, vendor, delivery partner, admin) using the MERN stack.',
      'Added Google OAuth login restricted to college emails, role-based JWT authentication, and online & cash-on-delivery payments.',
      'Built secure OTP-based delivery confirmation, real-time chat with Socket.io, Cloudinary image uploads, and admin CSV export.',
    ],
    stack: ['React', 'Node.js', 'Express', 'MongoDB', 'Socket.io', 'Razorpay', 'Cloudinary'],
    githubUrl: 'https://github.com/Jinanshi9460/Lobby',
    metricBadge: '4 Roles · Live Chat',
    accentLabel: 'Campus Marketplace',
  },
  {
    id: 'wastevision',
    title: 'WasteVision',
    subtitle: 'Smart Waste Management Dashboard',
    category: 'IoT',
    description:
      'Smart waste management dashboard with real-time monitoring across 50+ simulated bins and automated collection scheduling.',
    highlights: [
      'Built a real-time dashboard monitoring 50+ simulated smart bins using ESP32 and ultrasonic sensor data.',
      'Automatically schedules collection when a bin reaches 70% full, reducing unnecessary inspection trips by ~40%.',
      'Developed the backend with Node.js, Express, SQLite and JWT authentication, featuring a task workflow and Chart.js analytics.',
    ],
    stack: ['Node.js', 'Express.js', 'SQLite', 'JavaScript', 'JWT', 'Chart.js'],
    githubUrl: 'https://github.com/Jinanshi9460/Waste-Vison',
    metricBadge: '~40% Fewer Trips',
    accentLabel: '50+ Smart Bins',
  },
  {
    id: 'resolveai',
    title: 'ResolveAI',
    subtitle: 'AI Customer Support System',
    category: 'AI/ML',
    description:
      'AI-powered customer support system with Gemini ticket classification, RAG draft replies and SQLite FTS5 search.',
    highlights: [
      'Built an AI support system with Google Gemini that classifies tickets, drafts replies using RAG, and routes them for approval.',
      'Achieved ~97% ticket classification accuracy across 8+ support categories.',
      'Cut response time by ~35% with SQLite FTS5 search; added role-based login, Google OAuth, and live ticket updates in Streamlit.',
    ],
    stack: ['Python', 'FastAPI', 'Streamlit', 'Google Gemini', 'SQLite', 'JWT', 'Google OAuth'],
    githubUrl: 'https://github.com/Jinanshi9460/ResolveAI',
    metricBadge: '97% Accuracy · 35% Faster',
    accentLabel: 'Gemini + RAG',
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: 'codec',
    company: 'Codec Technologies',
    badgeText: 'C',
    badgeVariant: 'codec',
    role: 'Full Stack Web Development Intern',
    period: 'Jul 2025 – Aug 2025',
    location: 'Remote',
    bullets: [
      'Built 3+ full-stack web applications using React, Node.js, Express.js and REST APIs, covering UI, backend and deployment.',
      'Reduced average deployment time by about 30%.',
    ],
  },
  {
    id: 'edunet',
    company: 'Edunet Foundation (AICTE)',
    badgeText: 'edunet',
    badgeVariant: 'edunet',
    role: 'AI & Machine Learning Intern',
    period: 'Jun 2025 – Jul 2025',
    location: 'Remote',
    bullets: [
      'Trained a machine learning model to classify e-waste, including data preprocessing, feature engineering and evaluation.',
      'Reached 89%+ accuracy; the work was adopted under AICTE sustainability guidelines.',
    ],
  },
];

export const ACHIEVEMENT_HIGHLIGHTS: AchievementHighlight[] = [
  {
    id: 'sih',
    title: 'Smart India Hackathon',
    subtitle: 'Krishi Seva – Agri-Tech Solution',
    icon: 'trophy',
  },
  {
    id: 'adobe',
    title: 'Adobe India Hackathon',
    subtitle: 'National Innovation Challenge',
    icon: 'adobe',
  },
  {
    id: 'isro',
    title: 'ISRO Start Programme 2026',
    subtitle: 'Space Science & Technology Training',
    icon: 'isro',
  },
];

export const CERTIFICATIONS: CertificationItem[] = [
  {
    id: 'nptel-ml',
    title: 'Introduction to ML',
    issuer: 'IIT Kharagpur (NPTEL)',
  },
  {
    id: 'iitb-python',
    title: 'Python Spoken Tutorial',
    issuer: 'IIT Bombay',
  },
  {
    id: 'devtown-python',
    title: 'Python Zero to Hero',
    issuer: 'Devtown',
  },
  {
    id: 'forage-genai',
    title: 'GenAI Data Analytics',
    issuer: 'Forage',
  },
  {
    id: 'fsd-intern',
    title: 'Full Stack Developer',
    issuer: 'Intern Certificate',
  },
];

export const EDUCATION_HISTORY: EducationItem[] = [
  {
    id: 'btech',
    degree: 'B.Tech – AI, Machine Learning & Deep Learning',
    institution: 'Teerthanker Mahaveer University, Moradabad',
    period: 'Aug 2023 – Present',
    isCurrent: true,
  },
  {
    id: 'xii',
    degree: 'Intermediate (Class XII)',
    institution: 'SALP Higher Secondary School, Bhawani Mandi, Rajasthan',
    period: 'Jul 2022 – Mar 2023',
  },
  {
    id: 'x',
    degree: 'High School (Class X)',
    institution: 'Gyan Vihar Public School, Bhensoda Mandi, M.P.',
    period: 'Jun 2020 – Jul 2021',
  },
];

export const NAV_ITEMS = [
  { id: 'hero', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'experience', label: 'Experience' },
  { id: 'achievements', label: 'Achievements' },
  { id: 'education', label: 'Education' },
  { id: 'contact', label: 'Contact' },
] as const;

export type SectionId = (typeof NAV_ITEMS)[number]['id'];
