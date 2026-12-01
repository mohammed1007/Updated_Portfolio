export const profile = {
  name: 'Mohammed Shaaban Mahmoud',
  shortName: 'Mohammed',
  monogram: 'MS',
  domain: 'mohammedshaaban.online',
  title: 'Computer & AI Engineering Student',
  headline: 'Building resilient systems, compilers, AI workflows, and fluid web software.',
  subheadline:
    'Dual-degree Computer & Artificial Intelligence Engineering student at Ain Shams University & University of East London—combining low-level systems engineering, AI agent evaluation, and cloud-backed full-stack builds.',
  location: 'Cairo, Egypt',
  phone: '+20 112 008 0093',
  university: 'Ain Shams University & University of East London',
  degree: 'B.S. in Computer and Artificial Intelligence Engineering (Dual Degree)',
  coursework: [
    'Data Structures',
    'Algorithms',
    'Complexity',
    'Operating Systems',
    'Database Systems',
    'Compiler Design',
    'MIPS Assembly',
  ],
  availability: 'AI Agent Evaluator & Full-Stack Builder',
  email: 'shaabanm457@gmail.com',
  // Optional: get a free access key at https://web3forms.com to receive form messages directly in your inbox
  web3formsKey: '',
  // Optional: drop your PDF inside /public and set e.g. '/Mohammed_Shaaban_CV.pdf'
  cvPdfUrl: '',
  socials: {
    github: 'https://github.com/mohammed1007',
    linkedin: 'https://linkedin.com/in/mohammedshaaban',
  },
  quickStats: [
    { label: 'Degree', value: 'Computer & AI Eng.' },
    { label: 'Program', value: 'ASU × UEL Dual' },
    { label: 'Focus', value: 'Systems, AI & Web' },
    { label: 'Base', value: 'Cairo, EG' },
  ],
};

export const projectCategories = ['All', 'Systems & Compilers', 'AI & Data', 'Cloud & Databases'];

export const projects = [
  {
    id: 'cpp-load-balancer',
    title: 'C++ Load Balancer',
    category: 'Systems & Compilers',
    year: 'Aug. 2026',
    tagline: 'Multi-server socket load balancer engineered with C++ concurrency to minimize latency.',
    summary:
      'Built a load balancer using raw sockets and concurrency primitives to distribute incoming client requests across multiple backend servers while preventing single-node overload.',
    highlights: [
      'Implemented concurrent request handling using C++ sockets and multithreading',
      'Refined request routing strategies to reduce tail latency across backend nodes',
      'Balanced server workloads dynamically to avoid overloading individual instances',
    ],
    stack: ['C++', 'Sockets', 'Concurrency', 'Networking'],
    liveUrl: '',
    repoUrl: 'https://github.com/mohammed1007/cpp-load-balancer',
  },
  {
    id: 'tiny-compiler',
    title: 'TINY Language Compiler',
    category: 'Systems & Compilers',
    year: 'Mar. 2026',
    tagline: 'Lexical analyzer and syntax parser written in C# for the TINY programming language.',
    summary:
      'Designed and implemented the front-end compiler pipeline for the TINY language in C#, transforming raw source streams into verified syntax structures.',
    highlights: [
      'Built a deterministic lexical analyzer (scanner) in C# to tokenize TINY source code',
      'Implemented recursive-descent parsing to validate grammar and program syntax',
      'Structured clear token and syntax error reporting for language diagnostics',
    ],
    stack: ['C#', 'Compiler Design', 'Lexing', 'Parsing'],
    liveUrl: '',
    repoUrl: 'https://github.com/mohammed1007/TINY-Compiler-CSharp',
  },
  {
    id: 'java-rules-engine',
    title: 'Enterprise Validation Rules Engine',
    category: 'Systems & Compilers',
    year: 'Apr. 2026',
    tagline: 'Polymorphic Java rules engine using the Strategy pattern for dynamic transaction checks.',
    summary:
      'Architected an extensible validation framework in Java that decouples business validation rules from core transaction processing.',
    highlights: [
      'Applied the Strategy design pattern to isolate validation rules cleanly',
      'Built polymorphic interfaces so rules can be composed and swapped dynamically',
      'Improved maintainability and testability across multi-rule transaction pipelines',
    ],
    stack: ['Java', 'OOP', 'Design Patterns', 'Strategy Pattern'],
    liveUrl: '',
    repoUrl: 'https://github.com/mohammed1007/java-rules-engine',
  },
  {
    id: 'cloud-infrastructure',
    title: 'Cloud-Hosted Infrastructure',
    category: 'Cloud & Databases',
    year: 'Mar. 2026',
    tagline: 'Production Linux + Nginx + MySQL cloud stack deployed on AWS for engineering apps.',
    summary:
      'Provisioned and hardened cloud server infrastructure on AWS to host full-stack software engineering projects and custom web applications.',
    highlights: [
      'Configured Nginx reverse proxying and request routing on Ubuntu Linux',
      'Integrated MySQL as the persistent relational application database',
      'Diagnosed backend issues and patched server vulnerabilities for network stability',
    ],
    stack: ['AWS', 'Linux', 'Nginx', 'MySQL'],
    liveUrl: '',
    repoUrl: 'https://github.com/mohammed1007',
  },
  {
    id: 'biomedical-pipeline',
    title: 'Biomedical Data Extraction Pipeline',
    category: 'AI & Data',
    year: 'Oct. 2025',
    tagline: 'Python literature-mining pipeline supporting biomedical research at Enactus ASU.',
    summary:
      'Automated extraction and structuring of technical data from scientific literature to accelerate biomedical research validation at Enactus Ain Shams University.',
    highlights: [
      'Parsed and extracted structured findings from scientific biomedical publications',
      'Normalized research datasets to support feasibility modeling and validation',
      'Reduced manual literature review overhead for the Enactus research team',
    ],
    stack: ['Python', 'Data Extraction', 'Research', 'Enactus ASU'],
    liveUrl: '',
    repoUrl: 'https://github.com/mohammed1007',
  },
  {
    id: 'astar-pathfinding',
    title: 'A* Pathfinding Engine',
    category: 'AI & Data',
    year: '2026',
    tagline: 'Heuristic search and optimal pathfinding implementation in Python.',
    summary:
      'Implemented the A* search algorithm in Python to explore optimal shortest-path traversal, heuristic tuning, and state-space exploration.',
    highlights: [
      'Implemented A* priority-queue search with admissible heuristic evaluation',
      'Modeled grid/graph constraints and obstacle navigation cleanly in Python',
      'Built modular search primitives suitable for AI planning experiments',
    ],
    stack: ['Python', 'Algorithms', 'A* Search', 'AI'],
    liveUrl: '',
    repoUrl: 'https://github.com/mohammed1007/A-Star-Pathfinding-Engine',
  },
];

export const timeline = [
  {
    period: 'Oct. 2026 — Present',
    role: 'AI Agent Evaluator',
    org: 'Harmony Games',
    description:
      'Designing challenging evaluation tasks to test whether AI agents can complete specific objectives, executing agent runs, and diagnosing exact failure modes.',
    tags: ['AI Agents', 'Evaluation', 'Benchmarking'],
  },
  {
    period: 'Oct. 2025 — Present',
    role: 'Freelance AI Data Trainer & Technical Writer',
    org: 'Outlier AI • Remote',
    description:
      'Evaluating and labeling high-signal training datasets, reviewing model-generated code outputs, and authoring clear technical documentation.',
    tags: ['RLHF / Eval', 'Code Review', 'Technical Writing'],
  },
  {
    period: 'Jan. 2024 — Present',
    role: 'Freelance Web & Cloud Developer',
    org: 'Self-employed • Remote',
    description:
      'Building and deploying full-stack web applications and custom WordPress sites, diagnosing backend issues, patching server vulnerabilities, and owning client delivery end-to-end.',
    tags: ['Next.js / Node.js', 'AWS / Linux', 'Nginx & MySQL'],
  },
  {
    period: 'Dual Degree • Cairo, Egypt',
    role: 'B.S. in Computer and Artificial Intelligence Engineering',
    org: 'Ain Shams University & University of East London',
    description:
      'Core coursework in Data Structures, Algorithms, Complexity, Operating Systems, Database Systems, Compiler Design, and MIPS Assembly.',
    tags: ['Operating Systems', 'Compilers', 'Algorithms', 'Databases'],
  },
];

export const skillGroups = [
  {
    title: 'Languages',
    items: ['C++', 'C#', 'Python', 'SQL', 'T-SQL', 'Java', 'JavaScript'],
  },
  {
    title: 'Frameworks & APIs',
    items: ['FastAPI', 'Next.js', 'Node.js', 'React', 'REST APIs'],
  },
  {
    title: 'Infrastructure & Tools',
    items: ['AWS', 'Linux', 'Nginx', 'MySQL', 'Git', 'SSMS', 'VS Code'],
  },
];
