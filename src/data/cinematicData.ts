// Strictly grounded portfolio facts for Parakandla Bharath.
// Missing items stay explicitly marked with [TODO: ...] instead of invented claims.

export interface ChapterLink {
  id: string;
  label: string;
}

export interface BentoSkillGroup {
  id: string;
  title: string;
  subtitle: string;
  span: string;
  chips: string[];
}

export interface CarouselProject {
  id: string;
  index: string;
  title: string;
  problem: string;
  built: string;
  imagePath: string;
  imageAlt: string;
  tech: string[];
  githubUrl?: string;
  liveUrl?: string;
  todoNote?: string;
  accentLabel: string;
}

export interface TimelineEntry {
  kind: 'Internship' | 'Education';
  period: string;
  title: string;
  org: string;
  location: string;
  details: string;
  todo?: string;
}

export interface CertBadge {
  provider: string;
  label: string;
  todo: string;
}

export const PORTFOLIO_PROFILE = {
  monogram: 'PB',
  name: 'Parakandla Bharath',
  headline: 'Parakandla Bharath',
  subline: 'Java Full-Stack Developer',
  availability: 'Open to Java full-stack & backend roles',
  location: 'Guntur, Andhra Pradesh, India',
  educationShort: 'B.Tech CSE · KKR & KSR Institute of Technology and Sciences (2022–2026)',
  githubUrl: 'https://github.com/parakandlabharath',
  linkedinUrl: 'https://www.linkedin.com/in/bharath-kumar-181316296/',
  resumeUrl: 'assets/resume.pdf',
  profileImagePath: '/assets/aistudio/WhatsApp_Image_2026-12-12_at_12.40.14_PM_fb26ebb1.jpeg',
  // Replace with your real Formspree endpoint ID (e.g. https://formspree.io/f/your_form_id)
  formspreeEndpoint: 'https://formspree.io/f/YOUR_FORM_ID',
};

// Note: About is deliberately placed FIRST right after the Hero chapter.
export const NAV_CHAPTERS: ChapterLink[] = [
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'experience', label: 'Experience' },
  { id: 'contact', label: 'Contact' },
];

export const ABOUT_STATEMENT =
  'I am Parakandla Bharath, a Computer Science undergraduate and fresher Java Full-Stack Developer from Guntur, India. I build clean Spring Boot, JPA, and Node.js REST APIs with readable structure, straightforward validation, and clear boundaries between routes, services, and data.';

export const BENTO_SKILLS: BentoSkillGroup[] = [
  {
    id: 'backend',
    title: 'Backend',
    subtitle: 'Controllers, services, repositories & REST routes',
    span: 'md:col-span-7',
    chips: ['Java', 'Spring', 'Spring Boot', 'JPA', 'Node.js', 'REST APIs'],
  },
  {
    id: 'frontend',
    title: 'Frontend',
    subtitle: 'Responsive layouts & browser requests',
    span: 'md:col-span-5',
    chips: ['JavaScript', 'HTML', 'CSS'],
  },
  {
    id: 'languages',
    title: 'Languages',
    subtitle: 'Core programming & problem solving',
    span: 'md:col-span-5',
    chips: ['Java', 'JavaScript', 'C++'],
  },
  {
    id: 'tools-cloud',
    title: 'Tools & Cloud',
    subtitle: 'Version control & learning foundations',
    span: 'md:col-span-7',
    chips: ['Git', 'GitHub', 'AWS (fundamentals)', 'Google Cloud (fundamentals)', 'IBM'],
  },
];

export const CAROUSEL_PROJECTS: CarouselProject[] = [
  {
    id: 'code-quest',
    index: '01',
    title: 'Code Quest',
    accentLabel: 'Spring Boot · JPA · Kanban',
    problem:
      'Project tasks easily scatter across notes, making it hard to see what is queued, active, or finished.',
    built:
      'A Kanban-style task manager powered by Spring Boot and JPA with organized REST controllers, services, and entity repositories.',
    imagePath: 'assets/images/projects/code-quest.png',
    imageAlt: 'Code Quest Kanban task manager screenshot',
    tech: ['Java', 'Spring Boot', 'JPA', 'REST APIs'],
    githubUrl: 'https://github.com/parakandlabharath/Code-Quest',
    todoNote: '[TODO: add live link + 2–3 key features]',
  },
  {
    id: 'price-tracker',
    index: '02',
    title: 'Online Price Tracking System',
    accentLabel: 'Node.js · REST APIs',
    problem:
      'Checking product pages manually makes it easy to miss when an item reaches your target price.',
    built:
      'A Node.js backend exposing REST APIs to check product prices and compare them against a user-defined target threshold.',
    imagePath: 'assets/images/projects/price-tracker.png',
    imageAlt: 'Online Price Tracking System screenshot',
    tech: ['Node.js', 'JavaScript', 'REST APIs'],
    githubUrl: 'https://github.com/parakandlabharath/Online-price-tracking',
    todoNote: '[TODO: add what it tracks + key features]',
  },
  {
    id: 'calculator',
    index: '03',
    title: 'Full-Stack Calculator App',
    accentLabel: 'Java · Spring',
    problem:
      'A small, focused app is the clearest way to practise connecting a browser UI directly to a Java Spring backend.',
    built:
      'A full-stack web calculator sending operations from the frontend to Spring controller routes for computation and response handling.',
    imagePath: 'assets/images/projects/calculator.png',
    imageAlt: 'Full-Stack Calculator App screenshot',
    tech: ['Java', 'Spring', 'HTML/CSS', 'JavaScript'],
    todoNote: '[TODO: add repo link + what makes it special]',
  },
];

export const LEARNING_REPOS = [
  {
    name: 'DSA-Practice',
    label: 'Data structures & algorithms practice',
    url: 'https://github.com/parakandlabharath/DSA-Practice',
  },
  {
    name: 'System-Design-Learning',
    label: 'Backend architecture notes & diagrams',
    url: 'https://github.com/parakandlabharath/System-Design-Learning',
  },
];

export const TIMELINE_ENTRIES: TimelineEntry[] = [
  {
    kind: 'Internship',
    period: 'May – Jul 2023',
    title: 'Java Full-Stack Development Intern',
    org: 'IIIDT–Blackbucks',
    location: 'Andhra Pradesh, India',
    details:
      'Hands-on internship focused on Java full-stack development fundamentals, connecting web interfaces to backend routes.',
    todo: '[TODO: Add 2–3 things I built or learned there]',
  },
  {
    kind: 'Education',
    period: '2022 – 2026',
    title: 'B.Tech in Computer Science & Engineering',
    org: 'KKR & KSR Institute of Technology and Sciences',
    location: 'Vinjanampadu, Andhra Pradesh',
    details: 'CGPA: 7.60 · Building core CS fundamentals alongside Java, Spring Boot, and Node.js repositories.',
  },
];

export const CERT_BADGES: CertBadge[] = [
  {
    provider: 'AWS',
    label: 'Amazon Web Services',
    todo: '[TODO: exact name + credential link]',
  },
  {
    provider: 'Google Cloud',
    label: 'Google Cloud Platform',
    todo: '[TODO: exact name + credential link]',
  },
  {
    provider: 'IBM',
    label: 'IBM',
    todo: '[TODO: exact name + credential link]',
  },
];
