import type { Metadata, Viewport } from "next"
import type { ReactNode } from "react"
import { CustomCursor } from "@/components/CustomCursor"
import { FloatingWhatsApp } from "@/components/FloatingWhatsApp"
import { Footer } from "@/components/Footer"
import { MotionProvider } from "@/components/MotionProvider"
import { Navbar } from "@/components/Navbar"
import { ScrollProgress } from "@/components/ScrollProgress"
import { ThemeProvider } from "@/components/ThemeProvider"
import { SITE_CONFIG } from "@/config/site"
import { getSiteUrl } from "@/lib/site-url"
import { Analytics } from '@vercel/analytics/next';
import "./globals.css"

const siteUrl = getSiteUrl()

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: `${SITE_CONFIG.displayName} – ${SITE_CONFIG.title}`,
  description: SITE_CONFIG.description,
  keywords: [
    "Piyush Chandra",
    "Full Stack Developer",
    "Next.js",
    "React",
    "TypeScript",
    "Node.js",
    "MongoDB",
    "Lovely Professional University",
    "Software Developer India",
  ],
  authors: [{ name: SITE_CONFIG.displayName, url: siteUrl }],
  creator: SITE_CONFIG.displayName,
  alternates: {
    canonical: "/",
  },
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    title: `${SITE_CONFIG.displayName} – ${SITE_CONFIG.title}`,
    description: SITE_CONFIG.description,
    url: siteUrl,
    siteName: SITE_CONFIG.displayName,
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: `${SITE_CONFIG.displayName} – ${SITE_CONFIG.title}`,
    description: SITE_CONFIG.description,
  },
}

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#FFFFFF" },
    { media: "(prefers-color-scheme: dark)", color: "#0A0A0A" },
  ],
  width: "device-width",
  initialScale: 1,
}

const THEME_INIT_SCRIPT = `
try {
  var t = localStorage.getItem('portfolio-theme');
  if (t === 'dark') {
    document.documentElement.classList.add('dark');
    document.documentElement.style.colorScheme = 'dark';
  }
} catch (e) {}
`

const PERSON_JSON_LD = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: SITE_CONFIG.displayName,
  jobTitle: SITE_CONFIG.title,
  description: SITE_CONFIG.description,
  url: siteUrl,
  email: SITE_CONFIG.contact.emailHref,
  telephone: `+91${SITE_CONFIG.contact.phoneDisplay}`,
  address: {
    "@type": "PostalAddress",
    addressCountry: "IN",
  },
  alumniOf: {
    "@type": "CollegeOrUniversity",
    name: "Lovely Professional University",
  },
  sameAs: SITE_CONFIG.social
    .filter((item) => item.id !== "email" && item.href.startsWith("http"))
    .map((item) => item.href),
  knowsAbout: [
    "Full Stack Development",
    "React.js",
    "Next.js",
    "TypeScript",
    "JavaScript",
    "Node.js",
    "Express.js",
    "MongoDB",
    "Python",
    "C++",
    "Tailwind CSS",
  ],
}

export default function RootLayout({
  children,
}: Readonly<{
  children: ReactNode
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(PERSON_JSON_LD) }}
        />
      </head>
      <body className="min-h-screen bg-[#FFFFFF] text-[#111111] antialiased dark:bg-[#0A0A0A] dark:text-[#F5F5F5]">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[120] focus:rounded-full focus:bg-[#111111] focus:px-4 focus:py-2 focus:text-xs focus:font-medium focus:text-white focus:shadow-lg focus:outline-2 focus:outline-offset-2 focus:outline-[#2563EB] dark:focus:bg-[#FFFFFF] dark:focus:text-[#111111]"
        >
          Skip to main content
        </a>
        <ThemeProvider>
          <MotionProvider>
            <ScrollProgress />
            <CustomCursor />
            <div className="min-h-screen overflow-x-clip bg-[#FFFFFF] text-[#111111] transition-colors duration-300 dark:bg-[#0A0A0A] dark:text-[#F5F5F5]">
              <Navbar />
              <main id="main-content" tabIndex={-1} className="outline-none">
                {children}
              </main>
              <Footer />
              <FloatingWhatsApp />
            </div>
          </MotionProvider>
        </ThemeProvider>
        <Analytics />
      </body>
    </html>
  )
}
