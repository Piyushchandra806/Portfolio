export interface JourneyStep {
  step: string
  title: string
  description: string
}

export interface DisciplineCard {
  id: string
  title: string
  points: string[]
}

export interface ApproachPrinciple {
  number: string
  title: string
  description: string
}

export interface SkillItem {
  id: string
  name: string
  description: string
}

export interface SkillCategory {
  id: string
  label: string
  shortLabel: string
  description: string
  items: SkillItem[]
}

export interface AchievementItem {
  id: string
  category: string
  title: string
  description: string
  icon: "trophy" | "award" | "message"
}

export type ExperienceCategory =
  | "Internship"
  | "Freelance"
  | "College Project"
  | "Professional Development"

export interface ExperienceEntry {
  id: string
  category: ExperienceCategory
  title: string
  context: string
  summary: string
  highlights: string[]
}

export const ABOUT_DATA = {
  eyebrow: "ABOUT ME",
  heading: "Get to know me beyond the code.",
  introLead:
    "I'm Piyush Chandra, a Computer Science student and Full Stack Developer focused on building dependable, human-centered software.",
  introBody:
    "I enjoy working across the entire web stack—from crafting crisp, responsive interfaces to architecting structured APIs and data models. Beyond engineering, discipline from competitive sports and clear communication shape how I collaborate and solve problems.",
  education: {
    eyebrow: "EDUCATION",
    degree: "B.Tech in Computer Science and Engineering",
    university: "Lovely Professional University (LPU)",
    location: "Punjab, India",
    focus:
      "Core academic foundation in computer systems, data structures, algorithms, object-oriented design, and software engineering.",
  },
  journey: [
    {
      step: "01",
      title: "My interest in programming",
      description:
        "Started with curiosity around how software works under the hood, building foundational problem-solving logic in C++ and Python.",
    },
    {
      step: "02",
      title: "Learning frontend development",
      description:
        "Moved into HTML, CSS, JavaScript, and modern component-driven UI engineering with React, Next.js, and Tailwind CSS.",
    },
    {
      step: "03",
      title: "Exploring backend development",
      description:
        "Expanded into server-side architecture with Node.js and Express.js, learning request lifecycles, middleware, and authentication.",
    },
    {
      step: "04",
      title: "Working with databases and APIs",
      description:
        "Designed REST APIs and schema structures using MongoDB to persist, query, and connect application state reliably.",
    },
    {
      step: "05",
      title: "Building practical full-stack applications",
      description:
        "Combined frontend interfaces, backend services, and databases into cohesive end-to-end web applications built for real usability.",
    },
    {
      step: "06",
      title: "Exploring AI-powered applications",
      description:
        "Investigating how modern AI capabilities can integrate naturally into web products to create smarter, more assistive workflows.",
    },
  ] satisfies JourneyStep[],
  disciplines: [
    {
      id: "frontend",
      title: "Frontend Development",
      points: [
        "Building modern, responsive user interfaces.",
        "Creating interactive web experiences.",
      ],
    },
    {
      id: "backend",
      title: "Backend Development",
      points: [
        "Building APIs and server-side applications.",
        "Database integration and authentication.",
      ],
    },
    {
      id: "fullstack",
      title: "Full Stack Development",
      points: [
        "Developing complete web applications.",
        "Connecting frontend, backend and databases.",
      ],
    },
  ] satisfies DisciplineCard[],
  approach: [
    {
      number: "01",
      title: "Understanding real-world problems",
      description:
        "Start by clarifying user needs, edge cases, and constraints before writing the first line of code.",
    },
    {
      number: "02",
      title: "Planning scalable solutions",
      description:
        "Break complex requirements into modular components, predictable data flows, and clean API contracts.",
    },
    {
      number: "03",
      title: "Writing clean and maintainable code",
      description:
        "Prioritize readable structure, strong typing, and thoughtful abstractions that remain easy to evolve.",
    },
    {
      number: "04",
      title: "Continuous learning and improvement",
      description:
        "Refine engineering habits through feedback, new tools, and deeper fundamentals across systems and UI.",
    },
  ] satisfies ApproachPrinciple[],
} as const

export const SKILLS_DATA: SkillCategory[] = [
  {
    id: "languages",
    label: "Programming Languages",
    shortLabel: "Languages",
    description: "Core languages used for problem-solving, scripting, and full-stack engineering.",
    items: [
      {
        id: "cpp",
        name: "C++",
        description: "Algorithmic problem-solving, memory fundamentals, and object-oriented programming.",
      },
      {
        id: "javascript",
        name: "JavaScript",
        description: "Interactive browser logic, asynchronous workflows, and server-side Node development.",
      },
      {
        id: "python",
        name: "Python",
        description: "Clean scripting, backend automation, and exploring AI-assisted workflows.",
      },
    ],
  },
  {
    id: "frontend",
    label: "Frontend Development",
    shortLabel: "Frontend",
    description: "Technologies for crafting fast, accessible, and responsive web interfaces.",
    items: [
      {
        id: "html5",
        name: "HTML5",
        description: "Semantic document structure and accessible web markup.",
      },
      {
        id: "css3",
        name: "CSS3",
        description: "Modern responsive layouts with Grid, Flexbox, and smooth transitions.",
      },
      {
        id: "js-fe",
        name: "JavaScript",
        description: "Client-side state handling, DOM manipulation, and dynamic UI interactions.",
      },
      {
        id: "react",
        name: "React.js",
        description: "Reusable component architectures, hooks, and predictable UI state.",
      },
      {
        id: "nextjs",
        name: "Next.js",
        description: "App Router architecture, routing, metadata, and optimized web delivery.",
      },
      {
        id: "tailwind",
        name: "Tailwind CSS",
        description: "Utility-first styling for consistent design systems and responsive layouts.",
      },
    ],
  },
  {
    id: "backend",
    label: "Backend Development",
    shortLabel: "Backend",
    description: "Server-side runtime, routing frameworks, and structured API design.",
    items: [
      {
        id: "nodejs",
        name: "Node.js",
        description: "Event-driven JavaScript runtime for scalable backend services.",
      },
      {
        id: "expressjs",
        name: "Express.js",
        description: "Lightweight routing, middleware pipelines, and server request handling.",
      },
      {
        id: "rest-apis",
        name: "REST APIs",
        description: "Structured HTTP endpoints, validation, status handling, and client integration.",
      },
    ],
  },
  {
    id: "database",
    label: "Database",
    shortLabel: "Database",
    description: "Data persistence, schema design, and query management.",
    items: [
      {
        id: "mongodb",
        name: "MongoDB",
        description: "Document-oriented modeling, CRUD pipelines, and backend data persistence.",
      },
    ],
  },
  {
    id: "tools",
    label: "Developer Tools",
    shortLabel: "Tools",
    description: "Daily workflow tools for version control, collaboration, and code authoring.",
    items: [
      {
        id: "git",
        name: "Git",
        description: "Branching, clean commit history, and collaborative version control.",
      },
      {
        id: "github",
        name: "GitHub",
        description: "Repository hosting, pull requests, and project tracking.",
      },
      {
        id: "vscode",
        name: "VS Code",
        description: "Primary development environment with debugging and TypeScript tooling.",
      },
    ],
  },
  {
    id: "concepts",
    label: "Core Concepts",
    shortLabel: "Core Concepts",
    description: "Computer science principles that underpin reliable software architecture.",
    items: [
      {
        id: "dsa",
        name: "Data Structures and Algorithms",
        description: "Analyzing time/space tradeoffs and structuring efficient problem-solving logic.",
      },
      {
        id: "oop",
        name: "Object-Oriented Programming",
        description: "Encapsulation, modularity, inheritance, and clean class hierarchies.",
      },
      {
        id: "api-dev",
        name: "REST API Development",
        description: "Designing predictable resource endpoints, contracts, and error responses.",
      },
      {
        id: "db-mgmt",
        name: "Database Management",
        description: "Structuring collections, relationships, and reliable query patterns.",
      },
    ],
  },
]

export const ACHIEVEMENTS_DATA: AchievementItem[] = [
  {
    id: "football",
    category: "ATHLETICS · NATIONAL",
    title: "National-Level Football Achievement",
    description:
      "Achieved national-level recognition in football, cultivating teamwork, tactical awareness, and composure in high-pressure environments.",
    icon: "trophy",
  },
  {
    id: "karate",
    category: "MARTIAL ARTS · STATE",
    title: "State-Level Karate Achievement",
    description:
      "Recognized at the state level in karate, reflecting long-term discipline, precision, and mental resilience.",
    icon: "award",
  },
  {
    id: "communication",
    category: "COMMUNICATION · CREDENTIAL",
    title: "Communication Certificate",
    description:
      "Completed certified communication training focused on clear articulation, active listening, and collaborative team alignment.",
    icon: "message",
  },
]

export const EXPERIENCE_CATEGORIES: ExperienceCategory[] = [
  "Internship",
  "Freelance",
  "College Project",
  "Professional Development",
]

export const EXPERIENCE_ENTRIES: ExperienceEntry[] = [
  {
    id: "lpu-cs-engineering",
    category: "College Project",
    title: "B.Tech Computer Science & Engineering Coursework",
    context: "Lovely Professional University (LPU) · Punjab, India",
    summary:
      "Applying core computer science fundamentals to build structured academic software and collaborative engineering projects.",
    highlights: [
      "Practiced Data Structures, Algorithms, and Object-Oriented Programming in C++ and Python.",
      "Built responsive frontend and full-stack coursework connecting React, Node.js, Express.js, and MongoDB.",
    ],
  },
  {
    id: "fullstack-practice",
    category: "Professional Development",
    title: "Full Stack & AI-Powered Application Exploration",
    context: "Independent Engineering Practice",
    summary:
      "Continuously refining frontend architecture, backend API design, and modern web engineering practices.",
    highlights: [
      "Developing interactive, accessible user interfaces with Next.js, TypeScript, Tailwind CSS, and Motion.",
      "Exploring practical ways to integrate AI capabilities into clean, maintainable web applications.",
    ],
  },
]

export const EDUCATION_RECORDS = [
  {
    institution: "Lovely Professional University",
    location: "Phagwara, Punjab",
    credential: "Bachelor of Technology in Computer Science and Engineering; CGPA: 7.75",
    period: "Aug’24 – Present",
  },
  {
    institution: "Ashoka Public School",
    location: "Sarangarh, Chhattisgarh",
    credential: "Intermediate · Percentage: 82.2%",
    period: "Mar’22 – May’23",
  },
  {
    institution: "Ashoka Public School",
    location: "Sarangarh, Chhattisgarh",
    credential: "Matriculation · Percentage: 85.2%",
    period: "Mar’20 – May’21",
  },
] as const

export const DSA_TRAINING = {
  title: "Data Structures & Algorithms",
  provider: "Centre for Professional Enhancement, Lovely Professional University",
  period: "Jun’26 – Jul’26",
  summary:
    "Covered complexity analysis, arrays, linked lists, stacks, queues, trees, recursion, heaps, hashing, and graph algorithms, with hands-on implementation of core algorithms.",
} as const

export const CERTIFICATIONS_DATA = [
  {
    title: "Solved 120+ Data Structures & Algorithms problems",
    issuer: "Leetcode",
    period: "",
  },
  {
    title: "Database Management System Part 1",
    issuer: "Infosys Springboard",
    period: "Aug’26",
  },
  {
    title: "Programming Using C++",
    issuer: "Infosys Springboard",
    period: "Aug’25",
  },
  {
    title: "Introduction to DSA with Proctored Exam",
    issuer: "Coding Tantra",
    period: "Jan’25",
  },
] as const
