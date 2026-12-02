export const profile = {
  initials: 'LDOC',
  name: 'Luis David Oropeza Cordova',
  nameLines: ['Luis David', 'Oropeza Cordova'],
  title: 'Software Engineer',
  location: 'Cochabamba, Bolivia',
  tagline: 'Cochabamba, Bolivia — Full-stack · Backend focus',
  summary:
    'Software engineer building business and enterprise applications — API design, relational modeling and event-driven systems with .NET and Spring Boot, plus Angular and React on the front.',
};

export const nav = [
  { href: '#about', label: 'About' },
  { href: '#projects', label: 'Projects' },
  { href: '#career', label: 'Career' },
  { href: '#education', label: 'Education' },
  { href: '#certificates', label: 'Certificates' },
  { href: '#contact', label: 'Contact' },
];

export const stats = [
  { value: '3', label: 'Engineering roles since 2025' },
  { value: '2', label: 'Products in progress' },
  { value: '6', label: 'Courses completed in 2026' },
  { value: 'B.Sc.', label: 'Systems Engineering, UMSS' },
];

export const about = {
  heading: 'Backend at heart, full stack in practice',
  paragraphs: [
    'At NICE I worked inside a large legacy .NET monolith — delivering user stories, refactoring deprecated APIs and helping migrate the frontend to Angular. At CIN I contributed to system design and architecture, and introduced RabbitMQ for reliable communication between core business systems.',
    'Today I lead a small team building applications for the market, and I use AI agents and Claude Code to speed up everyday engineering work.',
  ],
  languages: 'Spanish — native · English — intermediate (B1)',
};

export const skills = [
  { area: 'Backend', items: ['.NET', 'C#', 'Spring Boot', 'Java', 'REST APIs'] },
  { area: 'Data & messaging', items: ['SQL Server', 'PostgreSQL', 'Redis', 'MongoDB', 'RabbitMQ'] },
  { area: 'Frontend', items: ['Angular', 'React', 'TypeScript', 'JavaScript'] },
  { area: 'Mobile', items: ['React Native', 'Flutter'] },
  { area: 'Cloud & QA', items: ['Docker', 'AWS', 'GitHub Actions', 'Playwright', 'Selenium'] },
  { area: 'AI tooling', items: ['Claude Code', 'AI agents', 'Orchestration'] },
];

export const projects = [
  {
    name: 'Pulso',
    kind: 'Medical agenda',
    description:
      'Scheduling platform for independent doctors, private practices and clinics, with a dedicated microservice for automated WhatsApp messages and notifications.',
    stack: ['Spring Boot', 'JPA', 'Flyway', 'PostgreSQL', 'Angular', 'JWT'],
    url: 'https://github.com/luisoropeza',
  },
  {
    name: 'MiBus',
    kind: 'Real-time tracking · WIP',
    description:
      'Live bus locations for passengers and drivers: an Angular portal for bus-line administrators and a Flutter app for drivers and riders, on a geospatial backend.',
    stack: ['.NET', 'Redis', 'PostGIS', 'Angular', 'Flutter'],
    url: 'https://github.com/luisoropeza',
  },
];

export const jobs = [
  {
    dates: 'Jul 2026 — Present',
    company: 'Independent / Personal Projects',
    role: 'Software Engineer',
    points: [
      'Building full-stack applications with Java / Spring Boot, C# / .NET and Angular, focused on scalable architecture and clean code.',
      'Orchestrating AI agents with Claude Code and modern IDEs like Orca Dev to accelerate development.',
      'Leading a small team building applications to launch to market.',
    ],
  },
  {
    dates: 'Nov 2025 — Jun 2026',
    company: 'NICE Ltd.',
    role: 'Software Engineer · Enterprise Software',
    points: [
      'Contributed to a large-scale legacy .NET monolith, supporting refactoring and resolving bugs across the codebase.',
      'Helped migrate the frontend from the monolith to Angular, fixing issues during the transition.',
      'Automated test cases with Selenium and Playwright, running regression suites across release cycles.',
      'Built custom AI agents and skills with Claude Code to automate repetitive team workflows.',
    ],
  },
  {
    dates: 'Feb 2025 — Oct 2025',
    company: 'CIN',
    role: 'Software Engineer · Beverage Distribution',
    points: [
      'Designed and maintained SQL Server and PostgreSQL databases for purchases, sales, distribution, inventory and HR.',
      'Implemented event-driven inter-system communication with RabbitMQ for reliable message exchange.',
      'Developed backend services in Java / Kotlin + Spring Boot and C# + .NET, with React + TypeScript frontends.',
    ],
  },
];

export const education = [
  {
    dates: '2017 — 2024',
    title: 'B.Sc. in Systems Engineering',
    detail: 'Universidad Mayor de San Simón · Cochabamba, Bolivia',
  },
  {
    dates: '2023 — 2024',
    title: 'Postgraduate Diploma in Enterprise Software Development',
    detail: 'Universidad Mayor de San Simón · Specialization in Spring Boot, React.js and PostgreSQL',
  },
];

export const certificates = [
  { issuer: 'LinkedIn Learning', year: '2026', title: 'Hands-On Advanced SQL Server: Strategies and Techniques' },
  { issuer: 'LinkedIn Learning', year: '2026', title: 'AI-Powered Software Development: Coding, Testing, and System Design' },
  { issuer: 'LinkedIn Learning', year: '2026', title: 'C# and .NET Essential Training' },
  { issuer: 'LinkedIn Learning', year: '2026', title: 'Creating Spring Boot Microservices' },
  { issuer: 'Platzi', year: '2026', title: 'Introduction to AWS: Cloud Computing Fundamentals' },
  { issuer: 'Platzi', year: '2026', title: 'Introduction to AWS: Compute, Storage, and Databases' },
];

export const nextCertificate = 'Next: AWS Certified Cloud Practitioner — exam in preparation.';

export const contact = {
  heading: "Let's build something together",
  intro: "Open to full-time roles and freelance projects. Send a message and I'll get back to you soon.",
  email: 'luisdavid.ingsis@gmail.com',
  links: [
    { label: 'Email', text: 'luisdavid.ingsis@gmail.com', href: 'mailto:luisdavid.ingsis@gmail.com' },
    { label: 'Phone', text: '+591 627 01575', href: 'tel:+59162701575' },
    { label: 'LinkedIn', text: 'luis-david-oropeza-cordova', href: 'https://linkedin.com/in/luis-david-oropeza-cordova' },
    { label: 'GitHub', text: 'luisoropeza', href: 'https://github.com/luisoropeza' },
  ],
};
