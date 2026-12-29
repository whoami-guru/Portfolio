export interface EducationItem {
  period: string;
  degree: string;
  branch?: string;
  institution: string;
  scoreLabel: string;
  scoreValue: string;
  summary: string;
}

export type SkillCategory = 'All' | 'Programming' | 'Web & Databases' | 'Tools & Systems' | 'Hardware & Office';

export interface SkillItem {
  name: string;
  category: Exclude<SkillCategory, 'All'>;
  note: string;
  iconKey:
    | 'code'
    | 'terminal'
    | 'globe'
    | 'palette'
    | 'database'
    | 'git'
    | 'cpu'
    | 'image'
    | 'file-text'
    | 'table'
    | 'presentation'
    | 'monitor';
}

export type ProjectCategory = 'All' | 'Web' | 'AI';

export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  category: Exclude<ProjectCategory, 'All'>;
  language: string;
  description: string;
  highlights: string[];
  liveUrl?: string;
  githubUrl: string;
  visualType: 'codeviz' | 'promptlab' | 'handbook' | 'portfolio';
}

export type CertificateCategory = 'All' | 'Programming' | 'AI' | 'Data';

export interface CertificateItem {
  id: string;
  title: string;
  issuer: string;
  category: Exclude<CertificateCategory, 'All'>;
  period: string;
  credentialNote: string;
  scoreText: string;
  pdfPath: string;
  verifyUrl?: string;
  details: string[];
}

export const PROFILE = {
  name: 'Guruprasath R S',
  shortName: 'Guruprasath',
  roleLine: 'Computer Science & Engineering Student | Software, Web & AI',
  heroSummary:
    'I am a B.E. Computer Science and Engineering student at Sethu Institute of Technology. I enjoy building simple, useful software, websites, and AI tools while learning something new every day.',
  photoUrl: '/assets/aistudio/Profile_1e8338f3.png',
  faviconUrl: '/assets/aistudio/icon_88fb16ff.png',
  resumePdfUrl: '/Guruprasath_R_S_Resume.pdf',
  location: 'Madurai, Tamil Nadu, India',
  email: 'guruprasathsg74@gmail.com',
  phoneDisplay: '+91 9042459325',
  whatsappNumber: '919042459325',
  whatsappLink:
    'https://wa.me/919042459325?text=Hi%20Guruprasath%2C%20I%20saw%20your%20portfolio%20and%20would%20like%20to%20connect%20with%20you.',
  hireWhatsappLink:
    'https://wa.me/919042459325?text=Hello%20Guruprasath%2C%20I%20would%20like%20to%20discuss%20a%20project%20or%20internship%20opportunity%20with%20you.',
  githubUrl: 'https://github.com/whoami-guru',
  githubHandle: 'github.com/whoami-guru',
  linkedinUrl: 'https://www.linkedin.com/in/guruprasath-r-s-595a0b3a8/',
  linkedinHandle: 'linkedin.com/in/guruprasath-r-s-595a0b3a8',
  connectCopy:
    "I'm active on LinkedIn — connect with me there to talk about software development, AI projects, coding, or internship opportunities.",
  aboutParagraphs: [
    "Hi, I'm Guruprasath R S, a Computer Science and Engineering student at Sethu Institute of Technology (2025 – 2029).",
    'I like understanding how computers and software work from the inside out. I learn best by building small real-world projects using C, C++, Python, Java, JavaScript, and web technologies.',
    'Recently, I completed a Generative AI virtual internship where I built a Prompt Engineering Lab and a Document Q&A Chatbot using RAG. I also enjoy exploring databases like MySQL and MongoDB, Linux systems, and boards like Arduino and Raspberry Pi Pico.',
    'My goal is to become a skilled software engineer who writes clean code and builds helpful products that solve everyday problems.',
  ],
  exploringAreas: [
    'Software Development',
    'Generative AI & RAG',
    'Full-Stack Web',
    'Data Analytics',
    'Databases & SQL',
    'Embedded Prototyping',
  ],
};

export const EDUCATION: EducationItem[] = [
  {
    period: '2025 – 2029',
    degree: 'Bachelor of Engineering (B.E.)',
    branch: 'Computer Science and Engineering',
    institution: 'Sethu Institute of Technology',
    scoreLabel: 'CGPA',
    scoreValue: '9.23',
    summary: 'Focused on programming fundamentals, data structures, databases, web development, and practical AI projects.',
  },
  {
    period: '2023 – 2025',
    degree: 'HSC (Higher Secondary)',
    institution: 'Setupati Higher Secondary School',
    scoreLabel: 'Score',
    scoreValue: '85.33%',
    summary: 'Completed higher secondary education with strong interest in mathematics, logic, and computer science.',
  },
  {
    period: '2022 – 2023',
    degree: 'SSLC (Secondary School)',
    institution: 'Govt High School Ayyanpapakudi',
    scoreLabel: 'Score',
    scoreValue: '91.6%',
    summary: 'Built a strong academic foundation with consistent high performance across core subjects.',
  },
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  'All',
  'Programming',
  'Web & Databases',
  'Tools & Systems',
  'Hardware & Office',
];

export const SKILLS: SkillItem[] = [
  // Programming
  { name: 'C & C++', category: 'Programming', note: 'Core programming & OOP', iconKey: 'code' },
  { name: 'Python', category: 'Programming', note: 'Data analysis & AI apps', iconKey: 'terminal' },
  { name: 'Java', category: 'Programming', note: 'Object-oriented coding', iconKey: 'code' },
  { name: 'JavaScript', category: 'Programming', note: 'Interactive web logic', iconKey: 'code' },

  // Web & Databases
  { name: 'HTML5', category: 'Web & Databases', note: 'Clean page structure', iconKey: 'globe' },
  { name: 'CSS3', category: 'Web & Databases', note: 'Responsive layouts & styling', iconKey: 'palette' },
  { name: 'MySQL', category: 'Web & Databases', note: 'Relational databases', iconKey: 'database' },
  { name: 'MongoDB', category: 'Web & Databases', note: 'NoSQL document storage', iconKey: 'database' },

  // Tools & Systems
  { name: 'Git', category: 'Tools & Systems', note: 'Version control & GitHub', iconKey: 'git' },
  { name: 'Linux', category: 'Tools & Systems', note: 'Command line & workflows', iconKey: 'terminal' },
  { name: 'Windows', category: 'Tools & Systems', note: 'Desktop environment', iconKey: 'monitor' },
  { name: 'Photoshop', category: 'Tools & Systems', note: 'Visual editing & graphics', iconKey: 'image' },

  // Hardware & Office
  { name: 'Arduino', category: 'Hardware & Office', note: 'Microcontroller projects', iconKey: 'cpu' },
  { name: 'Raspberry Pi Pico', category: 'Hardware & Office', note: 'Tiny board prototyping', iconKey: 'cpu' },
  { name: 'Word', category: 'Hardware & Office', note: 'Reports & documentation', iconKey: 'file-text' },
  { name: 'Excel', category: 'Hardware & Office', note: 'Sheets & data tracking', iconKey: 'table' },
  { name: 'PowerPoint', category: 'Hardware & Office', note: 'Clear slide decks', iconKey: 'presentation' },
];

export const PROJECT_CATEGORIES: ProjectCategory[] = ['All', 'Web', 'AI'];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'codeviz',
    title: 'CodeViz - Code Visualizer',
    subtitle: 'Interactive Learning Tool',
    category: 'Web',
    language: 'TypeScript',
    description:
      'A web app that helps students see how code runs step by step. It makes loops, variables, and programming logic simple to understand visually.',
    highlights: ['Live web demo', 'Visual code flow', 'Built with TypeScript'],
    liveUrl: 'https://codeviz.ai.studio/',
    githubUrl: 'https://github.com/Guru-Madurai/CodeViz.git',
    visualType: 'codeviz',
  },
  {
    id: 'prompt-lab',
    title: 'Prompt-lab',
    subtitle: 'Prompt Engineering Workspace',
    category: 'AI',
    language: 'Python',
    description:
      'A hands-on lab for writing, testing, and improving prompts given to AI models so they return clear, accurate, and useful responses.',
    highlights: ['EdVyro Task 1 · 85/100', 'Prompt testing', 'Python scripts'],
    githubUrl: 'https://github.com/whoami-guru/prompt-lab.git',
    visualType: 'promptlab',
  },
  {
    id: 'handbook-bot',
    title: 'Handbook-bot',
    subtitle: 'Document Q&A Chatbot with RAG',
    category: 'AI',
    language: 'Python',
    description:
      'A smart chatbot that reads handbook documents and answers user questions clearly using Retrieval-Augmented Generation (RAG).',
    highlights: ['EdVyro Task 2 · 95/100 (Grade A)', 'Document Q&A', 'RAG pipeline'],
    githubUrl: 'https://github.com/whoami-guru/handbook-bot.git',
    visualType: 'handbook',
  },
  {
    id: 'portfolio-v1',
    title: 'Portfolio Website',
    subtitle: 'My First Personal Website',
    category: 'Web',
    language: 'HTML5 & CSS3',
    description:
      'My very first personal website built from scratch using HTML5 and CSS3 to share my profile, skills, and beginner web projects.',
    highlights: ['Clean static site', 'Mobile-friendly', 'HTML5 & CSS3'],
    githubUrl: 'https://github.com/whoami-guru/My_First_WebSite.git',
    visualType: 'portfolio',
  },
];

export const CERTIFICATE_CATEGORIES: CertificateCategory[] = ['All', 'Programming', 'AI', 'Data'];

export const CERTIFICATES: CertificateItem[] = [
  {
    id: 'nptel-data-python',
    title: 'Data Analytics with Python',
    issuer: 'NPTEL · IIT Roorkee',
    category: 'Data',
    period: 'Jan – Apr 2026',
    credentialNote: '12-Week Course · 4 Credits',
    scoreText: 'Score: 55%',
    pdfPath: '/assets/aistudio/NPTEL_DATA_PYTHON_a72a992c.pdf',
    details: [
      'Funded by MoE, Govt. of India (Swayam / Skill India)',
      'Online Assignments: 20.94 / 25 · Proctored Exam: 34.37 / 75',
      'Roll No: NPTEL26CS86S660100857',
    ],
  },
  {
    id: 'infosys-java',
    title: 'Java Programming',
    issuer: 'Infosys Springboard',
    category: 'Programming',
    period: 'December 2026',
    credentialNote: 'Course Completion Certificate',
    scoreText: 'Introduction to Java',
    pdfPath: '/assets/aistudio/Intro_Java_e7603c39.pdf',
    verifyUrl: 'https://verify.onwingspan.com',
    details: [
      'Completed on December 1, 2026 (Issued December 2, 2026)',
      'Covers core Java syntax, OOP concepts, and problem solving',
      'Verified via Infosys Springboard (OnWingspan)',
    ],
  },
  {
    id: 'nptel-modern-cpp',
    title: 'Programming in Modern C++',
    issuer: 'NPTEL · IIT Kharagpur',
    category: 'Programming',
    period: 'Jul – Oct 2026',
    credentialNote: 'Elite · 12-Week Course · 4 Credits',
    scoreText: 'Elite · 67%',
    pdfPath: '/assets/aistudio/Modern_C___374cca16.pdf',
    details: [
      'Elite certification awarded by IIT Kharagpur / NPTEL',
      'Online Assignments: 23.91 / 25 · Proctored Exam: 42.75 / 75',
      'Roll No: NPTEL26CS159S959500287',
    ],
  },
  {
    id: 'edvyro-genai',
    title: 'Generative AI Internship',
    issuer: 'EdVyro',
    category: 'AI',
    period: '20 Dec – 27 Dec 2026',
    credentialNote: '3-Task Virtual Internship · MSME Registered',
    scoreText: 'Top Task: 95/100 (A)',
    pdfPath: '/assets/aistudio/EdVyro-Certificate-Generative-AI-EDV-DEC26TODEC26-1541_e5c73f94.pdf',
    verifyUrl: 'https://edvyro.in/index.html?verify=EDV-DEC26TODEC26-1541',
    details: [
      'Task 1: Prompt Engineering Lab — Grade B (85/100)',
      'Task 2: Document Q&A Chatbot with RAG — Grade A (95/100)',
      'Credential ID: EDV-DEC26TODEC26-1541',
    ],
  },
];

export const NAV_ITEMS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'education', label: 'Education' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'certificates', label: 'Certificates' },
  { id: 'contact', label: 'Contact' },
] as const;
