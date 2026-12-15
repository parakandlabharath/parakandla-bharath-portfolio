// Single source of truth for portfolio copy.
// Strictly follows the facts provided by Parakandla Bharath.
// Any modest drafted elaboration is marked with a DRAFT: verify comment.

export interface NavItem {
  id: string;
  number: string;
  label: string;
}

export interface SpecCardItem {
  label: string;
  value: string;
  detail: string;
}

export interface ProjectData {
  id: string;
  index: string;
  flagship?: boolean;
  title: string;
  tagline: string;
  tech: string[];
  problem: string;
  approach: string;
  flowSteps: string[];
  decisions: string;
  nextImprovement: string;
  sourceUrl?: string;
  liveUrl?: string;
  demoType?: 'kanban' | 'price';
  draftNote?: string;
}

export interface SkillGroup {
  number: string;
  title: string;
  skills: { name: string; usage: string }[];
}

export interface TimelineItem {
  kind: 'Internship' | 'Education';
  period: string;
  title: string;
  organization: string;
  location: string;
  summary: string;
  draftNote?: string;
}

export interface CertificationItem {
  provider: string;
  status: string;
  note: string;
}

export interface PrincipleItem {
  number: string;
  title: string;
  description: string;
}

export interface MoreWorkItem {
  name: string;
  summary: string;
  repoUrl: string;
  draftNote?: string;
}

export const PROFILE = {
  monogram: 'PB',
  name: 'Parakandla Bharath',
  roleLine: 'Java Full-Stack · Backend Developer',
  availability: 'Open to entry-level roles',
  kicker: '// JAVA · SPRING BOOT · REST APIs',
  location: 'Guntur, Andhra Pradesh, India',
  timezone: 'Guntur · IST (UTC+5:30)',
  degree: 'B.Tech CSE (2022–2026)',
  college: 'K K R & K S R Institute of Technology and Sciences',
  collegeLocation: 'Vinjanampadu',
  primaryLanguage: 'Java',
  githubUrl: 'https://github.com/parakandlabharath',
  linkedinUrl: 'https://www.linkedin.com/in/bharath-kumar-181316296/',
  resumeUrl: '/resume.pdf',
};

export const NAV_ITEMS: NavItem[] = [
  { id: 'projects', number: '01', label: 'Projects' },
  { id: 'skills', number: '02', label: 'Skills' },
  { id: 'experience', number: '03', label: 'Experience' },
  { id: 'about', number: '04', label: 'About' },
  { id: 'contact', number: '05', label: 'Contact' },
];

export const HERO_SPECS: SpecCardItem[] = [
  {
    label: 'Identity',
    value: 'Parakandla Bharath',
    detail: 'Entry-level developer · Fresher',
  },
  {
    label: 'Role',
    value: 'Java Full-Stack',
    detail: 'Open to startups and MNCs',
  },
  {
    label: 'Location',
    value: 'Guntur, India',
    detail: 'Andhra Pradesh · IST',
  },
  {
    label: 'Focus',
    value: 'REST Backends',
    detail: 'Spring Boot, JPA, Node.js',
  },
];

export const PROJECTS: ProjectData[] = [
  {
    id: 'code-quest',
    index: '01',
    flagship: true,
    title: 'Code Quest',
    tagline: 'A Kanban task manager built with Spring Boot and JPA to organize work across clear stages.',
    tech: ['Java', 'Spring Boot', 'JPA', 'REST APIs', 'HTML/CSS'],
    problem:
      'Small project tasks often get scattered across notes and checklists, making it hard to see what is waiting, in progress, or finished.', // DRAFT: verify
    approach:
      'Structured the backend into REST controllers, service classes, and JPA entity repositories so every card action follows one predictable request path.', // DRAFT: verify
    flowSteps: [
      'Client sends a task create or status update request.',
      'Controller checks the incoming fields with basic validation.',
      'Service layer updates the task state and enforces allowed transitions.',
      'JPA repository reads or saves the entity to the database.',
    ],
    decisions:
      'Kept the backend as a single Spring Boot project with clear package boundaries (controller, service, repository, model) instead of splitting things up early. This made debugging and reading the code straightforward.', // DRAFT: verify
    nextImprovement:
      'Add clearer validation error messages, simple task filters by status, and automated tests for the service rules.', // DRAFT: verify
    sourceUrl: 'https://github.com/parakandlabharath/Code-Quest',
    demoType: 'kanban',
    draftNote: 'DRAFT: verify problem, approach, decisions, and next improvement against your actual Code Quest repository.',
  },
  {
    id: 'online-price-tracking',
    index: '02',
    title: 'Online Price Tracking System',
    tagline: 'A Node.js and REST API project for watching product prices against a chosen target amount.',
    tech: ['Node.js', 'JavaScript', 'REST APIs', 'HTML/CSS'],
    problem:
      'Product prices change over time, and checking pages manually makes it easy to miss when an item drops to a price you are willing to pay.', // DRAFT: verify
    approach:
      'Built clean REST routes in Node.js to accept a product target price, compare the current price against that threshold, and surface an alert state when matched.', // DRAFT: verify
    flowSteps: [
      'User sets a target price through the interface.',
      'REST route receives the product check request in Node.js.',
      'Handler compares the current price with the saved target value.',
      'Response returns either monitoring status or an alert-triggered state.',
    ],
    decisions:
      'Separated route handling from the price-comparison check so the rule can be read and updated in one place without touching unrelated routes.', // DRAFT: verify
    nextImprovement:
      'Store price check history consistently so users can review past drops alongside their target value.', // DRAFT: verify
    sourceUrl: 'https://github.com/parakandlabharath/Online-price-tracking',
    demoType: 'price',
    draftNote: 'DRAFT: verify problem, approach, decisions, and next improvement against your Online-price-tracking repository.',
  },
  {
    id: 'calculator-app',
    index: '03',
    title: 'Full-Stack Calculator App',
    tagline: 'A web calculator pairing a browser frontend with a Java and Spring backend.',
    tech: ['Java', 'Spring', 'HTML/CSS', 'JavaScript'],
    problem:
      'Practising how a simple browser form talks to a Java server is easiest when the calculation logic is small enough to trace from end to end.', // DRAFT: verify
    approach:
      'Connected clean HTML inputs and JavaScript requests to Spring controller routes that validate numbers and return computed results.', // DRAFT: verify
    flowSteps: [
      'User enters two numbers and chooses an operation.',
      'Frontend sends the request payload to the Spring route.',
      'Controller checks for missing inputs and invalid division by zero.',
      'Calculated result returns as a clean response for display.',
    ],
    decisions:
      'Moved input checks onto the Spring side rather than relying only on browser attributes, so invalid requests fail predictably.', // DRAFT: verify
    nextImprovement:
      'Publish the repository with setup notes and add keyboard shortcuts for common operations.', // DRAFT: verify
    draftNote: 'DRAFT: verify repository link when uploaded, plus problem and approach details.',
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    number: '01',
    title: 'Languages',
    skills: [
      { name: 'Java', usage: 'Primary language for backend projects, OOP design, and Spring apps.' },
      { name: 'JavaScript', usage: 'Interactive DOM updates, browser requests, and Node.js routes.' },
      { name: 'C++', usage: 'Data structures, algorithms, and structured problem solving.' },
    ],
  },
  {
    number: '02',
    title: 'Backend',
    skills: [
      { name: 'Spring', usage: 'Core dependency wiring and request handling in Java web apps.' },
      { name: 'Spring Boot', usage: 'Building organized REST services with clear layer separation.' },
      { name: 'JPA', usage: 'Mapping Java entities and writing repository queries cleanly.' },
      { name: 'Node.js', usage: 'JavaScript server routes and lightweight API logic.' },
      { name: 'REST APIs', usage: 'Designing clear routes, JSON payloads, and status responses.' },
    ],
  },
  {
    number: '03',
    title: 'Frontend and Tools',
    skills: [
      { name: 'HTML / CSS', usage: 'Semantic layouts, responsive grids, and accessible form states.' },
      { name: 'Git & GitHub', usage: 'Keeping source code organized across separate repositories.' }, // DRAFT: verify
    ],
  },
];

export const TIMELINE_ITEMS: TimelineItem[] = [
  {
    kind: 'Internship',
    period: 'May – Jul 2023',
    title: 'Java Full-Stack Development Intern',
    organization: 'IIIDT-Blackbucks',
    location: 'Remote / Training program', // DRAFT: verify
    summary:
      'Completed hands-on training in Java full-stack fundamentals, connecting frontend views to backend routes and structuring small web applications.', // DRAFT: verify
    draftNote: 'DRAFT: verify exact mode (remote/on-site) and day-to-day responsibilities.',
  },
  {
    kind: 'Education',
    period: '2022 – 2026',
    title: 'B.Tech in Computer Science and Engineering',
    organization: 'K K R & K S R Institute of Technology and Sciences',
    location: 'Vinjanampadu, Andhra Pradesh',
    summary:
      'Building foundations in computer science coursework alongside personal Java, Spring Boot, Node.js, and DSA practice repositories.', // DRAFT: verify
  },
];

export const CERTIFICATIONS: CertificationItem[] = [
  {
    provider: 'AWS',
    status: 'Coming soon',
    note: 'Title and credential link will be added here.',
  },
  {
    provider: 'Google Cloud',
    status: 'Coming soon',
    note: 'Title and credential link will be added here.',
  },
  {
    provider: 'IBM',
    status: 'Coming soon',
    note: 'Title and credential link will be added here.',
  },
];

export const PRINCIPLES: PrincipleItem[] = [
  {
    number: '01',
    title: 'Readable code',
    description:
      'I prefer small, clearly named methods over clever shortcuts so a teammate—or myself a month later—can follow the logic right away.',
  },
  {
    number: '02',
    title: 'Clear boundaries',
    description:
      'Keeping controllers, services, and data access separate makes every bug easier to isolate and every change safer to review.',
  },
  {
    number: '03',
    title: 'Learning by building',
    description:
      'Reading documentation matters, yet concepts stick best when I wire up a real route, handle an edge case, and push the repo.',
  },
];

export const MORE_WORK: MoreWorkItem[] = [
  {
    name: 'Task-Collaboration',
    summary: 'Repository exploring shared task workflows and project organization.', // DRAFT: verify
    repoUrl: 'https://github.com/parakandlabharath/Task-Collaboration',
  },
  {
    name: 'Mana-Suraksha',
    summary: 'Safety-focused project repository published on GitHub.', // DRAFT: verify
    repoUrl: 'https://github.com/parakandlabharath/Mana-Suraksha',
  },
  {
    name: 'DSA-Practice',
    summary: 'Ongoing data structures and algorithms solutions for interview prep.', // DRAFT: verify
    repoUrl: 'https://github.com/parakandlabharath/DSA-Practice',
  },
  {
    name: 'System-Design-Learning',
    summary: 'Notes and small diagrams tracking core backend design concepts.', // DRAFT: verify
    repoUrl: 'https://github.com/parakandlabharath/System-Design-Learning',
  },
];
