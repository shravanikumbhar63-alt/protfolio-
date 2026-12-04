export interface SkillItem {
  name: string;
  stage: 'Core' | 'Practicing' | 'Learning';
}

export interface SkillGroup {
  id: string;
  title: string;
  summary: string;
  items: SkillItem[];
}

export interface ProjectItem {
  id: string;
  title: string;
  category: string;
  filterKey: 'ai-fullstack' | 'edtech' | 'ecommerce' | 'platform';
  status: string;
  isLiveDeployed: boolean;
  description: string;
  architectureNote: string;
  image: string;
  technologies: string[];
  features: string[];
  githubUrl: string;
  liveDemoUrl: string;
}

export interface ServiceItem {
  number: string;
  title: string;
  description: string;
  deliverables: string[];
}

export interface ProcessStep {
  step: string;
  title: string;
  description: string;
}

export interface TimelineEntry {
  period: string;
  title: string;
  organization: string;
  description: string;
  highlights: string[];
}

/**
 * Editable portfolio links & contact configuration.
 * Update these placeholders with your final public profile URLs or hosted resume PDF.
 */
export const EDITABLE_LINKS = {
  // Default points to the built-in generated PDF endpoint (/api/resume).
  // Replace with an external PDF link (e.g. '/resume.pdf' or Google Drive direct link) anytime.
  resumeUrl: '/api/resume',
  resumeFileName: 'Shravani_Prakash_Kumbhar_Resume.pdf',

  email: 'shravanikumbhar63@gmail.com',
  linkedin: {
    display: 'linkedin.com/in/shravani-kumbhar-0b9a8a421',
    url: 'https://www.linkedin.com/in/shravani-kumbhar-0b9a8a421',
    isPlaceholder: false,
  },
  github: {
    display: 'github.com/shravanikumbhar63-alt',
    url: 'https://github.com/shravanikumbhar63-alt',
    isPlaceholder: false,
  },
  whatsapp: {
    display: '+91 95612 69502',
    url: 'https://wa.me/919561269502',
    isPlaceholder: false,
  },
};

export const PROFILE = {
  name: 'Shravani Prakash Kumbhar',
  shortName: 'Shravani Kumbhar',
  title: 'Aspiring AI Engineer | Full-Stack Developer | Computer Science Student',
  location: 'Maharashtra, India',
  education: 'Diploma in Computer Science, 3rd Year',
  college: 'Karmaveer Bhaurao Patil Polytechnic, Satara',
  internship: '3-Month Internship at Squirrel InfoTech, Satara',
  introduction:
    "Hi, I'm Shravani Prakash Kumbhar, a passionate Computer Science student and aspiring AI Engineer. I love transforming ideas into intelligent, innovative, and user-friendly digital experiences. With hands-on experience in web development and AI tools, I aim to build impactful technology solutions that help businesses and people grow.",
  heroRoles: [
    'AI Engineer in Progress',
    'Full-Stack Developer',
    'Technology Enthusiast',
    'Creative Problem Solver',
  ],
  careerInterests: [
    'Artificial Intelligence',
    'Full-Stack Web Development',
    'Software Engineering',
    'AI-powered applications',
    'Business automation',
    'Innovative digital solutions',
  ],
};

export const TIMELINE_ENTRIES: TimelineEntry[] = [
  {
    period: '2024 – Present · 3rd Year',
    title: 'Diploma in Computer Science',
    organization: 'Karmaveer Bhaurao Patil Polytechnic, Satara',
    description:
      'Building a strong foundation in programming languages, data structures, databases, and software engineering principles.',
    highlights: ['C, C++, Java & Python', 'Relational Databases & MySQL', 'Software Engineering Fundamentals'],
  },
  {
    period: '3-Month Internship',
    title: 'Web Development Intern',
    organization: 'Squirrel InfoTech, Satara',
    description:
      'During my internship at Squirrel InfoTech, I gained practical experience in web development and AI tools. I started with no web development experience and gradually learned how to create modern, animated websites while building confidence and professional communication skills.',
    highlights: [
      'Modern & Animated Web Interfaces',
      'Hands-On AI Tools Exploration',
      'Frontend Architecture & Client Communication',
    ],
  },
  {
    period: 'Ongoing · Independent Builds',
    title: 'AI & Full-Stack Product Prototyping',
    organization: 'Personal & Concept Projects',
    description:
      'Designing and engineering real-world prototypes such as FlowPilot and CodeCraft alongside digital business concepts for Indian enterprises.',
    highlights: [
      'React, TypeScript & Tailwind CSS',
      'Node.js, Express.js & MySQL APIs',
      'Practical AI API Integrations',
    ],
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: 'languages',
    title: 'Programming Languages',
    summary: 'Core academic and practical languages used for problem solving, backend logic, and scripting.',
    items: [
      { name: 'C', stage: 'Core' },
      { name: 'C++', stage: 'Core' },
      { name: 'Java', stage: 'Core' },
      { name: 'Python', stage: 'Practicing' },
    ],
  },
  {
    id: 'frontend',
    title: 'Frontend Development',
    summary: 'Modern component architectures, responsive layouts, and interactive user interfaces.',
    items: [
      { name: 'HTML', stage: 'Core' },
      { name: 'CSS', stage: 'Core' },
      { name: 'JavaScript', stage: 'Practicing' },
      { name: 'React', stage: 'Practicing' },
      { name: 'TypeScript', stage: 'Practicing' },
      { name: 'Tailwind CSS', stage: 'Practicing' },
    ],
  },
  {
    id: 'backend',
    title: 'Backend Development',
    summary: 'Server-side API design, request validation, and relational database integration.',
    items: [
      { name: 'Node.js', stage: 'Practicing' },
      { name: 'Express.js', stage: 'Practicing' },
      { name: 'MySQL', stage: 'Core' },
    ],
  },
  {
    id: 'ai-tools',
    title: 'AI & Developer Tools',
    summary: 'Practical AI workflows, third-party APIs, and essential version control tooling.',
    items: [
      { name: 'AI Tools', stage: 'Practicing' },
      { name: 'AI Integration', stage: 'Practicing' },
      { name: 'API Integration', stage: 'Practicing' },
      { name: 'VS Code', stage: 'Core' },
      { name: 'Git and GitHub', stage: 'Learning' },
    ],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'flowpilot',
    title: 'FlowPilot',
    category: 'AI & Full-Stack Development',
    filterKey: 'ai-fullstack',
    status: 'Active Development · Prototype',
    isLiveDeployed: false,
    description:
      'FlowPilot is an AI-powered business process automation platform designed to help businesses automate repetitive tasks, manage workflows, and improve productivity.',
    architectureNote:
      'Currently in active prototype development. Core React + TypeScript workflow builder UI and Express/MySQL API schema are being built and tested locally.',
    image: '/src/assets/images/project_flowpilot_1796361154424.jpg',
    technologies: ['React', 'TypeScript', 'Tailwind CSS', 'Node.js', 'Express.js', 'MySQL', 'AI APIs'],
    features: [
      'Visual workflow automation',
      'Intelligent AI integration',
      'Business process management',
      'Workflow execution tracking',
    ],
    // Replace with the exact repository path (e.g. '/flowpilot') once published
    githubUrl: 'https://github.com/shravanikumbhar63-alt',
    liveDemoUrl: '',
  },
  {
    id: 'codecraft',
    title: 'CodeCraft',
    category: 'Educational Technology',
    filterKey: 'edtech',
    status: 'In Development · Core Modules',
    isLiveDeployed: false,
    description:
      'CodeCraft is a web-based computer learning platform that helps students learn Programming, Web Development, Android Development, and Artificial Intelligence through structured roadmaps and learning resources.',
    architectureNote:
      'Currently in active development. Structured roadmap modules, curated learning resources, and the AI Doubt Solver integration are being engineered.',
    image: '/src/assets/images/project_codecraft_1796361155120.jpg',
    technologies: ['React', 'TypeScript', 'MySQL', 'Node.js', 'AI Integration'],
    features: [
      'Learning roadmaps',
      'Programming resources & notes',
      'YouTube learning links',
      'Interview questions & progress tracking',
      'AI Doubt Solver',
    ],
    githubUrl: 'https://github.com/shravanikumbhar63-alt',
    liveDemoUrl: '',
  },
  {
    id: 'priya-foods',
    title: 'Priya Foods',
    category: 'E-commerce Web Development',
    filterKey: 'ecommerce',
    status: 'Concept & UI Design',
    isLiveDeployed: false,
    description:
      'A digital business website concept for Priya Foods, designed to showcase traditional Indian food products and provide an online shopping experience.',
    architectureNote:
      'Designed as an e-commerce storefront concept focusing on clean product storytelling, traditional food catalog browsing, and customer-friendly checkout flows.',
    image: '/src/assets/images/project_priya_foods_1796361155944.jpg',
    technologies: ['React', 'TypeScript', 'Tailwind CSS', 'Responsive UI'],
    features: [
      'Product catalog',
      'Product details',
      'Customer-friendly design',
      'E-commerce functionality',
    ],
    githubUrl: 'https://github.com/shravanikumbhar63-alt',
    liveDemoUrl: '',
  },
  {
    id: 'nfc-google-review',
    title: 'NFC Google Review Platform',
    category: 'Web Platform',
    filterKey: 'platform',
    status: 'Concept · System Design',
    isLiveDeployed: false,
    description:
      'A platform concept designed to connect NFC review cards and QR codes with Google review pages, making it easier for businesses to collect customer feedback.',
    architectureNote:
      'Planned platform architecture connecting physical NFC tap cards and dynamic QR redirects to a lightweight business review link management dashboard.',
    image: '/src/assets/images/project_nfc_review_1796361155271.jpg',
    technologies: ['React', 'TypeScript', 'Node.js', 'QR & NFC Routing'],
    features: [
      'NFC card connection',
      'QR code integration',
      'Google review redirection',
      'Business management dashboard',
    ],
    githubUrl: 'https://github.com/shravanikumbhar63-alt',
    liveDemoUrl: '',
  },
];

export const SERVICES: ServiceItem[] = [
  {
    number: '01.',
    title: 'Website Development',
    description: 'Clean, modern websites built from the ground up for individuals, startups, and local businesses.',
    deliverables: ['Custom layout & clean code', 'SEO-ready structure'],
  },
  {
    number: '02.',
    title: 'Responsive Business Websites',
    description: 'Mobile-first company websites designed to build trust and convert visitors across every screen size.',
    deliverables: ['Mobile & desktop parity', 'Fast page loading'],
  },
  {
    number: '03.',
    title: 'Frontend Development',
    description: 'Interactive React and TypeScript interfaces with smooth Framer Motion animations and Tailwind styling.',
    deliverables: ['Modular components', 'Accessible UI controls'],
  },
  {
    number: '04.',
    title: 'AI Integration',
    description: 'Connecting practical AI APIs into existing web tools for smart summaries, doubt solving, and assistance.',
    deliverables: ['Server-side API routing', 'Structured AI outputs'],
  },
  {
    number: '05.',
    title: 'AI-powered Web Applications',
    description: 'Full-stack React, Node.js, and MySQL applications combining intuitive interfaces with intelligent features.',
    deliverables: ['End-to-end architecture', 'Database persistence'],
  },
  {
    number: '06.',
    title: 'E-commerce Website Development',
    description: 'Clean product catalogs, detail views, and customer-friendly storefronts tailored for growing brands.',
    deliverables: ['Product showcase grids', 'Smooth browsing flows'],
  },
  {
    number: '07.',
    title: 'Website UI Design',
    description: 'Thoughtful dark and light interface designs focused on clarity, typography, and memorable brand presentation.',
    deliverables: ['Structured visual hierarchy', 'Interactive prototypes'],
  },
  {
    number: '08.',
    title: 'Business Automation Solutions',
    description: 'Custom workflow tools and form-to-database automations that reduce repetitive manual work for teams.',
    deliverables: ['Workflow mapping', 'API & webhook automation'],
  },
];

export const WORK_PROCESS: ProcessStep[] = [
  {
    step: '01',
    title: 'Understand Client Requirements',
    description: 'Listen closely to your goals, target audience, and business workflow before writing a single line of code.',
  },
  {
    step: '02',
    title: 'Plan the Solution',
    description: 'Map out the architecture, tech stack, database structure, and realistic milestones for delivery.',
  },
  {
    step: '03',
    title: 'Design the User Interface',
    description: 'Craft clean, responsive, and intuitive screens focused on readability, visual hierarchy, and usability.',
  },
  {
    step: '04',
    title: 'Develop and Test',
    description: 'Build modular frontend and backend features with strict input validation, responsiveness, and edge-case checks.',
  },
  {
    step: '05',
    title: 'Deliver and Improve',
    description: 'Launch cleanly, gather feedback, and refine details so the solution grows alongside your business.',
  },
];
