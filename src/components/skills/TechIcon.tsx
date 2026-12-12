import { Binary, Boxes, Cpu, Database, Globe, KeyRound, Network, Server, Workflow, Zap } from "lucide-react"

interface TechIconProps {
  id: string
  className?: string
}

export function TechIcon({ id, className = "h-6 w-6" }: TechIconProps) {
  switch (id) {
    case "cpp":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path
            d="M12 2L20.5 6.9V17.1L12 22L3.5 17.1V6.9L12 2Z"
            fill="#00599C"
          />
          <path
            d="M12 2L20.5 6.9V17.1L12 22V12L3.5 6.9L12 2Z"
            fill="#004482"
            opacity="0.45"
          />
          <path
            d="M11.6 9.3A3.1 3.1 0 1 0 11.6 14.7"
            stroke="#FFFFFF"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <path
            d="M13.7 12H16.3M15 10.7V13.3M17.4 12H20M18.7 10.7V13.3"
            stroke="#FFFFFF"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
        </svg>
      )

    case "javascript":
    case "js-fe":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <rect x="2" y="2" width="20" height="20" rx="4.5" fill="#F7DF1E" />
          <path
            d="M11.4 11V16.1C11.4 17.3 10.6 18 9.4 18C8.6 18 8 17.6 7.6 16.9"
            stroke="#111111"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
          <path
            d="M18.1 11.8C17.6 11.1 16.8 10.8 15.9 10.9C14.8 11 14.1 11.7 14.2 12.6C14.3 13.5 15.2 13.8 16.2 14.1C17.3 14.4 18.2 14.9 18.1 16.1C18 17.3 17 18 15.7 18C14.6 18 13.8 17.5 13.4 16.8"
            stroke="#111111"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
        </svg>
      )

    case "python":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path
            d="M11.9 2.5C8.9 2.5 8.2 3.8 8.2 5.6V8H12.2V8.9H6.2C4.1 8.9 2.8 10.3 2.8 12.5C2.8 14.7 4.1 16.1 6.2 16.1H7.9V13.8C7.9 11.9 9.2 10.6 11.1 10.6H15C16.4 10.6 17.2 9.6 17.2 8.2V5.6C17.2 3.8 15.4 2.5 11.9 2.5Z"
            fill="#3776AB"
          />
          <path
            d="M12.1 21.5C15.1 21.5 15.8 20.2 15.8 18.4V16H11.8V15.1H17.8C19.9 15.1 21.2 13.7 21.2 11.5C21.2 9.3 19.9 7.9 17.8 7.9H16.1V10.2C16.1 12.1 14.8 13.4 12.9 13.4H9C7.6 13.4 6.8 14.4 6.8 15.8V18.4C6.8 20.2 8.6 21.5 12.1 21.5Z"
            fill="#FFD43B"
          />
          <circle cx="10.2" cy="5.4" r="0.95" fill="#FFFFFF" />
          <circle cx="13.8" cy="18.6" r="0.95" fill="#111111" opacity="0.75" />
        </svg>
      )

    case "html":
    case "html5":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path
            d="M4 3H20L18.5 18.7L12 20.8L5.5 18.7L4 3Z"
            fill="#E34F26"
          />
          <path
            d="M12 4.4V19.4L17.3 17.7L18.5 4.4H12Z"
            fill="#EF652A"
          />
          <path
            d="M7.5 7.5H16.5L16.3 9.4H9.6L9.8 11.4H16.1L15.6 16.3L12 17.4L8.4 16.3L8.2 13.7H10.1L10.2 14.9L12 15.4L13.8 14.9L14 13.2H8L7.5 7.5Z"
            fill="#FFFFFF"
          />
        </svg>
      )

    case "css":
    case "css3":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path
            d="M4 3H20L18.5 18.7L12 20.8L5.5 18.7L4 3Z"
            fill="#1572B6"
          />
          <path
            d="M12 4.4V19.4L17.3 17.7L18.5 4.4H12Z"
            fill="#33A9DC"
          />
          <path
            d="M7.6 7.5H16.4L16.2 9.4H12L16 11.2L15.6 16.3L12 17.4L8.4 16.3L8.2 13.8H10.1L10.2 14.9L12 15.4L13.8 14.9L14 13H8.3L8.1 11.2H12.2L7.8 9.4L7.6 7.5Z"
            fill="#FFFFFF"
          />
        </svg>
      )

    case "react":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <circle cx="12" cy="12" r="2.1" fill="#61DAFB" />
          <ellipse
            cx="12"
            cy="12"
            rx="9.5"
            ry="3.8"
            stroke="#61DAFB"
            strokeWidth="1.6"
          />
          <ellipse
            cx="12"
            cy="12"
            rx="9.5"
            ry="3.8"
            transform="rotate(60 12 12)"
            stroke="#61DAFB"
            strokeWidth="1.6"
          />
          <ellipse
            cx="12"
            cy="12"
            rx="9.5"
            ry="3.8"
            transform="rotate(120 12 12)"
            stroke="#61DAFB"
            strokeWidth="1.6"
          />
        </svg>
      )

    case "nextjs":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <circle cx="12" cy="12" r="9.5" className="fill-[#000000] dark:fill-[#FFFFFF]" />
          <path
            d="M9 15.5V8.5L16.7 18.2M15 8.5V12.5"
            className="stroke-[#FFFFFF] dark:stroke-[#111111]"
            strokeWidth="1.7"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      )

    case "tailwind":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path
            d="M12 6.5C9.3 6.5 7.6 7.8 6.9 10.5C7.9 9.2 9.1 8.7 10.4 9C11.2 9.2 11.7 9.8 12.3 10.4C13.2 11.3 14.3 12.5 16.7 12.5C19.4 12.5 21.1 11.2 21.8 8.5C20.8 9.8 19.6 10.3 18.3 10C17.5 9.8 17 9.2 16.4 8.6C15.5 7.7 14.4 6.5 12 6.5ZM6.9 12.5C4.2 12.5 2.5 13.8 1.8 16.5C2.8 15.2 4 14.7 5.3 15C6.1 15.2 6.6 15.8 7.2 16.4C8.1 17.3 9.2 18.5 11.6 18.5C14.3 18.5 16 17.2 16.7 14.5C15.7 15.8 14.5 16.3 13.2 16C12.4 15.8 11.9 15.2 11.3 14.6C10.4 13.7 9.3 12.5 6.9 12.5Z"
            fill="#06B6D4"
          />
        </svg>
      )

    case "nodejs":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path
            d="M12 2.2L20.3 7V16.6L12 21.4L3.7 16.6V7L12 2.2Z"
            fill="#339933"
          />
          <path
            d="M9.4 14.8V9.2L14.6 14.8V9.2"
            stroke="#FFFFFF"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      )

    case "expressjs":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <rect x="2.5" y="4" width="19" height="16" rx="4" fill="#374151" />
          <path
            d="M6.5 14.8C6.5 11.9 8.1 9.8 10 9.8C11.7 9.8 12.6 11.3 12.6 12.7H7.8M12.3 14.5C11.7 15 10.9 15.2 10.1 15.2C8.3 15.2 6.5 14 6.5 12.4"
            stroke="#FFFFFF"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M14.2 10.2L17.8 15M17.8 10.2L14.2 15"
            stroke="#FFFFFF"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
        </svg>
      )

    case "rest-apis":
    case "api-dev":
      return <Globe className={className} style={{ color: "#2563EB" }} aria-hidden="true" />

    case "mongodb":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path
            d="M12 2.4C12 2.4 17.2 7.5 17.2 13.1C17.2 16.7 14.9 19.3 12.4 20.4L12 21.6L11.6 20.4C9.1 19.3 6.8 16.7 6.8 13.1C6.8 7.5 12 2.4 12 2.4Z"
            fill="#47A248"
          />
          <path
            d="M12 3.2V20.5"
            stroke="#E8F5E9"
            strokeWidth="1.2"
            strokeLinecap="round"
          />
        </svg>
      )

    case "git":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <rect
            x="12"
            y="2.1"
            width="14"
            height="14"
            rx="2.6"
            transform="rotate(45 12 2.1)"
            fill="#F05032"
          />
          <path
            d="M9.6 7.8L14.4 12.6M11.6 9.8V15.3"
            stroke="#FFFFFF"
            strokeWidth="1.7"
            strokeLinecap="round"
          />
          <circle cx="11.6" cy="9.8" r="1.4" fill="#FFFFFF" />
          <circle cx="14.6" cy="12.8" r="1.4" fill="#FFFFFF" />
          <circle cx="11.6" cy="15.7" r="1.4" fill="#FFFFFF" />
        </svg>
      )

    case "github":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M12 2.2C6.58 2.2 2.2 6.58 2.2 12C2.2 16.34 5.01 20.01 8.9 21.31C9.39 21.4 9.57 21.1 9.57 20.84C9.57 20.61 9.56 19.99 9.56 19.18C6.83 19.77 6.26 17.86 6.26 17.86C5.81 16.73 5.17 16.43 5.17 16.43C4.28 15.82 5.24 15.83 5.24 15.83C6.22 15.9 6.74 16.84 6.74 16.84C7.61 18.33 9.02 17.9 9.58 17.65C9.67 17.02 9.92 16.59 10.2 16.34C8.02 16.09 5.73 15.25 5.73 11.49C5.73 10.42 6.11 9.54 6.74 8.85C6.64 8.6 6.3 7.59 6.84 6.23C6.84 6.23 7.66 5.97 9.54 7.24C10.32 7.02 11.16 6.91 12 6.91C12.84 6.91 13.68 7.02 14.46 7.24C16.34 5.97 17.16 6.23 17.16 6.23C17.7 7.59 17.36 8.6 17.26 8.85C17.89 9.54 18.27 10.42 18.27 11.49C18.27 15.26 15.98 16.09 13.79 16.33C14.14 16.63 14.45 17.23 14.45 18.14C14.45 19.45 14.44 20.5 14.44 20.84C14.44 21.1 14.62 21.41 15.12 21.31C18.99 20.01 21.8 16.34 21.8 12C21.8 6.58 17.42 2.2 12 2.2Z"
            className="fill-[#181717] dark:fill-[#FFFFFF]"
          />
        </svg>
      )

    case "vscode":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path
            d="M17.2 2.5L21 4.4V19.6L17.2 21.5L9 14L5.2 16.9L3.5 15.9V8.1L5.2 7.1L9 10L17.2 2.5Z"
            fill="#007ACC"
          />
          <path
            d="M17.2 7.3L11.6 12L17.2 16.7V7.3Z"
            fill="#FFFFFF"
            opacity="0.92"
          />
        </svg>
      )

    case "groq":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <rect x="2.5" y="2.5" width="19" height="19" rx="5.5" fill="#F55036" />
          <path
            d="M15.4 9.5A4.2 4.2 0 1 0 16.2 12H12.4"
            stroke="#FFFFFF"
            strokeWidth="1.9"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="15.8" cy="14.5" r="1.1" fill="#FFFFFF" />
        </svg>
      )

    case "jwt":
      return (
        <KeyRound
          className={`${className} text-[#111111] dark:text-[#FFFFFF]`}
          aria-hidden="true"
        />
      )

    case "leaflet":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path
            d="M19.5 4.5C12.5 4.5 6.5 9.2 6.5 16.2C6.5 17.6 6.8 18.8 7.3 19.8C8.3 20.3 9.5 20.5 10.9 20.5C17.8 20.5 19.5 11.5 19.5 4.5Z"
            fill="#199900"
          />
          <path
            d="M4.5 19.5C7.8 16.2 11.8 12.2 16.5 7.5"
            stroke="#FFFFFF"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
        </svg>
      )

    case "upstash":
      return <Zap className={className} style={{ color: "#00B87C" }} aria-hidden="true" />

    case "mysql":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <ellipse cx="12" cy="6.5" rx="7.5" ry="3" fill="#00758F" />
          <path
            d="M4.5 6.5V12C4.5 13.66 7.86 15 12 15C16.14 15 19.5 13.66 19.5 12V6.5"
            stroke="#00758F"
            strokeWidth="1.8"
          />
          <path
            d="M4.5 12V17.5C4.5 19.16 7.86 20.5 12 20.5C16.14 20.5 19.5 19.16 19.5 17.5V12"
            stroke="#F29111"
            strokeWidth="1.8"
          />
        </svg>
      )

    case "redis":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path d="M12 3.2L20.5 7.2L12 11.2L3.5 7.2L12 3.2Z" fill="#DC382D" />
          <path
            d="M3.5 11.8L12 15.8L20.5 11.8"
            stroke="#DC382D"
            strokeWidth="1.9"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M3.5 16.4L12 20.4L20.5 16.4"
            stroke="#A41E11"
            strokeWidth="1.9"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      )

    case "postman":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <circle cx="12" cy="12" r="9.5" fill="#FF6C37" />
          <path
            d="M14.8 8.6L8.4 13.2L11.2 14.3L12.5 16.8L14.8 8.6Z"
            fill="#FFFFFF"
          />
        </svg>
      )

    case "figma":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path d="M8.5 3H12V9.5H8.5A3.25 3.25 0 0 1 8.5 3Z" fill="#F24E1E" />
          <path d="M12 3H15.5A3.25 3.25 0 0 1 15.5 9.5H12V3Z" fill="#FF7262" />
          <path d="M8.5 9.5H12V16H8.5A3.25 3.25 0 0 1 8.5 9.5Z" fill="#A259FF" />
          <circle cx="15.25" cy="12.75" r="3.25" fill="#1ABCFE" />
          <path d="M8.5 16H12V19.25A3.25 3.25 0 1 1 8.5 16Z" fill="#0ACF83" />
        </svg>
      )

    case "vercel":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path
            d="M12 4L21 19.5H3L12 4Z"
            className="fill-[#111111] dark:fill-[#FFFFFF]"
          />
        </svg>
      )

    case "render":
      return <Server className={className} style={{ color: "#46E3B7" }} aria-hidden="true" />

    case "dsa":
    case "aoa":
      return <Binary className={className} style={{ color: "#2563EB" }} aria-hidden="true" />

    case "oop":
      return <Boxes className={className} style={{ color: "#2563EB" }} aria-hidden="true" />

    case "db-mgmt":
      return <Database className={className} style={{ color: "#2563EB" }} aria-hidden="true" />

    case "os":
      return <Cpu className={className} style={{ color: "#2563EB" }} aria-hidden="true" />

    case "networks":
      return <Network className={className} style={{ color: "#2563EB" }} aria-hidden="true" />

    default:
      return <Workflow className={className} style={{ color: "#2563EB" }} aria-hidden="true" />
  }
}
