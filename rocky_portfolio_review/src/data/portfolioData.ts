export interface NavItem {
  id: string;
  label: string;
  href: string;
}

export interface ExperienceRole {
  id: string;
  title: string;
  company: string;
  period: string;
  location: string;
  responsibilities?: string[];
  compactSummary?: string;
  isCompact?: boolean;
}

export interface SkillCategory {
  id: string;
  title: string;
  subtitle: string;
  iconName: 'briefcase' | 'compass' | 'cpu' | 'wrench';
  items: string[];
}

export interface ProjectCaseStudy {
  id: string;
  number: string;
  name: string;
  category: string;
  title: string;
  tagline?: string;
  shortDescription: string;
  problemStatement: string;
  solution: string;
  contributions: string[];
  technologies: string[];
  frameworks?: string[];
  brandColors?: { hex: string; label: string }[];
  status: string;
  screenshotCaption: string;
  workflowSteps: string[];
  caseStudyAnchor: string;
}

export interface CredentialItem {
  id: string;
  title: string;
  issuer: string;
  detail?: string;
  date?: string;
  iconName: 'award' | 'sparkles' | 'graduation';
}

export const NAV_ITEMS: NavItem[] = [
  { id: 'home', label: 'Home', href: '#home' },
  { id: 'about', label: 'About', href: '#about' },
  { id: 'experience', label: 'Experience', href: '#experience' },
  { id: 'skills', label: 'Skills', href: '#skills' },
  { id: 'projects', label: 'Projects', href: '#projects' },
  { id: 'certifications', label: 'Certifications', href: '#certifications' },
  { id: 'resume', label: 'Resume', href: '#resume' },
  { id: 'contact', label: 'Contact', href: '#contact' },
];

export const HERO_DATA = {
  name: 'Rakesh G',
  designation: 'Project Management | AI Product Management | Agile Delivery',
  headline: 'Turning Ideas Into Products. Delivering Projects With Purpose.',
  introduction:
    "I'm a project management professional with experience in production operations, quality assurance, team leadership and project delivery. I'm expanding my expertise into product management, Generative AI and Agentic AI, with a focus on building practical, user-centric technology solutions.",
  highlights: [
    'Project Planning & Delivery',
    'Agile & Scrum',
    'Product Strategy & Roadmapping',
    'Generative AI & RAG',
    'AI-powered Applications',
  ],
  illustrationSrc: '/src/assets/images/hero_abstract_workflow_1796648535241.jpg',
  illustrationAlt:
    'Minimalist monochrome architectural illustration representing modular product strategy and interconnected workflow nodes',
};

export const ABOUT_DATA = {
  heading: 'Beyond Project Coordination – Exploring Product Innovation',
  paragraphs: [
    "I hold a Bachelor's degree in Electronics and Instrumentation Engineering and bring professional experience across audio production, quality assurance and project coordination.",
    'My journey has given me an understanding of operational workflows, stakeholder communication, team management, production planning and quality-driven delivery.',
    'At Deluxe Distribution India, I progressed through QA and project coordination responsibilities, eventually leading a morning shift team of 13 members while supporting uninterrupted production and project delivery.',
    'My interest in technology and problem-solving led me towards Agile project management and product management. Through my Product Management with Gen AI & Agentic AI programme at BITSOM, I explored product discovery, user research, product strategy and AI-powered solutions.',
    "Today, I'm focused on combining my project management experience with product thinking and AI capabilities to help build meaningful technology products.",
  ],
  philosophy:
    'Good products solve real problems. Successful projects turn those solutions into reality.',
};

export const EXPERIENCE_ROLES: ExperienceRole[] = [
  {
    id: 'senior-coordinator-project',
    title: 'Senior Coordinator – Project',
    company: 'Deluxe Distribution India Pvt. Ltd.',
    period: 'January 2024 – August 2025',
    location: 'Bangalore, India',
    responsibilities: [
      'Led a morning shift team of 13 members.',
      'Supported uninterrupted production and project delivery.',
      'Managed production planning, scheduling and resource allocation.',
      'Coordinated cross-functional stakeholders.',
      'Monitored project progress, capacity and delivery SLAs.',
      'Supported process improvements and workflow optimisation.',
      'Mentored new team members.',
    ],
  },
  {
    id: 'senior-qa-engineer',
    title: 'Senior QA Engineer',
    company: 'Deluxe Distribution India Pvt. Ltd.',
    period: 'May 2021 – January 2024',
    location: 'Bangalore, India',
    responsibilities: [
      'Managed quality assurance activities across multilingual content workflows.',
      'Performed quality reviews and root-cause investigations.',
      'Maintained 99.5% accuracy in quality assessments.',
      'Supported workflow improvements and quality control.',
      'Worked with more than 30 languages.',
    ],
  },
  {
    id: 'qa-engineer',
    title: 'QA Engineer',
    company: 'Deluxe Distribution India Pvt. Ltd.',
    period: 'June 2019 – April 2021',
    location: 'Bangalore, India',
    responsibilities: [
      'Performed content quality checks and corrections.',
      'Identified defects and ensured compliance with quality requirements.',
      'Collaborated with production teams to resolve quality issues.',
      'Supported consistent delivery within established SLAs.',
    ],
  },
  {
    id: 'audio-engineer-india-ahead',
    title: 'Audio Engineer – Production Coordination',
    company: 'India Ahead News',
    period: 'March 2019 – June 2019',
    location: 'Hyderabad, India',
    compactSummary: 'Broadcast audio engineering and live news production coordination.',
    isCompact: true,
  },
  {
    id: 'audio-editor-tap-next',
    title: 'Audio Editor',
    company: 'Tap Next Studios',
    period: 'January 2018 – March 2019',
    location: 'Hyderabad, India',
    compactSummary: 'Studio audio editing and post-production workflows.',
    isCompact: true,
  },
  {
    id: 'freelance-audio-engineer',
    title: 'Freelance Audio Engineer',
    company: 'Independent',
    period: 'June 2013 – January 2018',
    location: 'Chennai, India',
    compactSummary: 'Independent audio engineering assignments.',
    isCompact: true,
  },
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: 'project-management',
    title: 'Project Management',
    subtitle: 'Operational planning, delivery governance, and quality control',
    iconName: 'briefcase',
    items: [
      'Project Planning',
      'Production Scheduling',
      'Resource Allocation',
      'Capacity Planning',
      'Risk Management',
      'Stakeholder Management',
      'Process Improvement',
      'Quality Control',
    ],
  },
  {
    id: 'product-management',
    title: 'Product Management',
    subtitle: 'Discovery, strategic frameworks, prioritisation, and roadmapping',
    iconName: 'compass',
    items: [
      'Product Discovery',
      'User Research',
      'Customer Personas',
      'Value Proposition Canvas',
      'Lean Canvas',
      'Product Requirements Documents',
      'Product Roadmaps',
      'MVP Planning',
      'MoSCoW Prioritisation',
      'Product Strategy',
    ],
  },
  {
    id: 'ai-technology',
    title: 'AI and Technology',
    subtitle: 'Applied Generative AI, retrieval pipelines, and evaluation',
    iconName: 'cpu',
    items: [
      'Generative AI',
      'Large Language Models',
      'Prompt Engineering',
      'Retrieval-Augmented Generation',
      'Embeddings',
      'Vector Databases',
      'AI Agents',
      'Agentic AI',
      'Model Evaluation',
    ],
  },
  {
    id: 'tools',
    title: 'Tools',
    subtitle: 'Delivery tracking, analytics, design, and workflow automation',
    iconName: 'wrench',
    items: [
      'Jira',
      'Confluence',
      'Microsoft Excel',
      'Power BI',
      'Microsoft Project',
      'SharePoint',
      'Slack',
      'Microsoft Teams',
      'Media Pulse',
      'Figma',
      'Lovable',
      'n8n',
      'Make',
      'AI Tools',
      'Google Gemini',
    ],
  },
];

export const PROJECTS: ProjectCaseStudy[] = [
  {
    id: 'travelbud',
    number: 'Project 01',
    name: 'TravelBud',
    category: 'Product Management Capstone',
    title: 'AI-Powered Travel Planning Platform',
    tagline: 'Plan Smarter, Travel Better',
    shortDescription:
      'TravelBud is a product concept designed to simplify travel planning by bringing itinerary planning, price comparison, budgeting and travel assistance into a unified experience.',
    problemStatement:
      'Travellers often rely on multiple applications to research destinations, compare prices, plan itineraries and manage bookings.',
    solution:
      'A unified AI-assisted travel planning experience that consolidates discovery, itinerary structuring, budgeting, and contextual travel assistance in one workspace.',
    contributions: [
      'Competitor analysis',
      'Customer review research',
      'Pain-point identification',
      'Customer personas',
      'Value Proposition Canvas',
      'Lean Canvas',
      'Product strategy',
      'MVP definition',
      'Feature prioritisation',
      'Product roadmap',
      'AI agent architecture exploration',
    ],
    frameworks: ['STP', '7Ms', 'Lean Canvas', 'VPC', 'PRD', 'MoSCoW', 'Scrum'],
    technologies: ['Lovable', 'Make', 'Google Gemini (workflow exploration)'],
    brandColors: [
      { hex: '#0070C0', label: 'Primary Brand Blue (Concept Reference)' },
      { hex: '#ED7D31', label: 'Accent Orange (Concept Reference)' },
    ],
    status: 'Product capstone and prototype exploration.',
    screenshotCaption:
      'Space reserved for TravelBud capstone artifacts, wireframes, and prototype screenshots.',
    workflowSteps: [
      'User Discovery & Pain Points',
      'Personas & VPC / Lean Canvas',
      'MVP Scope & MoSCoW',
      'Unified AI Itinerary Architecture',
    ],
    caseStudyAnchor: 'case-study-travelbud',
  },
  {
    id: 'rocky-ai',
    number: 'Project 02',
    name: 'Rocky AI',
    category: 'Personal AI Project',
    title: 'RAG-Powered Personal Knowledge Assistant',
    shortDescription:
      'Rocky AI is a personal knowledge assistant designed to retrieve information from structured professional documents and provide contextual answers through a conversational interface.',
    problemStatement:
      'Structured professional notes, project documentation, and domain references are often spread across files, making fast, accurate, source-grounded lookup difficult.',
    solution:
      'A Retrieval-Augmented Generation (RAG) architecture that ingests structured documents, indexes semantic embeddings in a vector database, and generates context-aware responses with source citations.',
    contributions: [
      'Document ingestion',
      'Text extraction',
      'Document chunking',
      'Embedding generation',
      'Vector database',
      'Semantic retrieval',
      'Context-aware response generation',
      'Source citations',
      'Retrieval and answer evaluation',
    ],
    technologies: ['Supabase', 'PostgreSQL', 'pgvector', 'Gemini API', 'Embeddings', 'RAG'],
    status: 'In development (not publicly deployed or production-ready).',
    screenshotCaption:
      'Space reserved for Rocky AI development screenshots and RAG evaluation snapshots once completed.',
    workflowSteps: [
      'Document Ingestion & Extraction',
      'Chunking & Embeddings',
      'pgvector Semantic Retrieval',
      'Grounded Response & Citations',
    ],
    caseStudyAnchor: 'case-study-rocky-ai',
  },
  {
    id: 'multilingual-qa-operations',
    number: 'Project 03',
    name: 'Multilingual Delivery & QA Operations',
    category: 'Operational Delivery Case Study',
    title: 'High-Accuracy Multilingual QA & Shift Production Delivery',
    shortDescription:
      'Operational leadership and quality governance across 30+ language content workflows at Deluxe Distribution India Pvt. Ltd., supporting uninterrupted shift production and SLA compliance.',
    problemStatement:
      'High-volume multilingual media workflows across more than 30 languages require strict quality compliance, rapid root-cause resolution, and disciplined capacity planning across shifts to protect delivery SLAs.',
    solution:
      'Coordinated morning shift production scheduling, resource allocation, structured quality reviews, and cross-functional stakeholder alignment to maintain uninterrupted delivery and high assessment accuracy.',
    contributions: [
      'Led a morning shift team of 13 members supporting uninterrupted production and project delivery',
      'Managed production planning, scheduling and resource allocation',
      'Monitored project progress, capacity and delivery SLAs',
      'Maintained 99.5% accuracy in quality assessments across multilingual workflows',
      'Performed quality reviews and root-cause investigations across more than 30 languages',
      'Supported process improvements, workflow optimisation, and mentoring of new team members',
    ],
    technologies: ['Media Pulse', 'Jira', 'Confluence', 'Microsoft Excel', 'Power BI', 'SharePoint'],
    status: 'Completed operational tenure (June 2019 – August 2025).',
    screenshotCaption:
      'Space reserved for sanitized operational workflow diagrams or approved portfolio artifacts.',
    workflowSteps: [
      'Production & Capacity Planning',
      '30+ Language QA Execution',
      'Root-Cause Quality Reviews',
      '99.5% Accuracy & SLA Delivery',
    ],
    caseStudyAnchor: 'case-study-multilingual-qa-operations',
  },
];

export const CERTIFICATIONS_AND_EDUCATION: CredentialItem[] = [
  {
    id: 'csm',
    title: 'Certified ScrumMaster (CSM)',
    issuer: 'Scrum Alliance',
    detail: 'Agile delivery, Scrum framework, servant leadership, and iterative sprint execution.',
    iconName: 'award',
  },
  {
    id: 'bitsom-ai-pm',
    title: 'Product Management with Gen AI & Agentic AI',
    issuer: 'BITSOM',
    date: 'July 2026',
    detail: 'Product discovery, user research, strategy, Generative AI systems, and Agentic AI workflows.',
    iconName: 'sparkles',
  },
  {
    id: 'be-eie',
    title: 'Bachelor of Engineering',
    issuer: 'Karpagam College of Engineering',
    date: '2012',
    detail: 'Electronics and Instrumentation Engineering.',
    iconName: 'graduation',
  },
];

export const RESUME_DATA = {
  heading: 'Want to Know More About My Professional Journey?',
  description:
    'Explore my professional experience, achievements, skills and qualifications in detail.',
  pdfPath: '/Rakesh_Gopal_Resume.pdf',
  pdfFileName: 'Rakesh_Gopal_Resume.pdf',
  lastUpdated: 'December 2026',
};

/** Public professional contact details supplied by the portfolio owner. */
export const CONTACT_DATA = {
  heading: "Let's Connect",
  description:
    "I'm interested in opportunities involving project management, product management and AI-powered solutions.",
  email: 'rakeshragu18@gmail.com',
  phone: '9944569092',
  phoneLabel: '+91 99445 69092',
  linkedinUrl: 'https://www.linkedin.com/in/rakeshragu18/',
  linkedinLabel: 'linkedin.com/in/rakeshragu18',
  githubUrl: 'https://github.com/rakeshragu18',
  githubLabel: 'github.com/rakeshragu18',
};
