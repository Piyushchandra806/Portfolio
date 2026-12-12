export type ProjectFilterCategory =
  | "All Projects"
  | "Full Stack"
  | "AI / ML"
  | "Web Development"

export interface ProjectTechnology {
  id: string
  name: string
  brandColor: string
  tintBg: string
}

export interface ProjectFeature {
  title: string
  description: string
  icon:
    | "printer"
    | "boxes"
    | "creditCard"
    | "qrCode"
    | "messageCircle"
    | "sparkles"
    | "brainCircuit"
    | "users"
    | "map"
    | "workflow"
    | "filter"
    | "share2"
}

export interface ProjectGalleryItem {
  id: string
  label: string
  caption: string
  src?: string
  alt?: string
}

export interface ArchitectureStep {
  layer: string
  title: string
  detail: string
  accentColor: string
}

export interface ProjectItem {
  id: string
  number: string
  slug: string
  title: string
  featured?: boolean
  category: string
  filterCategories: Exclude<ProjectFilterCategory, "All Projects">[]
  visualTheme: "operations" | "ai" | "civic" | "travel"
  description: string
  technologies: ProjectTechnology[]
  features: ProjectFeature[]
  thumbnail?: string
  gallery: ProjectGalleryItem[]
  githubUrl?: string
  liveDemoUrl?: string
  overview: {
    whatItIs: string
    problem: string
    solution: string
  }
  architecture: ArchitectureStep[]
  challenges: {
    technicalChallenges: string
    implementationDecisions: string
    lessonsLearned: string
  }
}

export const PROJECT_FILTERS: ProjectFilterCategory[] = [
  "All Projects",
  "Full Stack",
  "AI / ML",
  "Web Development",
]

export const PROJECTS_DATA: ProjectItem[] = [
  {
    id: "smart-vehicle-parking-system",
    number: "01",
    slug: "smart-vehicle-parking-system",
    title: "Smart Vehicle Parking System",
    featured: true,
    category: "Featured · Full Stack Development",
    filterCategories: ["Full Stack", "Web Development"],
    visualTheme: "operations",
    description:
      "A smart campus parking and bay allocation platform featuring interactive 2D floor plans, live slot availability, and instant reservation ticket generation.",
    technologies: [
      {
        id: "react",
        name: "React.js",
        brandColor: "#0891B2",
        tintBg: "rgba(97, 218, 251, 0.14)",
      },
      {
        id: "tailwind",
        name: "Tailwind CSS",
        brandColor: "#06B6D4",
        tintBg: "rgba(6, 182, 212, 0.1)",
      },
      {
        id: "nodejs",
        name: "Node.js",
        brandColor: "#339933",
        tintBg: "rgba(51, 153, 51, 0.09)",
      },
      {
        id: "vercel",
        name: "Vercel",
        brandColor: "#111111",
        tintBg: "rgba(17, 17, 17, 0.07)",
      },
    ],
    features: [
      {
        title: "2D Floor Plan & Matrix View",
        description:
          "Interactive zone-by-zone bay visualization showing available, occupied, reserved, and maintenance slots.",
        icon: "map",
      },
      {
        title: "Live Occupancy Tracking",
        description:
          "Real-time zone occupancy indicators and instant bay selection across campus parking zones.",
        icon: "workflow",
      },
      {
        title: "Instant Ticket Confirmation",
        description:
          "Streamlined allocation summary and vehicle-linked reservation ticket generation.",
        icon: "qrCode",
      },
    ],
    thumbnail: "/images/projects/smart-vehicle-parking.jpg",
    gallery: [
      {
        id: "svp-floorplan",
        label: "2D Floor Plan & Allocation Summary",
        caption: "Interactive parking bay map with live availability and instant reservation summary.",
        src: "/images/projects/smart-vehicle-parking.jpg",
        alt: "Smart Vehicle Parking System 2D floor plan and allocation summary",
      },
    ],
    githubUrl: "https://github.com/Lalitsingh0708/Smart-Vehicle-Parking-System",
    liveDemoUrl: "https://smart-vehicle-parking-system-two.vercel.app/",
    overview: {
      whatItIs:
        "A smart vehicle parking and slot reservation web application designed to simplify finding and reserving designated parking bays.",
      problem:
        "Locating open parking spots across busy zones without visibility into real-time occupancy wastes time and creates congestion.",
      solution:
        "Provides an interactive 2D floor plan, matrix bay view, zone filters, and instant allocation confirmation in a unified dashboard.",
    },
    architecture: [
      {
        layer: "FRONTEND",
        title: "Interactive 2D Bay Map",
        detail: "Zone filtering, 2D floor plan & matrix toggles, and live slot status feedback.",
        accentColor: "#0891B2",
      },
      {
        layer: "ALLOCATION",
        title: "Reservation & Ticket Flow",
        detail: "Atomic bay selection linked with user vehicle details and confirmation summary.",
        accentColor: "#2563EB",
      },
      {
        layer: "DEPLOYMENT",
        title: "Vercel Hosting",
        detail: "Deployed for fast, responsive access across desktop and mobile devices.",
        accentColor: "#111111",
      },
    ],
    challenges: {
      technicalChallenges:
        "Presenting dense bay occupancy states clearly in both 2D floor-plan and matrix layouts without clutter.",
      implementationDecisions:
        "Structured clear color-coded bay states alongside a persistent allocation summary panel for quick reservation.",
      lessonsLearned:
        "Combining spatial visual cues with simple filtering makes real-time reservation workflows intuitive.",
    },
  },
  {
    id: "shop-management-system",
    number: "02",
    slug: "shop-management-system",
    title: "Shop Management System",
    category: "Full Stack Development",
    filterCategories: ["Full Stack", "Web Development"],
    visualTheme: "operations",
    description:
      "A printing press management system designed to streamline business operations, inventory management, payments and customer communication.",
    technologies: [
      {
        id: "mongodb",
        name: "MongoDB",
        brandColor: "#47A248",
        tintBg: "rgba(71, 162, 72, 0.09)",
      },
      {
        id: "expressjs",
        name: "Express.js",
        brandColor: "#374151",
        tintBg: "rgba(55, 65, 81, 0.08)",
      },
      {
        id: "react",
        name: "React.js",
        brandColor: "#0891B2",
        tintBg: "rgba(97, 218, 251, 0.14)",
      },
      {
        id: "nodejs",
        name: "Node.js",
        brandColor: "#339933",
        tintBg: "rgba(51, 153, 51, 0.09)",
      },
    ],
    features: [
      {
        title: "Printing press management",
        description: "Centralized tracking of printing press operations and daily order pipelines.",
        icon: "printer",
      },
      {
        title: "Inventory management",
        description: "Structured management of printing stock and operational supplies.",
        icon: "boxes",
      },
      {
        title: "Payment management",
        description: "Clear tracking of order payments, pending dues, and transaction records.",
        icon: "creditCard",
      },
      {
        title: "QR integration",
        description: "Integrated QR workflows supporting quick access and payment/order actions.",
        icon: "qrCode",
      },
      {
        title: "WhatsApp integration",
        description: "Direct customer communication support through WhatsApp integration.",
        icon: "messageCircle",
      },
    ],
    thumbnail: "/images/projects/shop-management.jpg",
    gallery: [
      {
        id: "sms-overview",
        label: "PrintPress Admin Dashboard",
        caption: "Real-time print pipeline stages, revenue overview, and recent order tracking.",
        src: "/images/projects/shop-management.jpg",
        alt: "Shop Management System PrintPress admin dashboard",
      },
    ],
    githubUrl: "https://github.com/Piyushchandra806/Shop-Management-System",
    liveDemoUrl: "https://mayankmanagement.vercel.app/dashboard",
    overview: {
      whatItIs:
        "A full-stack printing press management system built with MongoDB, Express.js, React.js, and Node.js.",
      problem:
        "Managing printing press orders, stock inventory, payment records, and customer updates across disconnected manual tools creates operational friction.",
      solution:
        "Brings printing press operations, inventory management, payment tracking, QR integration, and WhatsApp customer communication into one unified web application.",
    },
    architecture: [
      {
        layer: "FRONTEND",
        title: "React.js Client",
        detail: "Interactive dashboard for print pipeline stages, inventory, payment tracking, and QR/WhatsApp actions.",
        accentColor: "#0891B2",
      },
      {
        layer: "SERVER / API",
        title: "Node.js & Express.js",
        detail: "REST endpoints handling business operations, inventory updates, and payment workflows.",
        accentColor: "#339933",
      },
      {
        layer: "PERSISTENCE",
        title: "MongoDB Database",
        detail: "Stores operational records, inventory items, and payment states.",
        accentColor: "#47A248",
      },
    ],
    challenges: {
      technicalChallenges:
        "Structuring multi-stage printing pipelines alongside live inventory updates and pending payment states.",
      implementationDecisions:
        "Combined a unified MERN backend with QR and WhatsApp workflows to reduce manual follow-ups.",
      lessonsLearned:
        "Clear pipeline visibility and single-click customer updates dramatically improve daily shop operations.",
    },
  },
  {
    id: "trip-management-system",
    number: "03",
    slug: "trip-management-system",
    title: "Trip Management System",
    category: "Full Stack Development",
    filterCategories: ["Full Stack", "Web Development"],
    visualTheme: "travel",
    description:
      "A travel management platform designed to simplify passenger management, seat & hotel lookup, and administrative workflows.",
    technologies: [
      {
        id: "nextjs",
        name: "Next.js",
        brandColor: "#000000",
        tintBg: "rgba(0, 0, 0, 0.07)",
      },
      {
        id: "mongodb",
        name: "MongoDB",
        brandColor: "#47A248",
        tintBg: "rgba(71, 162, 72, 0.09)",
      },
      {
        id: "upstash",
        name: "Upstash",
        brandColor: "#00B87C",
        tintBg: "rgba(0, 184, 124, 0.09)",
      },
    ],
    features: [
      {
        title: "Passenger management",
        description: "Organized lookup for train seats, family seats, hotels, and room numbers.",
        icon: "users",
      },
      {
        title: "Admin filters",
        description: "Dedicated administrative filtering controls to locate and manage records quickly.",
        icon: "filter",
      },
      {
        title: "WhatsApp sharing",
        description: "Quick WhatsApp sharing workflows for communicating travel details.",
        icon: "share2",
      },
    ],
    thumbnail: "/images/projects/trip-management.jpg",
    gallery: [
      {
        id: "tms-home",
        label: "Trip Information & Lookup",
        caption: "Passenger lookup for train seat, family seats, hotel, and room assignments.",
        src: "/images/projects/trip-management.jpg",
        alt: "Trip Management System home and passenger lookup interface",
      },
    ],
    githubUrl: "https://github.com/Piyushchandra806/Trip_Manegment_System",
    liveDemoUrl: "https://trip-manegment-system.vercel.app/",
    overview: {
      whatItIs:
        "A travel management platform built with Next.js, MongoDB, and Upstash.",
      problem:
        "Coordinating passenger lists, filtering administrative records, and sharing travel information quickly can become repetitive and error-prone.",
      solution:
        "Streamlines passenger management and administrative filtering in Next.js, backed by MongoDB and Upstash with integrated WhatsApp sharing.",
    },
    architecture: [
      {
        layer: "APPLICATION",
        title: "Next.js Full-Stack App",
        detail: "Passenger lookup screens, admin filter views, and WhatsApp sharing actions.",
        accentColor: "#000000",
      },
      {
        layer: "PERFORMANCE / CACHE",
        title: "Upstash",
        detail: "Integrated serverless data/caching support alongside application workflows.",
        accentColor: "#00B87C",
      },
      {
        layer: "PERSISTENCE",
        title: "MongoDB Database",
        detail: "Stores passenger records, seat assignments, and travel management entities.",
        accentColor: "#47A248",
      },
    ],
    challenges: {
      technicalChallenges:
        "Keeping mobile-number passenger lookups fast while supporting multi-criteria admin filtering.",
      implementationDecisions:
        "Paired Next.js server routes with MongoDB and Upstash for responsive filtering and instant WhatsApp detail sharing.",
      lessonsLearned:
        "Self-service passenger lookup paired with clean admin tools cuts coordination overhead significantly.",
    },
  },
  {
    id: "garib-awas-yojana",
    number: "04",
    slug: "garib-awas-yojana",
    title: "Garib Aawas Yojna",
    category: "Full Stack Development",
    filterCategories: ["Full Stack", "Web Development"],
    visualTheme: "civic",
    description:
      "A government housing management platform designed to support officer and beneficiary housing workflows.",
    technologies: [
      {
        id: "mongodb",
        name: "MongoDB",
        brandColor: "#47A248",
        tintBg: "rgba(71, 162, 72, 0.09)",
      },
      {
        id: "jwt",
        name: "JWT",
        brandColor: "#111111",
        tintBg: "rgba(17, 17, 17, 0.07)",
      },
      {
        id: "leaflet",
        name: "Leaflet",
        brandColor: "#199900",
        tintBg: "rgba(25, 153, 0, 0.09)",
      },
    ],
    features: [
      {
        title: "Multiple user roles",
        description: "Role-aware authentication and access control for officers and beneficiaries powered by JWT.",
        icon: "users",
      },
      {
        title: "Map integration",
        description: "Interactive geographic visualization built with Leaflet.",
        icon: "map",
      },
      {
        title: "Housing management workflows",
        description: "Structured workflows supporting housing-related tracking and administration.",
        icon: "workflow",
      },
    ],
    thumbnail: "/images/projects/garib-awas-yojana.jpg",
    gallery: [
      {
        id: "gay-login",
        label: "Garib Awas MIS Portal",
        caption: "Officer and Beneficiary role-based sign-in portal for housing workflows.",
        src: "/images/projects/garib-awas-yojana.jpg",
        alt: "Garib Aawas Yojna officer and beneficiary login portal",
      },
    ],
    githubUrl: "https://github.com/piyushX806/Garib_Aawas_Yojna",
    liveDemoUrl: "https://garib-awas-yojana-project.onrender.com/login",
    overview: {
      whatItIs:
        "A government housing management platform built with MongoDB, JWT authentication, and Leaflet map integration.",
      problem:
        "Housing-related management workflows require coordinated access across multiple user roles alongside spatial visibility.",
      solution:
        "Combines JWT-based multi-role access, MongoDB data management, and Leaflet mapping to organize housing workflows clearly.",
    },
    architecture: [
      {
        layer: "VISUALIZATION",
        title: "Leaflet Map & Role UI",
        detail: "Officer and Beneficiary interfaces paired with interactive Leaflet map views.",
        accentColor: "#199900",
      },
      {
        layer: "ACCESS CONTROL",
        title: "JWT Authentication",
        detail: "Stateless token verification supporting multiple user roles across workflows.",
        accentColor: "#111111",
      },
      {
        layer: "PERSISTENCE",
        title: "MongoDB Database",
        detail: "Stores housing records, user roles, and workflow data.",
        accentColor: "#47A248",
      },
    ],
    challenges: {
      technicalChallenges:
        "Coordinating separate Officer and Beneficiary permissions while keeping map views synchronized.",
      implementationDecisions:
        "Used JWT role claims alongside MongoDB schemas and clean civic-tech portal separation.",
      lessonsLearned:
        "Clear role boundaries and accessible status visibility make multi-stakeholder platforms reliable.",
    },
  },
  {
    id: "ai-advisor",
    number: "05",
    slug: "ai-advisor",
    title: "AI Advisor",
    category: "AI / Full Stack Development",
    filterCategories: ["AI / ML", "Full Stack", "Web Development"],
    visualTheme: "ai",
    description:
      "An AI-powered advisor chatbot designed to provide intelligent, structured responses to user queries.",
    technologies: [
      {
        id: "html",
        name: "HTML",
        brandColor: "#E34F26",
        tintBg: "rgba(227, 79, 38, 0.09)",
      },
      {
        id: "css",
        name: "CSS",
        brandColor: "#1572B6",
        tintBg: "rgba(21, 114, 182, 0.09)",
      },
      {
        id: "javascript",
        name: "JavaScript",
        brandColor: "#C99A00",
        tintBg: "rgba(247, 223, 30, 0.16)",
      },
      {
        id: "nodejs",
        name: "Node.js",
        brandColor: "#339933",
        tintBg: "rgba(51, 153, 51, 0.09)",
      },
      {
        id: "groq",
        name: "Groq",
        brandColor: "#F55036",
        tintBg: "rgba(245, 80, 54, 0.09)",
      },
    ],
    features: [
      {
        title: "AI-powered assistance",
        description: "Dedicated conversational assistant interface tailored to answering user questions.",
        icon: "sparkles",
      },
      {
        title: "Intelligent response generation",
        description: "Fast server-backed inference powered by Groq for clear explanations.",
        icon: "brainCircuit",
      },
    ],
    thumbnail: "/images/projects/ai-advisor.jpg",
    gallery: [
      {
        id: "ai-advisor-chat",
        label: "Conversational Query Interface",
        caption: "Minimalist AI Advisor chat interface for structured topic explanations.",
        src: "/images/projects/ai-advisor.jpg",
        alt: "AI Advisor chatbot interface preview",
      },
    ],
    githubUrl: "https://github.com/piyushX806/ChatBot",
    overview: {
      whatItIs:
        "An AI-powered advisor chatbot web application built with HTML, CSS, JavaScript, Node.js, and Groq.",
      problem:
        "Learners and users often need clear, focused explanations without wading through cluttered search results.",
      solution:
        "Provides a clean conversational web interface backed by Node.js and Groq to generate intelligent, responsive answers.",
    },
    architecture: [
      {
        layer: "CLIENT UI",
        title: "HTML, CSS & JavaScript",
        detail: "Clean query submission interface and structured response rendering in the browser.",
        accentColor: "#2563EB",
      },
      {
        layer: "BACKEND",
        title: "Node.js Server",
        detail: "Handles incoming queries and securely manages requests to the AI provider.",
        accentColor: "#339933",
      },
      {
        layer: "AI ENGINE",
        title: "Groq Inference",
        detail: "Generates intelligent responses for user prompts.",
        accentColor: "#F55036",
      },
    ],
    challenges: {
      technicalChallenges:
        "Handling prompt formatting, streaming/async loading states, and clean markdown-like response presentation.",
      implementationDecisions:
        "Paired a lightweight HTML/CSS/JS frontend with a Node.js + Groq backend for fast response times.",
      lessonsLearned:
        "Keeping the chat UI distraction-free lets users focus on understanding complex topics.",
    },
  },
]

export function getProjectBySlug(slug: string): ProjectItem | undefined {
  return PROJECTS_DATA.find((project) => project.slug === slug)
}

export function getAdjacentProjects(slug: string): {
  previous: ProjectItem
  next: ProjectItem
} {
  const index = PROJECTS_DATA.findIndex((project) => project.slug === slug)
  const safeIndex = index === -1 ? 0 : index
  const previous =
    PROJECTS_DATA[(safeIndex - 1 + PROJECTS_DATA.length) % PROJECTS_DATA.length]
  const next = PROJECTS_DATA[(safeIndex + 1) % PROJECTS_DATA.length]
  return { previous, next }
}
