export interface CareerJob {
  id: string;
  slug: string;
  title: string;
  category: 'Engineering' | 'Design' | 'Business' | 'Security' | 'Data & AI';
  technologies: string;
  location: string;
  experience: string;
  employmentType?: string;
  featured?: boolean;
  postedDate?: string;
  description?: string;
  jobCode?: string;
  workMode?: string;
  education?: string;
  aboutRole?: string;
  eligibility?: string[];
  responsibilities?: string[];
  skills?: string[];
}

export const careerCategories = [
  'All',
  'Engineering',
  'Design',
  'Business',
  'Security',
  'Data & AI'
] as const;

export type CareerCategory = (typeof careerCategories)[number];

export const careerJobsData: CareerJob[] = [
  {
    id: 'frontend-dev',
    slug: 'frontend-developer',
    title: 'Frontend Developer',
    category: 'Engineering',
    technologies: 'React · TypeScript · Tailwind CSS',
    location: 'Visakhapatnam / Hybrid',
    experience: '1 – 3 Years',
    employmentType: 'Full-Time',
    featured: true,
    postedDate: 'Recently Added',
    jobCode: 'SHM-ENG-01',
    workMode: 'Hybrid (3 days on-site / 2 days remote)',
    education: 'B.Tech / B.E. / MCA in Computer Science, IT, or equivalent',
    description: 'Build high-performance, accessible enterprise web applications using modern React, TypeScript, and responsive CSS architectures.',
    aboutRole: 'As a Frontend Developer at SHM Technologies, you will architect, build, and maintain responsive, accessible, and high-performance user interfaces for our enterprise web platforms and client solutions. You will collaborate closely with UI/UX designers, backend engineers, and product stakeholders to transform design specifications into seamless, production-ready web applications.',
    eligibility: [
      'B.Tech / B.E. / MCA in Computer Science, IT, or related engineering discipline',
      '1 – 3 years of hands-on experience in modern frontend web development',
      'Strong proficiency in JavaScript (ES6+), TypeScript, HTML5, and responsive CSS',
      'Solid understanding of component lifecycle, state management, and REST API integration',
      'Familiarity with version control (Git) and modern frontend build tools (Vite, Webpack)'
    ],
    responsibilities: [
      'Develop interactive, modular, and maintainable user interfaces using React, TypeScript, and Tailwind CSS.',
      'Collaborate with product designers to implement pixel-accurate, accessible (WCAG-compliant) web designs.',
      'Optimize web applications for maximum speed, scalability, cross-browser compatibility, and responsiveness.',
      'Integrate backend RESTful APIs and real-time data streams with robust error handling.',
      'Participate in peer code reviews, frontend automated testing, and continuous quality audits.'
    ],
    skills: ['React.js', 'TypeScript', 'Tailwind CSS', 'JavaScript (ES6+)', 'REST APIs', 'HTML5 & CSS3', 'Git & GitHub', 'Responsive Design', 'Vite & Webpack', 'UI Performance']
  },
  {
    id: 'backend-dev',
    slug: 'backend-developer',
    title: 'Backend Developer',
    category: 'Engineering',
    technologies: 'Node.js · Express.js · MySQL',
    location: 'Visakhapatnam / Hybrid',
    experience: '1 – 3 Years',
    employmentType: 'Full-Time',
    featured: true,
    postedDate: 'Recently Added',
    jobCode: 'SHM-ENG-02',
    workMode: 'Hybrid (3 days on-site / 2 days remote)',
    education: 'B.Tech / B.E. / MCA in Computer Science, IT, or equivalent',
    description: 'Design and implement scalable REST APIs, secure authentication flows, and relational database schemas with optimized query performance.',
    aboutRole: 'As a Backend Developer at SHM Technologies, you will design, implement, and maintain robust server-side applications, microservices, and database architectures. You will ensure high availability, data security, and seamless integration between backend systems and client-facing web and mobile applications.',
    eligibility: [
      'B.Tech / B.E. / MCA in Computer Science, IT, or equivalent engineering degree',
      '1 – 3 years of backend engineering experience with Node.js and relational databases',
      'Solid understanding of asynchronous programming, RESTful API design, and database normalization',
      'Experience with authentication protocols (JWT, OAuth2) and API security best practices',
      'Familiarity with database indexing, query optimization, and server caching strategies'
    ],
    responsibilities: [
      'Architect and maintain scalable RESTful microservices and API gateways using Node.js and Express.',
      'Design, optimize, and manage relational database schemas, indexes, and queries with MySQL.',
      'Implement secure authentication, role-based access control (RBAC), and encryption mechanisms.',
      'Monitor server performance, debug latency bottlenecks, and ensure 99.9% application uptime.',
      'Collaborate with frontend teams for seamless API contracts and end-to-end integration.'
    ],
    skills: ['Node.js', 'Express.js', 'MySQL', 'RESTful APIs', 'Database Architecture', 'JWT / Auth', 'Git & GitHub', 'API Security', 'Query Optimization', 'Docker Basics']
  },
  {
    id: 'ml-engineer',
    slug: 'machine-learning-engineer',
    title: 'Machine Learning Engineer',
    category: 'Data & AI',
    technologies: 'Python · ML/DL · Data Analytics',
    location: 'Visakhapatnam / Hybrid',
    experience: '1 – 3 Years',
    employmentType: 'Full-Time',
    featured: false,
    postedDate: 'Recently Added',
    jobCode: 'SHM-AI-01',
    workMode: 'Hybrid (3 days on-site / 2 days remote)',
    education: 'B.Tech / M.Tech in Computer Science, AI/ML, Data Science, or related field',
    description: 'Develop and deploy predictive models, computer vision pipelines, and intelligent automation systems solving complex industrial workflows.',
    aboutRole: 'As a Machine Learning Engineer at SHM Technologies, you will research, build, and deploy production-grade machine learning, deep learning, and computer vision models. You will work on real-world industrial automation, data analytics, and intelligent decision systems that solve high-impact client business challenges.',
    eligibility: [
      'B.Tech / M.Tech in Computer Science, AI/ML, Data Science, or related discipline',
      '1 – 3 years of experience in developing and training machine learning / deep learning models',
      'Proficiency in Python, NumPy, Pandas, Scikit-Learn, and TensorFlow or PyTorch',
      'Experience in data preprocessing, feature engineering, and model evaluation metrics',
      'Understanding of model deployment via REST APIs and containerized microservices'
    ],
    responsibilities: [
      'Design, train, and validate machine learning and computer vision models for enterprise automation workflows.',
      'Build end-to-end data processing pipelines from raw data ingestion to feature extraction.',
      'Deploy trained models into scalable production APIs and monitor inference latency and accuracy.',
      'Analyze complex multi-dimensional datasets to uncover actionable business insights.',
      'Collaborate with software engineers to integrate AI capabilities into existing enterprise platforms.'
    ],
    skills: ['Python', 'Machine Learning', 'Deep Learning', 'PyTorch / TensorFlow', 'Scikit-Learn', 'Computer Vision', 'Data Analytics', 'Pandas & NumPy', 'REST APIs', 'Model Deployment']
  },
  {
    id: 'cybersecurity-eng',
    slug: 'cybersecurity-engineer',
    title: 'Cybersecurity Engineer',
    category: 'Security',
    technologies: 'Security Audits · Network Security',
    location: 'Visakhapatnam / Hybrid',
    experience: '2 – 4 Years',
    employmentType: 'Full-Time',
    featured: false,
    postedDate: 'Recently Added',
    jobCode: 'SHM-SEC-01',
    workMode: 'Hybrid (3 days on-site / 2 days remote)',
    education: 'B.Tech / B.E. in Computer Science, Information Security, or equivalent',
    description: 'Perform vulnerability assessments, penetration testing, configure secure networking protocols, and enforce OWASP-compliant practices.',
    aboutRole: 'As a Cybersecurity Engineer at SHM Technologies, you will safeguard our digital infrastructure, client enterprise systems, and web applications. You will conduct security assessments, implement zero-trust network protocols, and enforce OWASP-compliant coding and deployment standards.',
    eligibility: [
      'B.Tech / B.E. in Computer Science, Information Security, or equivalent',
      '2 – 4 years of experience in cybersecurity, vulnerability assessment, or network security',
      'Knowledge of OWASP Top 10 vulnerabilities, secure coding principles, and firewall configuration',
      'Familiarity with network protocols, cryptography, and penetration testing methodologies',
      'Relevant security certifications (CEH, CompTIA Security+, or equivalent) are a plus'
    ],
    responsibilities: [
      'Perform vulnerability assessments, code security audits, and penetration testing across web and cloud systems.',
      'Implement and monitor network firewalls, intrusion detection systems (IDS/IPS), and access controls.',
      'Develop incident response protocols and investigate potential security anomalies.',
      'Enforce data encryption standards in transit and at rest across all database and storage tiers.',
      'Conduct security awareness reviews and ensure compliance with ISO-27001 and GDPR standards.'
    ],
    skills: ['Network Security', 'Vulnerability Assessment', 'Penetration Testing', 'OWASP Standards', 'Security Audits', 'Firewalls & IDS', 'Cryptography', 'Linux Security', 'Cloud Security']
  },
  {
    id: 'ui-ux-designer',
    slug: 'ui-ux-designer',
    title: 'UI/UX Designer',
    category: 'Design',
    technologies: 'Figma · User Research · Prototyping',
    location: 'Visakhapatnam / Hybrid',
    experience: '1 – 3 Years',
    employmentType: 'Full-Time',
    featured: false,
    postedDate: 'Recently Added',
    jobCode: 'SHM-DES-01',
    workMode: 'Hybrid (3 days on-site / 2 days remote)',
    education: 'Bachelor’s degree in Design, HCI, Computer Science, or equivalent practical experience',
    description: 'Create intuitive user flows, high-fidelity wireframes, interactive prototypes, and unified enterprise design system components.',
    aboutRole: 'As a UI/UX Designer at SHM Technologies, you will craft intuitive, visually engaging, and accessible digital experiences. You will conduct user research, design wireframes and interactive prototypes, and maintain our enterprise design system across web and mobile platforms.',
    eligibility: [
      'Bachelor’s degree in Design, Human-Computer Interaction (HCI), Computer Science, or equivalent',
      '1 – 3 years of UI/UX design experience with a strong portfolio of web/app projects',
      'Mastery of Figma, wireframing, component design systems, and responsive layout principles',
      'Understanding of user-centered design methodologies, typography, and color theory',
      'Ability to collaborate with engineers to ensure design accuracy during frontend implementation'
    ],
    responsibilities: [
      'Create comprehensive user journey maps, wireframes, user flows, and interactive Figma prototypes.',
      'Design modern, responsive, and accessible UI components adhering to unified design systems.',
      'Conduct usability testing sessions and gather stakeholder feedback to iterate on design solutions.',
      'Collaborate closely with frontend engineers to ensure design fidelity during implementation.',
      'Establish cohesive visual branding guidelines, icons, and micro-interaction specifications.'
    ],
    skills: ['Figma', 'UI/UX Design', 'User Research', 'Wireframing & Prototyping', 'Design Systems', 'Responsive Design', 'Information Architecture', 'Usability Testing', 'Visual Design']
  },
  {
    id: 'bda',
    slug: 'business-development-associate',
    title: 'Business Development Associate',
    category: 'Business',
    technologies: 'Client Engagement · Market Research',
    location: 'Visakhapatnam / On-site',
    experience: '0 – 2 Years',
    employmentType: 'Full-Time',
    featured: false,
    postedDate: 'Recently Added',
    jobCode: 'SHM-BIZ-01',
    workMode: 'On-site (Visakhapatnam HQ)',
    education: 'Bachelor’s degree in Business Administration, Marketing, Engineering, or related field',
    description: 'Drive B2B enterprise outreach, identify technological collaboration opportunities, and manage client engagement lifecycles.',
    aboutRole: 'As a Business Development Associate at SHM Technologies, you will drive enterprise partnerships, identify prospective client engagements, and represent SHM’s technology offerings. You will work closely with leadership to grow our technology consulting and software solutions footprint.',
    eligibility: [
      'Bachelor’s degree in Business Administration, Marketing, Engineering, or related field',
      '0 – 2 years of experience in B2B sales, client relations, or technology marketing',
      'Excellent verbal and written communication, presentation, and negotiation skills',
      'Self-driven attitude with an understanding of software and enterprise technology landscapes',
      'Ability to build lasting professional relationships with prospective business clients'
    ],
    responsibilities: [
      'Conduct market research to identify potential enterprise clients and technology partnership opportunities.',
      'Engage prospective clients through structured outreach, discovery meetings, and presentations.',
      'Collaborate with technical leads to prepare customized project proposals and scope estimates.',
      'Manage CRM pipelines, maintain client communication records, and ensure timely follow-ups.',
      'Represent SHM Technologies at industry conferences, webinars, and networking events.'
    ],
    skills: ['B2B Outreach', 'Client Relationship Management', 'Market Research', 'Proposal Preparation', 'Communication & Pitching', 'CRM Tools', 'Lead Generation', 'Business Strategy']
  }
];

/**
 * Robust helper to find a career job by slug, id, or normalized title slug
 */
export function getJobBySlugOrId(slugOrId: string | undefined): CareerJob | undefined {
  if (!slugOrId) return undefined;
  const normalized = slugOrId.toLowerCase().trim();
  return careerJobsData.find((job) => {
    if (job.slug.toLowerCase() === normalized) return true;
    if (job.id.toLowerCase() === normalized) return true;
    const titleSlug = job.title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');
    if (titleSlug === normalized) return true;
    // Also match common variations like ai-ml-engineer <-> machine-learning-engineer
    if (normalized === 'ai-ml-engineer' && (job.id === 'ml-engineer' || job.slug === 'machine-learning-engineer')) return true;
    if (normalized === 'ml-engineer' && job.slug === 'machine-learning-engineer') return true;
    return false;
  });
}

export interface TechnologyDomain {
  title: string;
  iconName: 'code' | 'cpu' | 'shield' | 'cloud' | 'globe' | 'cog';
}

export const technologyDomains: TechnologyDomain[] = [
  { title: 'Enterprise Software', iconName: 'code' },
  { title: 'AI & Automation', iconName: 'cpu' },
  { title: 'Cybersecurity', iconName: 'shield' },
  { title: 'Cloud & Infrastructure', iconName: 'cloud' },
  { title: 'Web & Digital Platforms', iconName: 'globe' },
  { title: 'Business Automation', iconName: 'cog' }
];

export interface CulturePillar {
  title: string;
  description: string;
  iconName: 'target' | 'trending' | 'users' | 'lightbulb';
}

export const culturePillars: CulturePillar[] = [
  {
    title: 'Real Problems',
    description: 'Work on actual business challenges.',
    iconName: 'target'
  },
  {
    title: 'Learning & Growth',
    description: 'Develop new skills through real projects.',
    iconName: 'trending'
  },
  {
    title: 'Collaborative Teams',
    description: 'Work with people from diverse domains.',
    iconName: 'users'
  },
  {
    title: 'Meaningful Impact',
    description: 'Build solutions that create real value.',
    iconName: 'lightbulb'
  }
];
