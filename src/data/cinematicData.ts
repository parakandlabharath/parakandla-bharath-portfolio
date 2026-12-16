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
  kind: 'Internship' | 'Education' | 'Leadership';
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
  detail: string;
}

export const PORTFOLIO_PROFILE = {
  monogram: 'PB',
  name: 'Parakandla Bharath',
  headline: 'Parakandla Bharath',
  subline: 'Java Backend / Full-Stack Developer',
  availability: 'Open to Java full-stack & backend roles',
  location: 'Guntur, Andhra Pradesh, India',
  educationShort: 'B.Tech CSE · K K R & K S R Institute of Technology and Sciences · 2022–2026 · Completed April 2026',
  githubUrl: 'https://github.com/parakandlabharath',
  linkedinUrl: 'https://www.linkedin.com/in/bharath-kumar-181316296/',
  resumeUrl: '/assets/resume.pdf',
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
  'I am Parakandla Bharath, a Computer Science and Engineering graduate focused on Java backend and full-stack development. I enjoy understanding problems, strengthening Core Java fundamentals, and building practical applications with Spring Boot, REST APIs, JavaScript, Node.js and modern web tools. My approach is to learn the concept, write readable code, test edge cases, document limitations, and improve through feedback.';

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
    chips: ['JavaScript', 'HTML', 'CSS', 'React', 'TypeScript'],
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
    chips: ['Git', 'GitHub', 'MySQL', 'Vite', 'Express', 'WebSockets'],
  },
];

export const CAROUSEL_PROJECTS: CarouselProject[] = [
  {
    "id": "mana-suraksha",
    "index": "01",
    "title": "Mana Suraksha",
    "accentLabel": "Java · Spring Boot · Digital Safety",
    "problem": "People need a simple way to inspect suspicious SMS text, website links and phone-number formats before deciding what to do.",
    "built": "A digital-fraud awareness prototype with Core Java SMS and URL analysis, Indian phone-number normalisation, Spring Boot REST endpoints and a starter browser interface. An initial SQL schema is included but is not connected to persistence yet.",
    "imagePath": "assets/images/projects/mana-suraksha.png",
    "imageAlt": "Mana Suraksha digital safety prototype",
    "tech": [
      "Java",
      "Spring Boot",
      "REST APIs",
      "JUnit",
      "SQL schema"
    ],
    "githubUrl": "https://github.com/parakandlabharath/Mana-Suraksha"
  },
  {
    "id": "task-collaboration",
    "index": "02",
    "title": "Task Collaboration",
    "accentLabel": "React · TypeScript · WebSockets",
    "problem": "A team workspace needs shared task views and a way for connected clients to see project updates.",
    "built": "A team task workspace with Kanban, list, calendar and priority views, comments, activity history, project switching, WebSocket updates and server-side JSON persistence.",
    "imagePath": "assets/images/projects/task-collaboration.png",
    "imageAlt": "Task Collaboration workspace prototype",
    "tech": [
      "React",
      "TypeScript",
      "Express",
      "Node.js",
      "WebSockets"
    ],
    "githubUrl": "https://github.com/parakandlabharath/Task-Collaboration"
  },
  {
    "id": "price-tracker",
    "index": "03",
    "title": "PricePulse India",
    "accentLabel": "React · Vite · Express",
    "problem": "It is useful to organise products, target prices and price observations in one watchlist.",
    "built": "A product watchlist with filters, favourites, target prices, dashboard views, notifications and JSON backup/restore. The current refresh endpoint is intentionally unavailable until a verified retailer data provider is integrated.",
    "imagePath": "assets/images/projects/price-tracker.png",
    "imageAlt": "PricePulse product watchlist",
    "tech": [
      "React",
      "TypeScript",
      "Vite",
      "Express",
      "Node.js"
    ],
    "githubUrl": "https://github.com/parakandlabharath/Online-price-tracking"
  },
  {
    "id": "code-quest",
    "index": "04",
    "title": "Code Quest",
    "accentLabel": "React · TypeScript · Coding Practice",
    "problem": "Learners need a structured place to explore coding challenges, short lessons and learning progress.",
    "built": "A coding-practice playground with JavaScript challenges, interactive lessons, learner rewards, a leaderboard and optional AI hints. Secure execution of submitted code is not implemented.",
    "imagePath": "assets/images/projects/code-quest.png",
    "imageAlt": "Code Quest coding practice playground",
    "tech": [
      "React",
      "TypeScript",
      "Vite",
      "Express",
      "Node.js"
    ],
    "githubUrl": "https://github.com/parakandlabharath/Code-Quest"
  },
  {
    "id": "word-notebook",
    "index": "05",
    "title": "Word Notebook",
    "accentLabel": "Java · OOP · File Persistence",
    "problem": "A learner needs a simple way to save vocabulary, review meanings and track which words are learned.",
    "built": "A console-based Java vocabulary app that adds nouns and verbs, searches saved words, stores meanings and examples, tracks NEW or LEARNED status, and generates a progress report using local text-file persistence.",
    "imagePath": "assets/images/projects/word-notebook.png",
    "imageAlt": "Word Notebook Java console application",
    "tech": [
      "Java 17",
      "OOP",
      "File I/O",
      "Abstraction"
    ],
    "githubUrl": "https://github.com/parakandlabharath/word-notebook"
  },
  {
    "id": "calculator",
    "index": "06",
    "title": "Full-Stack Calculator",
    "accentLabel": "Java · Spring · REST",
    "problem": "A focused application is a practical way to understand how a browser interface communicates with a Java backend.",
    "built": "A calculator application with an HTML, CSS and JavaScript interface, Java/Spring server-side calculation logic, and REST/JSON communication between frontend and backend.",
    "imagePath": "assets/images/projects/calculator.png",
    "imageAlt": "Full-Stack Calculator application",
    "tech": [
      "Java",
      "Spring",
      "HTML",
      "CSS",
      "JavaScript",
      "REST/JSON"
    ]
  }
];
export const LEARNING_REPOS = [
  {
    "name": "DSA-Practice",
    "label": "Java 17 binary-search and problem-solving exercises",
    "url": "https://github.com/parakandlabharath/DSA-Practice"
  },
  {
    "name": "System-Design-Learning",
    "label": "Scaling, load balancing, caching and resilience notes",
    "url": "https://github.com/parakandlabharath/System-Design-Learning"
  },
  {
    "name": "Git-Learning",
    "label": "Version control, branching and collaboration practice",
    "url": "https://github.com/parakandlabharath/Git-Learning"
  },
  {
    "name": "Java-Basics-Practice",
    "label": "Core Java, OOP, collections and console exercises",
    "url": "https://github.com/parakandlabharath/Java-Basics-Practice"
  },
  {
    "name": "Java-Interface-Addition",
    "label": "Java interface contracts and implementations",
    "url": "https://github.com/parakandlabharath/Java-Interface-Addition"
  }
];
export const TIMELINE_ENTRIES: TimelineEntry[] = [
  {
    "kind": "Internship",
    "period": "May – July 2023",
    "title": "Java Full-Stack Development Intern",
    "org": "IIIDT–Blackbucks",
    "location": "Andhra Pradesh, India",
    "details": "Worked with Java full-stack development, REST API integration, server-side logic and debugging across frontend and backend components."
  },
  {
    "kind": "Education",
    "period": "2022 – April 2026",
    "title": "B.Tech in Computer Science & Engineering",
    "org": "K K R & K S R Institute of Technology and Sciences",
    "location": "Vinjanampadu, Andhra Pradesh",
    "details": "Completed April 2026 · CGPA: 7.60. Relevant coursework: Data Structures & Algorithms, Operating Systems, DBMS, Computer Networks and Software Engineering."
  },
  {
    "kind": "Leadership",
    "period": "College activity",
    "title": "E-Cell Coordinator",
    "org": "Publicity and Public Relations",
    "location": "College activity",
    "details": "Coordinated publicity and public-relations activities and took part in organising an entrepreneurship event."
  }
];
export const CERT_BADGES: CertBadge[] = [
  {
    "provider": "Zscaler Training",
    "label": "Fundamentals of Cybersecurity (EDU-102)",
    "detail": "Cybersecurity fundamentals"
  },
  {
    "provider": "IBM SkillsBuild",
    "label": "Artificial Intelligence Fundamentals",
    "detail": "AI fundamentals"
  },
  {
    "provider": "IIIDT / Blackbuck Engineers / APSCHE",
    "label": "Full Stack Development Internship",
    "detail": "Internship credential"
  },
  {
    "provider": "AWS Academy",
    "label": "AWS Academy Graduate — Cloud Foundations",
    "detail": "Cloud foundations"
  },
  {
    "provider": "AWS Academy",
    "label": "AWS Academy Graduate — Cloud Architecting",
    "detail": "Cloud architecture"
  }
];
