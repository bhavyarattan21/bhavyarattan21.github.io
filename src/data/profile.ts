export type ProjectCategory = 'All' | 'AI & LLMs' | 'Data & ML' | 'Systems & Web';

export interface ProjectItem {
  id: string;
  index: string;
  title: string;
  tagline: string;
  category: Exclude<ProjectCategory, 'All'>;
  year: string;
  status: 'Active' | 'Shipped';
  language: string;
  tech: string[];
  summary: string;
  highlights: string[];
  metrics: { label: string; value: string }[];
  githubUrl: string;
  repoName: string;
}

export interface ExperienceItem {
  role: string;
  company: string;
  period: string;
  summary: string;
  modules: { name: string; detail: string }[];
  highlights: string[];
  stack: string[];
}

export interface SkillColumn {
  index: string;
  title: string;
  items: string[];
}

export interface AchievementItem {
  year: string;
  title: string;
  issuer: string;
  note: string;
}

export const PROFILE = {
  fullName: 'Bhavya Rattan',
  firstName: 'Bhavya',
  lastName: 'Rattan',
  role: 'Aspiring AI Engineer',
  subRole: 'BCA (AI & Data Science) · LLM Security · Time-Series Forecasting',
  motto: 'Turning data into decisions.',
  location: 'New Delhi, India',
  coords: '28.6139° N, 77.2090° E',
  email: 'bhavyarattan21@gmail.com',
  phone: '+91 76784 57008',
  phoneHref: 'tel:+917678457008',
  github: 'https://github.com/bhavyarattan21',
  githubHandle: 'bhavyarattan21',
  linkedin: 'https://www.linkedin.com/in/Bhavya-bca',
  linkedinHandle: 'in/Bhavya-bca',
  resumePath: '/Bhavya_Rattan_Resume.pdf',
  status: 'Open to AI Engineering & Data Science Roles',
  intro:
    'I build AI systems that stay reliable under real-world pressure—from adversarial prompt-injection defenses and multimodal civic assistants to time-series forecasting pipelines.',
  stats: [
    { value: '9.00', label: 'Sem IV SGPA', sub: 'Up from 7.48' },
    { value: '28', label: 'GitHub Repos', sub: 'Pull Shark ×2' },
    { value: '100+', label: 'DSA Solved', sub: 'LeetCode & GFG' },
    { value: '40%', label: 'Less Manual Ops', sub: 'LLM Guard UI' },
  ],
};

export const PYTHON_DICT_LINES = [
  { key: 'role', value: '"Aspiring AI Engineer"' },
  { key: 'degree', value: '"BCA (AI & Data Science), 2024–27"' },
  { key: 'university', value: '"K.R. Mangalam University, Gurugram"' },
  { key: 'building', value: '["Smart City Forecasting", "JansetuAI"]' },
  { key: 'research', value: '["LLM Security", "Prompt Injection Defense"]' },
  { key: 'repos', value: '28  # Pull Shark ×2 on GitHub' },
  { key: 'dsa_solved', value: '"100+ (LeetCode & GeeksforGeeks)"' },
  { key: 'motto', value: '"Turning data into decisions."' },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'jansetu-ai',
    index: '01',
    title: 'JansetuAI',
    tagline: 'Multimodal civic AI assistant with Gemini vision, voice & RTI drafting',
    category: 'AI & LLMs',
    year: '2026',
    status: 'Active',
    language: 'JavaScript / React',
    tech: ['React', 'Vite', 'Supabase', 'Gemini API', 'Google Maps'],
    summary:
      'An AI-driven civic platform that helps citizens submit structured complaints, track follow-ups, draft RTI escalations, and discover welfare schemes in plain language.',
    highlights: [
      'Photo-based issue understanding powered by Gemini API with voice input support.',
      'Google sign-in via Supabase Auth and Hindi translation for regional accessibility.',
      'Automated eligibility matching across 25+ government schemes with Google Maps context.',
    ],
    metrics: [
      { label: 'Schemes', value: '25+' },
      { label: 'Modalities', value: 'Text / Voice / Photo' },
      { label: 'Languages', value: 'EN + हिंदी' },
    ],
    githubUrl: 'https://github.com/bhavyarattan21/JansetuAI',
    repoName: 'bhavyarattan21/JansetuAI',
  },
  {
    id: 'secure-llm-inference',
    index: '02',
    title: 'Secure LLM Inference Platform',
    tagline: 'Adversarial prompt-injection & jailbreak evaluation workbench',
    category: 'AI & LLMs',
    year: '2026',
    status: 'Shipped',
    language: 'JavaScript / REST APIs',
    tech: ['JavaScript', 'REST APIs', 'Adversarial Testing', 'Guardrails', 'Telemetry'],
    summary:
      'A secure LLM inference and evaluation platform for simulating prompt injection and jailbreak attacks, applying layered defenses, and measuring robustness against real adversarial scenarios.',
    highlights: [
      'Monitors 3+ distinct prompt-injection and jailbreak threat categories in real time.',
      'Streams structured threat logs and anomaly alerts via live REST API updates.',
      'Cut manual security monitoring effort by approximately 40%.',
    ],
    metrics: [
      { label: 'Manual Ops Cut', value: '~40%' },
      { label: 'Threat Classes', value: '3+' },
      { label: 'Evaluation', value: 'Live REST' },
    ],
    githubUrl: 'https://github.com/bhavyarattan21/secure-llm-inference-platform',
    repoName: 'bhavyarattan21/secure-llm-inference-platform',
  },
  {
    id: 'smart-city-forecasting',
    index: '03',
    title: 'Smart City Forecasting',
    tagline: 'Time-series & predictive modeling for urban energy and demand',
    category: 'Data & ML',
    year: '2026',
    status: 'Active',
    language: 'Python / Jupyter',
    tech: ['Python', 'Jupyter', 'Pandas', 'scikit-learn', 'Time-Series'],
    summary:
      'An ongoing Python forecasting pipeline investigating urban energy and smart-city signals using disciplined feature engineering and time-series validation.',
    highlights: [
      'Builds reproducible preprocessing, rolling-window features, and baseline models.',
      'Evaluates supervised ML and predictive time-series models in scikit-learn.',
      'Designed around clear residual diagnostics and actionable forecasting windows.',
    ],
    metrics: [
      { label: 'Domain', value: 'Urban Energy' },
      { label: 'Method', value: 'Time-Series' },
      { label: 'Pipeline', value: 'Jupyter / ML' },
    ],
    githubUrl: 'https://github.com/bhavyarattan21/smart-energy-forecasting',
    repoName: 'bhavyarattan21/smart-energy-forecasting',
  },
  {
    id: 'smart-city-traffic',
    index: '04',
    title: 'Smart City Traffic Optimization',
    tagline: 'Algorithmic congestion modeling & urban mobility exploration',
    category: 'Data & ML',
    year: '2026',
    status: 'Active',
    language: 'Python',
    tech: ['Python', 'Optimization', 'Urban Data', 'Algorithms'],
    summary:
      'Companion smart-city repository exploring traffic flow dynamics and optimization strategies in Python.',
    highlights: [
      'Applies algorithmic thinking and data modeling to urban mobility bottlenecks.',
      'Part of a broader applied-AI track alongside energy forecasting.',
    ],
    metrics: [
      { label: 'Focus', value: 'Traffic Flow' },
      { label: 'Core Lang', value: 'Python' },
      { label: 'Track', value: 'Smart Cities' },
    ],
    githubUrl: 'https://github.com/bhavyarattan21/smart-city-traffic-optimization',
    repoName: 'bhavyarattan21/smart-city-traffic-optimization',
  },
  {
    id: 'sentiment-nlp',
    index: '05',
    title: 'Sentiment Analysis & NLP',
    tagline: 'Text classification pipelines & classical NLP coursework labs',
    category: 'AI & LLMs',
    year: '2026',
    status: 'Shipped',
    language: 'Python / Jupyter',
    tech: ['Python', 'NLP', 'Jupyter', 'Text Classification'],
    summary:
      'Hands-on natural language processing work covering sentiment classification, text cleaning, vectorization, and evaluation experiments.',
    highlights: [
      'Structured sentiment analysis implementation built in Python.',
      'Paired with academic NLP notebook work covering preprocessing and modeling.',
    ],
    metrics: [
      { label: 'Task', value: 'Sentiment' },
      { label: 'Field', value: 'NLP' },
      { label: 'Stack', value: 'Python' },
    ],
    githubUrl: 'https://github.com/bhavyarattan21/Sentiment-Analysis',
    repoName: 'bhavyarattan21/Sentiment-Analysis',
  },
  {
    id: 'sales-data-dashboard',
    index: '06',
    title: 'Sales Data Analysis & ETL',
    tagline: 'Automated Pandas cleaning powering a 6+ KPI Power BI dashboard',
    category: 'Data & ML',
    year: '2025',
    status: 'Shipped',
    language: 'Python / Power BI',
    tech: ['Power BI', 'Pandas', 'Python', 'Data Cleaning', 'KPIs'],
    summary:
      'Reusable data preprocessing workflow and executive Power BI dashboard uncovering revenue trends and customer behavior across thousands of records.',
    highlights: [
      'Analyzed 5,000+ rows of sales data into 6+ decision-ready KPIs.',
      'Automated data cleaning in Pandas, reducing preprocessing time by ~30%.',
    ],
    metrics: [
      { label: 'Rows Analyzed', value: '5,000+' },
      { label: 'KPIs Tracked', value: '6+' },
      { label: 'Time Saved', value: '~30%' },
    ],
    githubUrl: 'https://github.com/bhavyarattan21/Data_Preprocessing_Project',
    repoName: 'bhavyarattan21/Data_Preprocessing_Project',
  },
  {
    id: 'rural-medico',
    index: '07',
    title: 'Rural Medico Platform',
    tagline: 'Full-stack telemedicine app with role-based access & MySQL backend',
    category: 'Systems & Web',
    year: '2025',
    status: 'Shipped',
    language: 'Node.js / MySQL',
    tech: ['Node.js', 'MySQL', 'HTML/CSS/JS', 'RBAC', 'Auth'],
    summary:
      'Mobile-responsive healthcare platform designed for affordable rural telemedicine access, complete with appointment booking and secure authentication.',
    highlights: [
      'End-to-end appointment scheduling backed by relational MySQL schemas.',
      'Role-based access control separating patients, doctors, and administrators.',
    ],
    metrics: [
      { label: 'Architecture', value: 'Full-Stack' },
      { label: 'Security', value: 'RBAC + Auth' },
      { label: 'Storage', value: 'MySQL' },
    ],
    githubUrl: 'https://github.com/bhavyarattan21/Bhavya_rattan_BCA_Rural_Medico',
    repoName: 'bhavyarattan21/Bhavya_rattan_BCA_Rural_Medico',
  },
];

export const EXPERIENCE: ExperienceItem[] = [
  {
    role: 'Web Developer Intern',
    company: 'Averix Global Tech',
    period: 'Jun 2026 — Jul 2026',
    summary:
      'Two-month production internship shipping React and TypeScript features across POS, ERP, CRM, and internal web platforms—sharpening the systems discipline I now bring into AI engineering products.',
    modules: [
      { name: 'RetailForge POS', detail: 'Inventory, billing, loyalty, coupons, GST & reporting modules.' },
      { name: 'Averix ERP Projects', detail: 'Frontend views, role-based project management & workflow integration.' },
      { name: 'Visa Consultancy CRM', detail: 'Client-facing frontend features & internal system flows.' },
      { name: 'Internal Web Suite', detail: 'Company website updates, state management & REST API integration.' },
    ],
    highlights: [
      'Worked directly on live production codebases using React, TypeScript, and REST APIs.',
      'Collaborated across branches using Git and Codeberg / Forgejo.',
    ],
    stack: ['React', 'TypeScript', 'State Management', 'REST APIs', 'Git', 'Codeberg/Forgejo'],
  },
];

export const SGPA_TREND = [
  { sem: 'SEM I', score: 7.79 },
  { sem: 'SEM II', score: 7.48 },
  { sem: 'SEM III', score: 8.20 },
  { sem: 'SEM IV', score: 9.00 },
];

export const SKILL_COLUMNS: SkillColumn[] = [
  {
    index: 'A',
    title: 'AI, ML & Security',
    items: [
      'Gemini API',
      'Prompt Injection Defense',
      'LLM Evaluation',
      'Time-Series Forecasting',
      'Supervised ML',
      'NLP & Sentiment',
      'scikit-learn',
      'Pandas & NumPy',
      'Jupyter',
      'Power BI',
    ],
  },
  {
    index: 'B',
    title: 'Languages',
    items: ['Python', 'TypeScript', 'JavaScript (ES6+)', 'SQL', 'Java', 'C++', 'R'],
  },
  {
    index: 'C',
    title: 'Engineering & Product',
    items: [
      'React',
      'Vite',
      'Node.js',
      'REST APIs',
      'Supabase (Postgres, Auth)',
      'MySQL',
      'HTML5 & CSS3',
      'PWA',
      'Vercel',
    ],
  },
  {
    index: 'D',
    title: 'Foundations & Tools',
    items: [
      'Data Structures & Algorithms',
      'OOP & Discrete Math',
      'DBMS & Operating Systems',
      'Big Data (Scala, Spark)',
      'AWS Cloud Fundamentals',
      'Git & GitHub',
      'Codeberg / Forgejo',
    ],
  },
];

export const ACHIEVEMENTS: AchievementItem[] = [
  {
    year: 'ONGOING',
    title: '100+ DSA Problems Solved',
    issuer: 'LeetCode & GeeksforGeeks',
    note: 'Consistent algorithmic problem solving alongside AI coursework.',
  },
  {
    year: '2026',
    title: 'Pull Shark ×2',
    issuer: 'GitHub Achievement',
    note: '28 public repositories spanning AI, forecasting, NLP, and systems.',
  },
  {
    year: 'NOV 2026',
    title: 'BuildHer Bharat 2026 Hackathon',
    issuer: 'Certificate of Participation',
    note: 'Rapid collaborative prototyping in AI and full-stack tracks.',
  },
  {
    year: 'NOV 2026',
    title: 'CodeStorm · Tech Fusion 4.0',
    issuer: 'K.R. Mangalam University',
    note: 'Inter-university technical event certificate (25–26 November 2026).',
  },
  {
    year: '2024',
    title: 'Salesforce Developer Catalyst',
    issuer: 'Salesforce Trailhead',
    note: 'Completed cloud developer fundamentals and platform workflows.',
  },
  {
    year: '2024',
    title: 'Aptos Developer Bootcamp',
    issuer: 'Blockchain & Web3',
    note: 'Hands-on developer bootcamp exploring decentralized tooling.',
  },
];

export const TICKER_ITEMS = [
  'AI ENGINEERING',
  'LLM SECURITY',
  'PROMPT INJECTION DEFENSE',
  'TIME-SERIES FORECASTING',
  'GEMINI API',
  'PYTHON & SCIKIT-LEARN',
  'REACT & TYPESCRIPT',
  'DATA ANALYTICS',
];

export type ThemeId = 'dark' | 'light';

export const THEME_OPTIONS: {
  id: ThemeId;
  name: string;
  canvasInkRGB: string;
  canvasAccentRGB: string;
  metaTheme: string;
}[] = [
  {
    id: 'dark',
    name: 'Midnight + Electric Lime',
    canvasInkRGB: '232,233,223',
    canvasAccentRGB: '197,244,103',
    metaTheme: '#111410',
  },
  {
    id: 'light',
    name: 'Light Lime Mode',
    canvasInkRGB: '20,25,18',
    canvasAccentRGB: '76,120,0',
    metaTheme: '#F3F5EE',
  },
];

// Real verified breakdown across all 28 public GitHub repos of bhavyarattan21
export const GITHUB_LANGUAGES = [
  { name: 'Python', count: 9, pct: 32, repos: ['Sentiment-Analysis', 'smart-city-traffic-optimization', 'DAA_Assignment-4'] },
  { name: 'Jupyter Notebook', count: 5, pct: 18, repos: ['smart-energy-forecasting', 'Data_Preprocessing_Project', 'NLP_ENSP302'] },
  { name: 'Other / Docs', count: 5, pct: 18, repos: ['LogSeal', 'bhavyarattan21'] },
  { name: 'Java', count: 4, pct: 14, repos: ['Java_assignment_5_lab', 'Java_assignment_2_theory'] },
  { name: 'JavaScript', count: 2, pct: 7, repos: ['JansetuAI', 'secure-llm-inference-platform'] },
  { name: 'R / Move / HTML', count: 3, pct: 11, repos: ['R-PROJECT', 'Open-Badge-Wallet', 'Rural_Medico'] },
];

// Real repo creation timeline across 2025–2026 (verified from GitHub API)
export const GITHUB_TIMELINE = [
  { period: '2025 Q2', count: 2, note: 'Rural Medico & R-Project' },
  { period: '2025 Q3', count: 2, note: 'Open Badge Wallet & Java' },
  { period: '2025 Q4', count: 6, note: 'Data Preprocessing & Java Labs' },
  { period: '2026 Q1', count: 3, note: 'Secure LLM Platform & OS Labs' },
  { period: '2026 Q2', count: 2, note: 'OS Lab Systems' },
  { period: '2026 Q3', count: 3, note: 'Smart Energy & NLP' },
  { period: '2026 Q4', count: 10, note: 'JansetuAI, Sentiment, Traffic AI & LogSeal' },
];

export const SGPA_DETAILS = [
  { sem: 'SEM I', score: 7.79, delta: 'Start', focus: 'Programming & Computing Foundations' },
  { sem: 'SEM II', score: 7.48, delta: '-0.31', focus: 'Core Systems & Structures' },
  { sem: 'SEM III', score: 8.20, delta: '+0.72', focus: 'DBMS, DSA & Applied Analytics' },
  { sem: 'SEM IV', score: 9.00, delta: '+0.80', focus: 'AI, ML & Peak Academic Run' },
];
