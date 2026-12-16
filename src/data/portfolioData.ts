export interface ProjectItem {
  slug: string;
  title: string;
  subtitle: string;
  category: 'Vector Search' | 'Rate Limiting' | 'Quick Finance';
  liveUrl: string;
  githubUrl?: string;
  summary: string;
  backContext: string[];
  metrics: { label: string; value: string }[];
  stack: string[];
  accentColor: string;
}

export interface ExperienceItem {
  role: string;
  company: string;
  companyUrl: string;
  period: string;
  location: string;
  summaryMetrics: { label: string; value: string }[];
  highlights: {
    domain: string;
    text: string;
    tags: string[];
  }[];
}

export interface EducationItem {
  degree: string;
  institution: string;
  shortName: string;
  university: string;
  period: string;
  cgpa: string;
  location: string;
  url: string;
}

export interface SkillNode {
  id: string;
  label: string;
  group: 'Backend & APIs' | 'AI & Agentic' | 'Databases' | 'Cloud & DevOps';
  primary?: boolean;
  description: string;
}

export const PROFILE = {
  name: 'Manas Charchi',
  initials: 'MC',
  title: 'Software Engineer · AI & Backend Python Engineer',
  experienceBadge: '2+ Years Experience',
  location: 'Bengaluru, Karnataka, India',
  origin: 'Bhubaneswar, Odisha',
  email: 'm@manascharchi.com',
  secondaryEmail: 'charchimanas2018@gmail.com',
  contactNumber: '8260501911',
  phone: '(+91) 8260501911',
  avatarSmallUrl: '/manas-avatar-sm.png',
  avatarUrl: '/manas-avatar.jpg',
  resumeUrl: 'https://resume.manascharchi.com/',
  githubUsername: 'MANAS-CHARCHI',
  leetcodeUsername: 'MANAS-CHARCHI',
  collegeUrl: 'https://www.soa.ac.in/iter',
  collegeLogoUrl:
    'https://images.squarespace-cdn.com/content/v1/57713a8e2994cae381dd86fe/1510404984171-ODP67JSA35YQTMKZ6ATF/favicon.ico?format=100w',
  links: {
    github: 'https://github.com/MANAS-CHARCHI',
    linkedin: 'https://www.linkedin.com/in/manascharchi02/',
    leetcode: 'https://leetcode.com/MANAS-CHARCHI',
  },
};

export const EXPERIENCE: ExperienceItem[] = [
  {
    role: 'Software Engineer (Python AI Engineer)',
    company: 'Meritech Software Private Limited',
    companyUrl: 'https://meritechsolutions.com/',
    period: 'Nov 2024 – Present',
    location: 'Bengaluru, India',
    summaryMetrics: [
      { label: 'Connected Devices', value: '50,000+' },
      { label: 'Ingestion Rate', value: '~2,000 req/s' },
      { label: 'p99 Latency', value: '< 200ms' },
      { label: 'Tenants / Users', value: '3k+ / 80k+' },
    ],
    highlights: [
      {
        domain: 'High-Throughput Backend & IoT Platform',
        text: 'Built an end-to-end platform for 50,000+ devices sustaining ~2,000 req/sec data ingestion with sub-200ms p99 latency using Django, Redis, TimescaleDB, and distributed workers, including an admin dashboard and subscription-based device management.',
        tags: ['Python', 'Django', 'Redis', 'TimescaleDB'],
      },
      {
        domain: 'Multi-Tenant Auth & Database Engineering',
        text: 'Integrated secure multi-tenant API access using OAuth 2.0, JWT, RBAC, and Redis-backed single-session enforcement across 3k+ tenants and 80k+ users, alongside schema migrations and PostgreSQL / Oracle query optimization.',
        tags: ['OAuth 2.0', 'JWT', 'RBAC', 'PostgreSQL', 'Oracle'],
      },
      {
        domain: 'Agentic AI Customer Support (LangGraph)',
        text: 'Developed an agentic customer-support system with LangGraph, LangChain, and Anthropic APIs to classify ticket urgency, priority, and importance—evaluated on 400 labeled tickets at 90% F1 score.',
        tags: ['LangGraph', 'LangChain', 'Anthropic API', 'LLM Evals'],
      },
      {
        domain: 'Tool-Assisted Automation & Guardrails',
        text: 'Implemented tool-assisted response generation, guardrails, human-in-the-loop escalation, and SLA tracking to automate first responses for ~60% of incoming queries with role-based evaluation checks.',
        tags: ['Agentic AI', 'Guardrails', 'HITL', 'SLA Tracking'],
      },
      {
        domain: 'Graph-Based Edge ML & MCP Platform',
        text: 'Developing a graph-based ML platform using FastAPI to train, optimize, and deploy models across edge devices (mobile, CPU, GPU, microcontrollers) with image/audio pipelines, MCP integration, LLM workflow generation, and CLI/API tooling.',
        tags: ['FastAPI', 'MCP', 'Edge ML', 'LLM Workflows'],
      },
      {
        domain: 'Cloud, Docker & NGINX Operations',
        text: 'Managed AWS infrastructure, automated S3 backups, Dockerized service deployments, NGINX reverse-proxy routing, CI/CD pipelines, and centralized logging & monitoring.',
        tags: ['AWS', 'Docker', 'NGINX', 'CI/CD', 'S3'],
      },
    ],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    slug: 'vaultcity',
    title: 'Vault City',
    subtitle: 'Fast & Secure Personal File Finder',
    category: 'Vector Search',
    liveUrl: 'https://vaultcity.manascharchi.com/',
    githubUrl: 'https://github.com/MANAS-CHARCHI/Vaultcity.ai',
    summary:
      'Personal file finder built for fast, reliable retrieval using vector search, scanning every upload for viruses with ClamAV before storing it securely.',
    backContext: [
      'Fast and reliable personal file search powered by vector search indexing.',
      'Every uploaded file is scanned for viruses with ClamAV before storage.',
      'Stored securely on MinIO object storage deployed on Oracle Cloud.',
    ],
    metrics: [
      { label: 'Security', value: 'ClamAV Scan' },
      { label: 'Storage', value: 'MinIO · Oracle' },
    ],
    stack: [
      'Python',
      'FastAPI',
      'PostgreSQL',
      'Oracle Cloud',
      'ClamAV',
      'MinIO',
      'Vector Search',
      'Docker',
      'NGINX',
      'AWS',
    ],
    accentColor: '#22D3EE',
  },
  {
    slug: 'pylimitx',
    title: 'pylimitx',
    subtitle: 'Distributed Rate Limiting for Python',
    category: 'Rate Limiting',
    liveUrl: 'https://pylimitx.manascharchi.com/',
    githubUrl: 'https://github.com/MANAS-CHARCHI/pylimitx',
    summary:
      'Universal distributed rate-limiting Python package (2,500+ PyPI downloads) with native FastAPI & Django middleware.',
    backContext: [
      'Atomic Redis Lua scripts for Sliding Window & Token Bucket with Redlock coordination.',
      'Built-in fail-open circuit breaker that safely passes traffic if Redis goes offline.',
      'Standard X-RateLimit-* & Retry-After headers with drop-in decorators.',
    ],
    metrics: [
      { label: 'PyPI', value: '2,500+ Downloads' },
      { label: 'Backends', value: 'FastAPI & Django' },
    ],
    stack: ['Python', 'Redis Lua', 'Redlock', 'FastAPI', 'Django', 'NGINX'],
    accentColor: '#34D399',
  },
  {
    slug: 'ledger',
    title: 'Ledger',
    subtitle: 'Quick Finance & Expense Tracker',
    category: 'Quick Finance',
    liveUrl: 'https://ledger.manascharchi.space/',
    summary:
      'Installable mobile-first finance PWA built for rapid expense entry, category breakdowns, and real-time balance tracking.',
    backContext: [
      'Clean PWA experience engineered for sub-second daily transaction logging.',
      'Relational backend persistence with crisp responsive charts & balance summaries.',
      'Deployed behind Cloudflare & NGINX for fast global edge access.',
    ],
    metrics: [
      { label: 'Format', value: 'Installable PWA' },
      { label: 'Status', value: 'Live Prod' },
    ],
    stack: ['React', 'Python', 'PostgreSQL', 'PWA', 'NGINX', 'Cloudflare'],
    accentColor: '#818CF8',
  },
];

export const SKILL_NODES: SkillNode[] = [
  { id: 'python', label: 'Python', group: 'Backend & APIs', primary: true, description: 'Primary production language for APIs, workers, and AI pipelines' },
  { id: 'fastapi', label: 'FastAPI', group: 'Backend & APIs', primary: true, description: 'High-throughput async microservices, MCP servers, & ML APIs' },
  { id: 'django', label: 'Django / DRF', group: 'Backend & APIs', primary: true, description: '50k+ device IoT platform, multi-tenant RBAC & admin systems' },
  { id: 'flask', label: 'Flask', group: 'Backend & APIs', description: 'Lightweight REST APIs and webhook services' },
  { id: 'celery', label: 'Celery', group: 'Backend & APIs', description: 'Distributed async task queues & background ingestion workers' },
  { id: 'langgraph', label: 'LangGraph', group: 'AI & Agentic', primary: true, description: 'Stateful multi-step agent graphs with HITL & guardrails' },
  { id: 'langchain', label: 'LangChain', group: 'AI & Agentic', primary: true, description: 'Tool-calling chains, retrievers & structured output workflows' },
  { id: 'llm', label: 'LLM & AI Integration', group: 'AI & Agentic', primary: true, description: 'Anthropic Claude, OpenAI, prompt engineering & SLA automation' },
  { id: 'rag', label: 'RAG & Evals', group: 'AI & Agentic', description: 'Vector retrieval + 90% F1 labeled evaluation benchmarks' },
  { id: 'mcp', label: 'MCP / Agentic AI', group: 'AI & Agentic', description: 'Model Context Protocol tool servers & autonomous pipelines' },
  { id: 'postgresql', label: 'PostgreSQL', group: 'Databases', primary: true, description: 'Relational modeling, indexing, migrations & PgVector' },
  { id: 'oracle', label: 'Oracle DB', group: 'Databases', primary: true, description: 'Enterprise query tuning, PL/SQL & schema optimization' },
  { id: 'sqlite', label: 'SQLite', group: 'Databases', description: 'Embedded local stores, edge caches & lightweight services' },
  { id: 'timescaledb', label: 'TimescaleDB', group: 'Databases', description: 'Time-series telemetry ingestion at ~2,000 req/sec' },
  { id: 'redis', label: 'Redis & Lua', group: 'Databases', description: 'Distributed rate limiting, single-session locks & caching' },
  { id: 'chromadb', label: 'ChromaDB / PgVector', group: 'Databases', description: 'Semantic embeddings storage for RAG pipelines' },
  { id: 'aws', label: 'AWS (EC2, S3)', group: 'Cloud & DevOps', primary: true, description: 'Cloud infra, automated S3 backups, IAM & monitoring' },
  { id: 'docker', label: 'Docker', group: 'Cloud & DevOps', primary: true, description: 'Multi-container production orchestration & build pipelines' },
  { id: 'nginx', label: 'NGINX', group: 'Cloud & DevOps', primary: true, description: 'Reverse proxy, dynamic subdomain routing & SSL' },
  { id: 'cicd', label: 'CI/CD & GitHub', group: 'Cloud & DevOps', primary: true, description: 'GitHub Actions automated testing, builds & zero-downtime deploy' },
];

export const EDUCATION: EducationItem[] = [
  {
    degree: 'Master of Computer Applications (MCA)',
    institution: 'Institute of Technical Education and Research (ITER)',
    shortName: 'ITER · SOA University',
    university: "Siksha 'O' Anusandhan University",
    period: 'Aug 2022 – Jun 2024',
    cgpa: '9.12 / 10.0',
    location: 'Bhubaneswar, Odisha',
    url: 'https://www.soa.ac.in/iter',
  },
  {
    degree: 'Bachelor of Computer Applications (BCA)',
    institution: 'Institute of Technical Education and Research (ITER)',
    shortName: 'ITER · SOA University',
    university: "Siksha 'O' Anusandhan University",
    period: 'Jul 2019 – Jun 2022',
    cgpa: '8.50 / 10.0',
    location: 'Bhubaneswar, Odisha',
    url: 'https://www.soa.ac.in/iter',
  },
];

export const ACHIEVEMENTS = [
  {
    title: 'GATE CSE 2025 Qualified',
    badge: 'National Exam',
    detail: 'Qualified the Graduate Aptitude Test in Engineering (Computer Science & Engineering).',
  },
  {
    title: 'OJEE Rank 85',
    badge: 'State Top Rank',
    detail: 'Secured All-Odisha Rank 85 in the Odisha Joint Entrance Examination (OJEE).',
  },
  {
    title: 'Claude API & MCP Certifications',
    badge: 'Anthropic · 2026',
    detail: 'Building with the Claude API & Model Context Protocol (MCP) certifications.',
  },
  {
    title: '300+ DSA & 5 LeetCode Badges',
    badge: 'Problem Solving',
    detail: '286+ verified on LeetCode (MANAS-CHARCHI) with 5 earned algorithmic badges.',
  },
];

export const VERIFIED_FALLBACK_LEETCODE = {
  username: 'MANAS-CHARCHI',
  totalSolved: 286,
  easySolved: 145,
  mediumSolved: 115,
  hardSolved: 26,
  totalSubmissions: 526,
  ranking: 564012,
  badgesCount: 5,
  acceptanceRate: 54.4,
};

export const VERIFIED_FALLBACK_GITHUB = {
  login: 'MANAS-CHARCHI',
  publicRepos: 77,
  followers: 1,
  following: 2,
  totalStars: 3,
  joinedYear: '2023',
  bio: 'Software Engineer | Meritech Software Pvt. Ltd. | GATE CSE 2025 Qualified | Python, Django, FastAPI, LangGraph',
  topLanguages: [
    { name: 'Python', count: 34, color: '#3572A5' },
    { name: 'JavaScript / TS', count: 14, color: '#F1E05A' },
    { name: 'Jupyter', count: 6, color: '#DA5B0B' },
    { name: 'Go', count: 3, color: '#00ADD8' },
  ],
  activityBreakdown: [
    { label: 'Original Repos', value: '50+' },
    { label: 'Forks / Research', value: '25+' },
    { label: 'Primary Stack', value: 'Python / AI' },
    { label: 'Active Since', value: '2023' },
  ],
};
