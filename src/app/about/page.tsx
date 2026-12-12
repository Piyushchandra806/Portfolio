import type { Metadata } from "next"
import { AboutContent } from "@/components/about/AboutContent"
import { SITE_CONFIG } from "@/config/site"

const title = `About – ${SITE_CONFIG.displayName} | ${SITE_CONFIG.title}`
const description =
  "Get to know Piyush Chandra — B.Tech CSE student at Lovely Professional University (LPU) and Full Stack Developer."

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/about" },
  openGraph: { title, description, type: "profile" },
  twitter: { card: "summary_large_image", title, description },
}

export default function AboutPage() {
  return <AboutContent />
}
