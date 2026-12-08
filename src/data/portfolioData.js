export const PROFILE = {
  name: 'Piyush Kumar Singh',
  firstName: 'Piyush',
  handle: 'piyushkumar0707',
  headline: 'Backend, Full-Stack & AI Systems Engineer',
  subheadline:
    'Building concurrency-safe backends, real-time WebSocket systems, and production LLM pipelines.',
  location: 'Gwalior, India',
  phone: '+91-9893894132',
  email: '121piyush466mits@gmail.com',
  education: {
    institution: 'Madhav Institute of Technology and Science (MITS), Gwalior',
    degree: 'B.Tech in Information Technology (AI & Robotics)',
    period: '2023 – 2027',
    cgpa: '7.79 / 10',
  },
  links: {
    portfolio: 'https://piyush-singh.dev/',
    github: 'https://github.com/piyushkumar0707',
    linkedin: 'https://www.linkedin.com/in/piyush-kumar-singh-702360287/',
    leetcode: 'https://leetcode.com/u/piyushsingh_07/',
    gfg: 'https://www.geeksforgeeks.org/user/121piyushhcdy/',
    codingNinjas: 'https://www.naukri.com/code360/profile/piyushmits',
    codolio: 'https://codolio.com/profile/piyush_07',
  },
  resumes: [
    {
      id: 'fullstack',
      label: 'Full-Stack Developer',
      shortLabel: 'Full-Stack',
      description: 'React 18, Node.js, Express, FastAPI, MongoDB, Redis & AI pipelines',
      url: '/resumes/Piyush_Fullstack_Resume.pdf',
      fileName: 'Piyush_Kumar_Singh_Fullstack_Resume.pdf',
    },
    {
      id: 'backend',
      label: 'Backend Engineer',
      shortLabel: 'Backend',
      description: 'Distributed APIs, AES-256-GCM, Redis locks, atomic concurrency & CI/CD',
      url: '/resumes/Piyush_Backend_Resume.pdf',
      fileName: 'Piyush_Kumar_Singh_Backend_Resume.pdf',
    },
    {
      id: 'ai',
      label: 'AI / LLM Developer',
      shortLabel: 'AI / LLM',
      description: 'LLM post-training, Groq LLaMA, scikit-learn FastAPI & RAG workflows',
      url: '/resumes/Piyush_AI_Developer_Resume.pdf',
      fileName: 'Piyush_Kumar_Singh_AI_Resume.pdf',
    },
  ],
};

export const HERO_METRICS = [
  { value: 'AIR 254', label: 'AINCAT 2026', detail: '98.55%ile Naukri Young Turks' },
  { value: 'Top 3,000', label: 'Amazon ML Summer School', detail: '2026 Pan-India Shortlist' },
  { value: '#32 / 3,414', label: 'GSSoC 2025 (Top 1%)', detail: '48+ Merged PRs · 10+ Repos' },
  { value: '630+ DSA', label: 'Problem Solving', detail: '1,000+ GitHub contributions this year' },
];

export const EXPERIENCES = [
  {
    id: 'kommonify',
    role: 'AI Development Trainee',
    company: 'Kommonify Ventures',
    location: 'On-site',
    period: 'Sept 2026 – Present',
    badge: 'Current Role',
    tracks: ['all', 'ai', 'fullstack', 'backend'],
    summary:
      'Shipping production AI features for Kommon School’s dashboard across partner colleges and institutions.',
    bullets: [
      'Built the AI resume builder on Kommon School’s dashboard (server and client repos): students upload an existing resume and get an AI-polished full resume plus a one-page A4 version, deployed in production across partner colleges and institutions.',
      'Designed the one-page pipeline: lossless parser, deterministic priority-based space planner, single-call LLM writer (3 bullets, 110-char limit, no new facts), and a client-side render-and-measure loop that fits the page in 3–4 passes.',
      'Owned R&D and system design for a voice-first communication assessment, a CEFR-based English lab, and Versant-style tests.',
    ],
    skills: ['Node.js', 'React', 'LLM Pipelines', 'Prompt Engineering', 'PDF/A4 Layout', 'Voice AI R&D'],
  },
  {
    id: 'ethara',
    role: 'LLM Post-Training Intern',
    company: 'Ethara AI (Green Rider Technology LLP)',
    location: 'On-site',
    period: 'Dec 2025 – Feb 2026',
    badge: 'Verified Completion',
    tracks: ['all', 'ai'],
    summary:
      'Evaluated STEM LLM reasoning chains and authored ground-truth post-training correction justifications.',
    bullets: [
      'Evaluated 2,000+ STEM LLM responses over 6 weeks on Multimango against expert golden answers (~100/day).',
      'Diagnosed systematic failure patterns (multi-step reasoning errors, factual drift, prompt misinterpretation) and wrote structured correction justifications: root cause, correct reasoning chain, and ground-truth answer.',
    ],
    skills: ['LLM Evaluation', 'Post-Training', 'STEM Reasoning', 'Error Analysis', 'RLHF Workflows'],
  },
  {
    id: 'gssoc',
    role: 'Open Source Contributor',
    company: 'GirlScript Summer of Code (GSSoC)',
    location: 'Remote',
    period: 'Aug 2025 – Nov 2025',
    badge: 'Rank #32 / 3,414 · Top 1%',
    tracks: ['all', 'backend', 'fullstack'],
    summary:
      'Top 1% national open-source contributor delivering production authentication, RBAC, and query optimization.',
    bullets: [
      'Ranked #32 of 3,414+ contributors (Top 1%) with 48+ merged PRs across 10+ repositories and 5,000+ lines of code.',
      'Implemented the auth backend for a classroom platform (6 merged PRs): core auth APIs, JWT authentication, RBAC middleware, and user profiles, replacing a session-cookie approach with known security gaps.',
      'Optimized REST endpoints and MongoDB query plans using compound indexes and N+1 query elimination.',
    ],
    skills: ['Node.js', 'Express', 'MongoDB', 'JWT', 'RBAC', 'Open Source'],
  },
];

export const PROJECTS = [
  {
    id: 'mediqueue',
    title: 'MediQueue',
    subtitle: '3-Role Healthcare Operations & Encrypted Health-Vault',
    tracks: ['all', 'backend', 'fullstack', 'ai'],
    featured: true,
    year: '2025',
    bench: [
      { label: 'Avg query latency · 150K records', before: 79.7, after: 5.3, unit: 'ms', delta: '−93%' },
    ],
    summary:
      'Production-engineered healthcare platform combining atomic appointment queueing, AES-256-GCM envelope-encrypted medical records, Socket.io alerts, and PII-redacted Groq LLaMA triage.',
    metrics: [
      { value: '93% faster', label: 'Query latency (79.7 → 5.3 ms on 150K records)' },
      { value: '1,000 / 1,000', label: 'Unique atomic queue numbers under concurrency' },
      { value: '600 / 600', label: 'Authenticated Socket.io alerts (120 clients)' },
      { value: '32+ CI tests', label: 'Lint, Jest, integration & Playwright smoke' },
    ],
    highlights: [
      'Built a 12-module Node/Express backend (10 Mongoose models) with Redis-backed rate limiting, a 60s Redis auth cache with MongoDB fallback, queued silent JWT refresh on 401s, and Redis SET NX EX cron leases.',
      'Encrypted Health-Vault uploads with AES-256-GCM (per-record keys wrapped by a master key, record/file IDs as AAD), verified by round-trip and tamper-rejection tests, alongside consent-scoped doctor access and opt-in TOTP MFA.',
      'Built advisory Groq LLaMA symptom triage and PDF/image record summarization (llama-3.1-8b / llama-4-scout multimodal) with regex PII redaction, Redis quotas, audit logging, and 8s timeout fallbacks.',
    ],
    architecture: {
      title: 'MediQueue — Security, Concurrency & AI Triage Architecture',
      decisions: [
        {
          area: 'Envelope Encryption (Health-Vault)',
          detail:
            'Each uploaded medical file gets a unique data key encrypted with AES-256-GCM using a master key. Record & file IDs are bound as Additional Authenticated Data (AAD), preventing ciphertext swapping and verified via tamper-rejection tests.',
        },
        {
          area: 'Atomic Queue Counters & Cron Leases',
          detail:
            'Per-doctor queue numbering uses atomic MongoDB updates verified at 1,000/1,000 uniqueness under concurrent load. Background cron jobs acquire distributed Redis SET NX EX leases to prevent duplicate execution.',
        },
        {
          area: 'Query & Auth Performance',
          detail:
            'Compound indexes reduced average query latency by 93% (79.7 ms → 5.3 ms) across 150,000 synthetic records, paired with a 60s Redis auth cache and MongoDB fallback.',
        },
        {
          area: 'PII-Redacted Advisory LLM Pipeline',
          detail:
            'User symptoms and medical PDFs pass through regex PII redaction before hitting Groq LLaMA (3.1-8b / 4-scout multimodal), enforced by Redis quotas, audit logs, and an 8-second timeout fallback.',
        },
      ],
    },
    tech: [
      'React 18',
      'Zustand',
      'Node.js',
      'Express',
      'MongoDB',
      'Redis',
      'Socket.io',
      'AES-256-GCM',
      'Groq LLaMA',
      'GitHub Actions',
    ],
    github: 'https://github.com/piyushkumar0707/MediQueue',
    live: 'https://medi-queue-ten.vercel.app/',
  },
  {
    id: 'travira',
    title: 'Travira',
    subtitle: '3-Service Tourist Safety & ML Risk-Scoring Platform',
    tracks: ['all', 'backend', 'fullstack', 'ai'],
    featured: true,
    year: '2025',
    bench: [
      { label: 'Location-update throughput', before: 22, after: 49, unit: 'req/s', delta: '2.2×', higher: true },
      { label: 'p95 latency · 10 clients', before: 549, after: 289, unit: 'ms', delta: '−47%' },
    ],
    summary:
      'Multi-service safety platform streaming live geolocation and panic alerts to officer dashboards, backed by a Random Forest FastAPI scoring service and atomic race-condition fixes.',
    metrics: [
      { value: '2.2x', label: 'Throughput gain (22 → 49 req/s)' },
      { value: '47% lower', label: 'p95 latency (549 → 289 ms at 10 clients)' },
      { value: '0% races', label: 'Fixed 69–79% VersionError 500s at 5 clients' },
      { value: '41 CI tests', label: 'Shared HS256 JWT, RBAC & ownership checks' },
    ],
    highlights: [
      'Built a 3-service architecture (Node/Express + two FastAPI services for 200-tree Random Forest safety scoring and ReportLab PDFs) with shared HS256 JWT auth, server-side RBAC, ownership checks, and rate limits.',
      'Fixed a Mongoose VersionError race (69–79% HTTP 500s at 5 concurrent clients) and a panic-status overwrite bug using atomic findOneAndUpdate pipelines ($cond) with regression tests.',
      'Raised location-update throughput 2.2x (22 → 49 req/s) and cut p95 latency 47% (549 → 289 ms) in a local Docker benchmark by setting single-row Random Forest inference to n_jobs=1 with identical outputs across 500 test inputs.',
    ],
    architecture: {
      title: 'Travira — Microservice Boundaries & Concurrency Fixes',
      decisions: [
        {
          area: 'Single-Row ML Inference Bottleneck',
          detail:
            'Profiling the 200-tree Random Forest FastAPI service in Docker revealed thread-pool overhead from n_jobs=-1 on single-row predictions. Switching to n_jobs=1 raised throughput 2.2x (22 → 49 req/s) and cut p95 latency 47% with identical outputs across 500 inputs.',
        },
        {
          area: 'Atomic State Machine ($cond)',
          detail:
            'Concurrent tourist location updates caused Mongoose VersionError 500s (69–79% failure rate at 5 clients) and panic-status overwrites. Replaced read-modify-write with atomic findOneAndUpdate pipelines using $cond.',
        },
        {
          area: 'Cross-Service Security Boundary',
          detail:
            'Node/Express and both FastAPI services share HS256 JWT verification, server-side RBAC (Tourist, Officer, Admin), and resource ownership checks, validated by 41 automated CI tests.',
        },
      ],
    },
    tech: [
      'React',
      'Vite',
      'Node.js',
      'Express',
      'FastAPI',
      'scikit-learn',
      'MongoDB',
      'Socket.io',
      'Docker',
      'GitHub Actions',
    ],
    github: 'https://github.com/piyushkumar0707/sih-dashboard-test-1',
    live: 'https://travira-iota.vercel.app/',
  },
  {
    id: 'tutorai',
    title: 'Tutor-AI',
    subtitle: 'Streaming RAG Learning & Adaptive Quiz Platform',
    tracks: ['all', 'ai', 'fullstack'],
    featured: false,
    summary:
      'AI-powered tutoring platform with Server-Sent Events (SSE) token streaming, RAG document retrieval, adaptive difficulty quizzes, and PDF assignment generation.',
    metrics: [
      { value: 'SSE', label: 'Real-time token streaming via Groq' },
      { value: 'RAG', label: 'Context-aware document retrieval' },
      { value: 'Adaptive', label: 'Session-persisted difficulty engine' },
      { value: 'PDF', label: 'Automated assignment generator' },
    ],
    highlights: [
      'Implemented Server-Sent Events (SSE) streaming for low-latency AI tutoring responses powered by Groq API.',
      'Built RAG-based document retrieval and an adaptive quiz engine with session persistence, JWT auth, and rate limiting.',
    ],
    architecture: null,
    tech: ['React.js', 'Express.js', 'MongoDB', 'Groq API', 'SSE', 'RAG', 'JWT'],
    github: 'https://github.com/piyushkumar0707/TUTOR-AI',
    live: 'https://tutor-ai-nu.vercel.app/',
  },
  {
    id: 'taskflow',
    title: 'TaskFlow',
    subtitle: 'RBAC Project & Kanban Workflow Platform',
    tracks: ['all', 'fullstack', 'backend'],
    featured: false,
    summary:
      'Full-stack project and task management system featuring role-based access control across Admin, Manager, and Member roles with modular Express services.',
    metrics: [
      { value: 'RBAC', label: 'Admin, Manager & Member roles' },
      { value: 'JWT', label: 'Protected routes & persistent sessions' },
      { value: 'Modular', label: 'Route / Controller / Service layers' },
      { value: 'Kanban', label: 'Status, assignments & deadlines' },
    ],
    highlights: [
      'Architected clean route/controller/service separation with JWT session auth and role-based permissions.',
      'Built responsive Kanban workflows for task CRUD, team assignments, deadline tracking, and dashboard analytics.',
    ],
    architecture: null,
    tech: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'JWT', 'Tailwind CSS'],
    github: 'https://github.com/piyushkumar0707/TaskFlow',
    live: 'https://task-flow-two-liard.vercel.app/login',
  },
];

export const SKILL_GROUPS = [
  {
    title: 'Backend & Distributed Systems',
    tracks: ['backend', 'fullstack'],
    items: [
      'Node.js',
      'Express.js',
      'FastAPI',
      'REST APIs',
      'WebSocket / Socket.io',
      'JWT & Refresh Rotation',
      'RBAC & Ownership Checks',
      'Rate Limiting',
      'AES-256-GCM',
      'TOTP MFA',
    ],
  },
  {
    title: 'AI, LLM & ML Engineering',
    tracks: ['ai'],
    items: [
      'LLM Post-Training & Evaluation',
      'Prompt Engineering',
      'Groq LLaMA (3.1 / 4 Scout)',
      'RAG & SSE Streaming',
      'PII Redaction',
      'scikit-learn (Random Forest)',
      'Python',
    ],
  },
  {
    title: 'Frontend & Product UI',
    tracks: ['fullstack'],
    items: ['React 18', 'JavaScript (ES2022+)', 'Tailwind CSS', 'Zustand', 'Vite', 'Playwright'],
  },
  {
    title: 'Databases, DevOps & Core CS',
    tracks: ['backend', 'fullstack', 'ai'],
    items: [
      'MongoDB (Indexing, Aggregation)',
      'Redis (Caching, SET NX EX)',
      'MySQL',
      'Docker',
      'GitHub Actions CI',
      'C++ & DSA',
      'OOP / DBMS / OS / CN',
    ],
  },
];

export const ACHIEVEMENTS = [
  {
    title: 'Amazon ML Summer School 2026',
    badge: 'Top 3,000 Pan-India',
    detail:
      'Shortlisted among the top 3,000 students across India; completed the integrated ML program and received a Letter of Acknowledgement.',
  },
  {
    title: 'AINCAT 2026 — All India Rank 254',
    badge: 'AIR 254',
    detail: 'Achieved All India Rank 254 in the national-level aptitude and technical assessment.',
  },
  {
    title: 'Naukri Campus Young Turks 2025',
    badge: '98.55 Percentile',
    detail: 'Scored 98.55 percentile among 500,000+ participants nationwide.',
  },
  {
    title: 'GSSoC 2025 Top 1% Contributor',
    badge: 'Rank #32 / 3,414+',
    detail: 'Merged 48+ pull requests across 10+ repositories, contributing 5,000+ lines of production code.',
  },
  {
    title: 'Competitive Coding & DSA',
    badge: '630+ Problems',
    detail: '280+ on LeetCode (100-Day Badge), 200+ on GeeksforGeeks (176th Inst. Rank), 150+ on Coding Ninjas, 1,000+ GitHub contributions in the last year.',
  },
  {
    title: 'CodeClash — DSA MasterMind & CodeSprint',
    badge: '81st & 190th / 6,999+',
    detail: '81st Rank (Top 1.5%) in DSA MasterMind and 190th Rank in CodeSprint Final among 6,999+ competitors.',
  },
];

export const CERTIFICATIONS = [
  {
    title: 'OCI 2025 Generative AI Professional',
    issuer: 'Oracle University',
    date: 'Oct 2025',
    link: 'https://catalog-education.oracle.com/ords/certview/sharebadge?id=89A6B4FFD84462B69642F0742A7C82A3EE953B34AAF1A909240F9483426A2AF3',
  },
  {
    title: 'OCI 2025 AI Foundations Associate',
    issuer: 'Oracle University',
    date: 'Sep 2025',
    link: 'https://catalog-education.oracle.com/ords/certview/sharebadge?id=DDF1498F3C03E2F5E7390AC91CE0C39E26BA42BBC06B50A23C351B7DF88CACE1',
  },
  {
    title: 'Oracle Fusion AI Agent Studio Foundations',
    issuer: 'Oracle University',
    date: 'Dec 2025',
    link: null,
  },
  {
    title: 'Postman API Fundamentals Student Expert',
    issuer: 'Postman',
    date: 'Sep 2025',
    link: 'https://badgr.com/public/assertions/NW1Y1z-lSkqoaSV0CYAXYg',
  },
  {
    title: 'OpenCV Bootcamp (100% Grade)',
    issuer: 'OpenCV University',
    date: 'Jan 2026',
    link: null,
  },
  {
    title: 'GfG 160 Days of Problem Solving',
    issuer: 'GeeksforGeeks',
    date: 'May 2025',
    link: 'https://media.geeksforgeeks.org/courses/certificates/13ab697fc9d09addbe68a46d0177a6b8.pdf',
  },
];

/* Certificate gallery: images live in /public/certs (<id>.webp full size, <id>-thumb.webp preview). */
const ORACLE_GENAI = 'https://catalog-education.oracle.com/ords/certview/sharebadge?id=89A6B4FFD84462B69642F0742A7C82A3EE953B34AAF1A909240F9483426A2AF3';
const ORACLE_FOUNDATIONS = 'https://catalog-education.oracle.com/ords/certview/sharebadge?id=DDF1498F3C03E2F5E7390AC91CE0C39E26BA42BBC06B50A23C351B7DF88CACE1';

export const CERT_CATEGORIES = ['All', 'Ranks & awards', 'Experience', 'AI & cloud', 'Engineering'];

export const CERT_GALLERY = [
  { id: 'amazon-ml', title: 'Amazon ML Summer School 2026', issuer: 'Amazon', date: 'Aug 2026', category: 'Ranks & awards', w: 720, h: 509 },
  { id: 'gssoc-top50', title: 'GSSoC 2025 — Top 50 Contributor', issuer: 'GirlScript Foundation', date: '2025', category: 'Ranks & awards', w: 720, h: 509 },
  { id: 'ethara-internship', title: 'LLM Post-Training Internship', issuer: 'Ethara AI', date: 'Feb 2026', category: 'Experience', w: 556, h: 720 },
  { id: 'oracle-genai-pro', title: 'OCI 2025 Generative AI Professional', issuer: 'Oracle', date: 'Oct 2025', category: 'AI & cloud', link: ORACLE_GENAI, w: 720, h: 556 },
  { id: 'naukri-young-turks', title: 'Young Turks 2025 — 98.55 percentile', issuer: 'Naukri Campus', date: 'Sep 2025', category: 'Ranks & awards', w: 720, h: 518 },
  { id: 'aincat-254', title: 'All India NCAT 2026 — AIR 254', issuer: 'Naukri Campus', date: 'May 2026', category: 'Ranks & awards', w: 720, h: 215 },
  { id: 'oracle-ai-foundations', title: 'OCI 2025 AI Foundations Associate', issuer: 'Oracle', date: 'Sep 2025', category: 'AI & cloud', link: ORACLE_FOUNDATIONS, w: 720, h: 556 },
  { id: 'codeclash-81', title: 'CodeClash DSA MasterMind — Rank 81', issuer: 'Lets Code · Unstop', date: '', category: 'Ranks & awards', w: 720, h: 509 },
  { id: 'oracle-fusion-agent', title: 'Fusion AI Agent Studio Foundations', issuer: 'Oracle', date: 'Dec 2025', category: 'AI & cloud', w: 720, h: 556 },
  { id: 'codeclash-190', title: 'CodeClash CodeSprint Final — Rank 190', issuer: 'Lets Code · Unstop', date: '', category: 'Ranks & awards', w: 720, h: 509 },
  { id: 'opencv', title: 'OpenCV Bootcamp — 100% grade', issuer: 'OpenCV University', date: 'Jan 2026', category: 'AI & cloud', w: 720, h: 504 },
  { id: 'gssoc-badges', title: 'GSSoC 2025 badges', issuer: 'GirlScript Foundation', date: '2025', category: 'Ranks & awards', w: 720, h: 464 },
  { id: 'postman', title: 'Postman API Fundamentals Student Expert', issuer: 'Postman', date: 'Sep 2025', category: 'Engineering', link: 'https://badgr.com/public/assertions/NW1Y1z-lSkqoaSV0CYAXYg', w: 720, h: 545 },
  { id: 'gfg-160', title: 'GfG 160 Days of Problem Solving', issuer: 'GeeksforGeeks', date: 'May 2025', category: 'Engineering', link: 'https://media.geeksforgeeks.org/courses/certificates/13ab697fc9d09addbe68a46d0177a6b8.pdf', w: 720, h: 509 },
];
