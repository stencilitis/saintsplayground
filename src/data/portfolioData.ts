export interface SkillItem {
  name: string;
  category: 'Languages' | 'Frameworks' | 'Data & Cloud' | 'DevOps & Tools' | 'Data Science & ML';
  level: number; // out of 10
  powerUp: 'mushroom' | 'flower' | 'star' | 'wrench' | 'coin';
  projectTag: string;
}

export interface ExperienceItem {
  id: string;
  company: string;
  role: string;
  period: string;
  location: string;
  bossDefeated: string;
  bullets: string[];
  tags: string[];
}

export interface ProjectItem {
  id: string;
  title: string;
  category: 'Web' | 'AI/CV' | 'Backend' | '3D';
  tech: string[];
  highlight: string;
  color: string;
  problem: string;
  solution: string;
  learned: string;
  liveUrl?: string;
  githubUrl?: string;
}

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  date: string;
  category: 'Academic' | 'Technical' | 'Awards' | 'Leadership';
  rarity: 'Gold' | 'Silver' | 'Bronze';
  description: string;
  isPlaceholder?: boolean;
  imageUrl?: string;
  verifyUrl?: string;
}

export const SKILLS: SkillItem[] = [
  { name: 'Python', category: 'Languages', level: 9, powerUp: 'mushroom', projectTag: 'Python' },
  { name: 'JavaScript (ES6+)', category: 'Languages', level: 9, powerUp: 'mushroom', projectTag: 'React' },
  { name: 'Java', category: 'Languages', level: 8, powerUp: 'mushroom', projectTag: 'Backend' },
  { name: 'SQL', category: 'Languages', level: 8, powerUp: 'mushroom', projectTag: 'SQLAlchemy' },
  { name: 'C', category: 'Languages', level: 7, powerUp: 'mushroom', projectTag: 'Backend' },
  { name: 'HTML5 / CSS3', category: 'Languages', level: 9, powerUp: 'mushroom', projectTag: 'Vercel' },

  { name: 'React', category: 'Frameworks', level: 9, powerUp: 'flower', projectTag: 'React' },
  { name: 'Node.js & Express', category: 'Frameworks', level: 8, powerUp: 'flower', projectTag: 'Node' },
  { name: 'Three.js (WebGL)', category: 'Frameworks', level: 8, powerUp: 'flower', projectTag: 'Three.js' },
  { name: 'Flask & SQLAlchemy', category: 'Frameworks', level: 8, powerUp: 'flower', projectTag: 'Flask' },
  { name: 'Bootstrap', category: 'Frameworks', level: 8, powerUp: 'flower', projectTag: 'Vercel' },

  { name: 'MongoDB Atlas', category: 'Data & Cloud', level: 8, powerUp: 'star', projectTag: 'MongoDB' },
  { name: 'PostgreSQL / MySQL', category: 'Data & Cloud', level: 8, powerUp: 'star', projectTag: 'SQLAlchemy' },
  { name: 'Google Cloud (GCP)', category: 'Data & Cloud', level: 7, powerUp: 'star', projectTag: 'Backend' },
  { name: 'Apache HTTP Server', category: 'Data & Cloud', level: 8, powerUp: 'star', projectTag: 'Apache' },

  { name: 'Git & GitHub', category: 'DevOps & Tools', level: 9, powerUp: 'wrench', projectTag: 'Vercel' },
  { name: 'REST APIs & JWT', category: 'DevOps & Tools', level: 9, powerUp: 'wrench', projectTag: 'JWT' },
  { name: 'CI/CD (Jenkins, Actions)', category: 'DevOps & Tools', level: 7, powerUp: 'wrench', projectTag: 'Backend' },
  { name: 'Figma', category: 'DevOps & Tools', level: 8, powerUp: 'wrench', projectTag: 'Vercel' },

  { name: 'OpenCV', category: 'Data Science & ML', level: 8, powerUp: 'coin', projectTag: 'OpenCV' },
  { name: 'NumPy & Pandas', category: 'Data Science & ML', level: 9, powerUp: 'coin', projectTag: 'Python' },
  { name: 'Scikit-learn', category: 'Data Science & ML', level: 8, powerUp: 'coin', projectTag: 'Python' },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: 'utokyo',
    company: 'The University of Tokyo (Matsuo-Iwasawa Lab)',
    role: 'Data Science & AI Trainee — GCI World Program',
    period: 'Oct 2026 – Dec 2026',
    location: 'Tokyo, Japan (Remote)',
    bossDefeated: 'End-to-end ML pipelines on high-dimensional consumer data',
    bullets: [
      'Selected for the competitive GCI World Program hosted by the Matsuo-Iwasawa AI Lab.',
      'Engineered end-to-end data analytics pipelines in Python using NumPy, Pandas, and Scikit-learn.',
      'Evaluated predictive models on latency and generalization across consumer datasets.',
    ],
    tags: ['Python', 'NumPy', 'Pandas', 'Scikit-learn'],
  },
  {
    id: 'ideation',
    company: 'Ideation',
    role: 'Web Developer (Freelance)',
    period: 'Sep 2026',
    location: 'Dubai, UAE (Hybrid)',
    bossDefeated: 'Measurable Core Web Vitals & page load latency boost',
    bullets: [
      'Migrated legacy monolithic interfaces to modular, component-based frontend architectures.',
      'Optimized asset delivery pipelines, caching strategies, and DOM rendering.',
      'Implemented accessible UI/UX layouts across multi-screen form factors.',
    ],
    tags: ['React', 'UI/UX', 'Core Web Vitals'],
  },
  {
    id: 'agtrading',
    company: 'AG Trading Company',
    role: 'Ecommerce Specialist (Part-time)',
    period: 'Jul 2026 – Sep 2026',
    location: 'Dubai, UAE (Hybrid)',
    bossDefeated: 'Cross-market EU & US organic search visibility',
    bullets: [
      'Analyzed cross-market sales data and competitor pricing trends using Terapeak.',
      'Structured international catalog architectures and optimized digital product listings.',
    ],
    tags: ['Terapeak', 'Analytics', 'SEO'],
  },
  {
    id: 'futureinterns',
    company: 'Future Interns',
    role: 'Full-Stack Web Development Intern',
    period: 'Jun 2026 – Jul 2026',
    location: 'Remote',
    bossDefeated: '60 FPS 3D WebGL scenes & Bilingual EN/AR RTL app',
    bullets: [
      'Engineered interactive 3D WebGL scenes using Three.js with real-time camera controls & shaders.',
      'Developed a full-stack MERN lead management platform with JWT auth and MongoDB Atlas.',
      'Built a bilingual (English/Arabic RTL) web app with dynamic layout switching.',
    ],
    tags: ['Three.js', 'MongoDB', 'React', 'Node', 'JWT'],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'smart-attendance',
    title: 'Smart Attendance System',
    category: 'AI/CV',
    tech: ['Python', 'Flask', 'OpenCV', 'SQLAlchemy'],
    highlight: 'Automated OpenCV facial recognition + dynamic QR check-ins with RBAC.',
    color: '#E52E2E',
    problem: 'Manual attendance tracking is slow and vulnerable to proxy check-ins.',
    solution: 'Built a full-stack Flask app combining OpenCV facial verification, dynamic QR codes, and SQLAlchemy RBAC.',
    learned: 'Designing modular REST APIs, hardware camera integration, and end-to-end unit testing.',
    githubUrl: 'https://github.com/stencilitis',
  },
  {
    id: 'webgl-3d',
    title: '3D WebGL Interactive Scene',
    category: '3D',
    tech: ['Three.js', 'React', 'WebGL'],
    highlight: 'Real-time camera controls, dynamic lighting shaders, smooth 60 FPS.',
    color: '#3B7BE6',
    problem: 'Heavy 3D web experiences often drop frames on standard laptops.',
    solution: 'Optimized 3D mesh rendering pipelines and custom lighting shaders in Three.js.',
    learned: 'Frame-budget profiling, camera rig math, and efficient 3D asset loading.',
    githubUrl: 'https://github.com/stencilitis',
  },
  {
    id: 'mern-lead',
    title: 'Lead Management Platform',
    category: 'Web',
    tech: ['MongoDB', 'Express', 'React', 'Node', 'JWT'],
    highlight: 'Full-stack MERN app with secure JWT auth & role-based sessions.',
    color: '#43B047',
    problem: 'Teams needed a secure, role-gated dashboard to track incoming leads.',
    solution: 'Architected MongoDB Atlas schemas, Express REST APIs, and JWT-protected React views.',
    learned: 'Token refresh flows, RBAC middleware, and clean state management.',
    githubUrl: 'https://github.com/stencilitis',
  },
  {
    id: 'apache-infra',
    title: 'Web Infrastructure & Server',
    category: 'Backend',
    tech: ['Apache', 'Linux', 'Networking'],
    highlight: 'Virtual hosts, security headers, permission matrices & health logging.',
    color: '#3D2C22',
    problem: 'Multi-site hosting requires strict isolation, security headers, and fault diagnostics.',
    solution: 'Configured Apache HTTP Server on Linux with virtual hosts and structured error logging.',
    learned: 'Linux permissions, HTTP security headers, and automated server health monitoring.',
    githubUrl: 'https://github.com/stencilitis',
  },
  {
    id: 'noor-cafe',
    title: 'Noor Cafe Website',
    category: 'Web',
    tech: ['React', 'Vercel', 'Responsive UI'],
    highlight: 'Brand-focused cafe website with menu presentation & visual identity.',
    color: '#FFD147',
    problem: 'Needed a warm, mobile-first digital storefront for a local cafe.',
    solution: 'Designed and deployed a fast, responsive web experience on Vercel.',
    learned: 'Typography hierarchy, mobile-first layout polish, and rapid Vercel deployment.',
    liveUrl: 'https://noor-cafe-website.vercel.app',
  },
  {
    id: 'seralsaada',
    title: 'Seralsaada Website',
    category: 'Web',
    tech: ['React', 'Vercel', 'Frontend'],
    highlight: 'Multi-section responsive website with clean, user-friendly interface.',
    color: '#E52E2E',
    problem: 'Delivering a multi-section informational site that feels crisp on every screen.',
    solution: 'Built modular responsive sections with smooth navigation and fast asset loading.',
    learned: 'Cross-device testing and component reusability.',
    liveUrl: 'https://seralsaada.vercel.app',
  },
];

export const CERTIFICATIONS: CertificationItem[] = [
  {
    id: 'cisco-python-essentials-1',
    title: 'Python Essentials 1',
    issuer: 'Cisco Networking Academy / Python Institute',
    date: '11 Dec 2026',
    category: 'Technical',
    rarity: 'Gold',
    description: 'Offered by University of Stirling RAK Campus (Cert ID: f95f02cb-bad1-4ae4-b1f5-12bdc25da3e3).',
    isPlaceholder: false,
  },
  {
    id: 'kaggle-python',
    title: 'Python',
    issuer: 'Kaggle Learn',
    date: '13 Sep 2026',
    category: 'Technical',
    rarity: 'Silver',
    description: 'Completed Kaggle Learn Python course.',
    isPlaceholder: false,
    imageUrl: '/certs/kaggle-python.png',
  },
  {
    id: 'kaggle-intro-programming',
    title: 'Intro to Programming',
    issuer: 'Kaggle Learn',
    date: '4 Sep 2026',
    category: 'Technical',
    rarity: 'Silver',
    description: 'Completed Kaggle Learn Intro to Programming course.',
    isPlaceholder: false,
    imageUrl: '/certs/kaggle-intro-programming.png',
  },
  {
    id: 'sqa-diploma',
    title: 'SQA Advanced Diploma in Software Development',
    issuer: 'University of Stirling / SQA',
    date: '2024 – 2026',
    category: 'Academic',
    rarity: 'Gold',
    description: '4.0 GPA, Grade A in both Graded Units (UK Curriculum).',
    isPlaceholder: true,
  },
  {
    id: 'gci-utokyo',
    title: 'GCI World Program — Data Science & AI',
    issuer: 'University of Tokyo (Matsuo-Iwasawa Lab)',
    date: 'Oct – Dec 2026',
    category: 'Technical',
    rarity: 'Gold',
    description: 'Competitive international AI & Data Science training program.',
    isPlaceholder: true,
  },
  {
    id: 'sc-rank-1',
    title: '#1 Ranked Elected Officer (156 Candidates)',
    issuer: 'SQA Student Council / COMELEC',
    date: '2025 – 2026',
    category: 'Leadership',
    rarity: 'Gold',
    description: 'Elected Joint Secretary (Communications) ranking #1 of 156 candidates.',
    isPlaceholder: true,
  },
  {
    id: 'dost-research',
    title: 'DOST-Funded Published Research Paper',
    issuer: 'Department of Science & Technology',
    date: '2024',
    category: 'Academic',
    rarity: 'Gold',
    description: 'Published research on hydrogel wound dressing.',
    isPlaceholder: true,
  },
  {
    id: 'ropme-award',
    title: 'ROPME Sea Area — 3rd Place Essay/Research',
    issuer: 'ROPME',
    date: '2023',
    category: 'Awards',
    rarity: 'Silver',
    description: 'Regional environmental research & essay awardee.',
    isPlaceholder: true,
  },
  {
    id: 'sip-robotics',
    title: 'SIP Robotics & Technology — 2nd Place + People’s Choice',
    issuer: 'Pasig City Science High School',
    date: '2023',
    category: 'Awards',
    rarity: 'Silver',
    description: 'Dual awardee for robotics & applied technology innovation.',
    isPlaceholder: true,
  },
  {
    id: 'future-interns-cert',
    title: 'Full-Stack Web Development Completion',
    issuer: 'Future Interns',
    date: 'Jul 2026',
    category: 'Technical',
    rarity: 'Silver',
    description: 'Shipped 3D WebGL, MERN, and bilingual RTL production builds.',
    isPlaceholder: true,
  },
  {
    id: 'pcshs-honors',
    title: 'Highest / High Honors (Full Scholarship)',
    issuer: 'Pasig City Science High School',
    date: '2020 – 2024',
    category: 'Academic',
    rarity: 'Silver',
    description: 'Graduated every year with Highest/High Honors on full merit scholarship.',
    isPlaceholder: true,
  },
];

export const FUN_FACTS = [
  'Fun Fact: I ranked #1 out of 156 candidates in the SQA Student Council election!',
  'Fun Fact: I play Open Position for the University Women’s Volleyball Team!',
  'Fun Fact: I published a DOST-funded research paper on hydrogel wound dressing in high school!',
  'Fun Fact: I graduated my SQA Advanced Diploma with a 4.0 GPA & Grade A in both Graded Units!',
  'Fun Fact: I built a 60 FPS 3D WebGL scene and a bilingual English/Arabic RTL app!',
];
