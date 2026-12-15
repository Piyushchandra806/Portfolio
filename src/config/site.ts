export interface NavItem {
  id: string
  label: string
  href: string
  implemented: boolean
}

export interface SocialLinkItem {
  id: "github" | "linkedin" | "email"
  name: string
  /**
   * Leave as "" until your real profile URL is ready.
   * Empty strings render as clearly marked placeholders instead of linking to fake profiles.
   */
  href: string
  placeholderLabel: string
  ariaLabel: string
}

const WHATSAPP_PREFILL_MESSAGE =
  "Hi Piyush, I visited your portfolio and would like to connect with you."

export const SITE_CONFIG = {
  brandName: "PIYUSH CHANDRA",
  displayName: "Piyush Chandra",
  greeting: "HELLO",
  heroHeading: "Piyush Chandra.",
  title: "Full Stack Developer",
  description:
    "I build modern digital experiences and practical software solutions through clean code, thoughtful design, and innovative technologies.",
  primaryCta: {
    label: "Explore My Work",
    href: "/projects",
  },
  secondaryCta: {
    label: "Download Resume",
    href: "/resume",
  },
  resume: {
    /**
     * Place your actual PDF at /public/resume.pdf and flip `isAvailable` to `true`
     * to activate direct PDF downloads across the navbar, hero, and /resume page.
     */
    filePath: "/resume.pdf",
    isAvailable: true,
    pageHref: "/resume",
  },
  contact: {
    location: "India",
    phoneDisplay: "7489804335",
    phoneHref: "tel:+917489804335",
    whatsappDisplay: "7415751202",
    whatsappPrefillMessage: WHATSAPP_PREFILL_MESSAGE,
    whatsappHref: `https://wa.me/917415751202?text=${encodeURIComponent(WHATSAPP_PREFILL_MESSAGE)}`,
    email: "piyushchandr806@gmail.com",
    emailHref: "mailto:piyushchandr806@gmail.com",
    availabilityTitle: "Currently Open to Opportunities",
    availabilitySummary:
      "Open to Internships, Freelance Projects and Development Opportunities.",
    availabilityDetail:
      "I'm interested in internships, freelance development projects and opportunities to build meaningful digital products.",
  },
  social: [
    {
      id: "github",
      name: "GitHub",
      href: "https://github.com/Piyushchandra806",
      placeholderLabel: "github.com/Piyushchandra806",
      ariaLabel: "Visit Piyush Chandra on GitHub",
    },
    {
      id: "linkedin",
      name: "LinkedIn",
      href: "https://www.linkedin.com/in/piyush806/",
      placeholderLabel: "linkedin.com/in/piyush806",
      ariaLabel: "Visit Piyush Chandra on LinkedIn",
    },
    {
      id: "email",
      name: "Email",
      href: "mailto:piyushchandr806@gmail.com",
      placeholderLabel: "piyushchandr806@gmail.com",
      ariaLabel: "Send an email to Piyush Chandra",
    },
  ] satisfies SocialLinkItem[],
  navItems: [
    { id: "home", label: "Home", href: "/", implemented: true },
    { id: "about", label: "About", href: "/about", implemented: true },
    { id: "skills", label: "Skills", href: "/skills", implemented: true },
    { id: "projects", label: "Projects", href: "/projects", implemented: true },
    { id: "experience", label: "Experience", href: "/experience", implemented: true },
    { id: "contact", label: "Contact", href: "/contact", implemented: true },
  ] satisfies NavItem[],
  images: {
    desktop: {
      src: "/images/portrait-desktop.jpg",
      width: 1248,
      height: 832,
      alt: "Black and white portrait of Piyush Chandra speaking at a podium",
    },
    mobile: {
      src: "/images/portrait-mobile.jpg",
      width: 864,
      height: 1152,
      alt: "Black and white portrait of Piyush Chandra speaking at a podium",
    },
    desktopDark: {
      src: "/images/portrait-desktop-dark.jpg",
      width: 1024,
      height: 683,
      alt: "Black and white portrait of Piyush Chandra speaking at a podium",
    },
    mobileDark: {
      src: "/images/portrait-mobile-dark.jpg",
      width: 768,
      height: 1024,
      alt: "Black and white portrait of Piyush Chandra speaking at a podium",
    },
  },
} as const
