import type { Metadata } from "next"
import { ExperienceContent } from "@/components/experience/ExperienceContent"
import { SITE_CONFIG } from "@/config/site"

const title = `Experience & Achievements – ${SITE_CONFIG.displayName} | ${SITE_CONFIG.title}`
const description =
  "Achievements and development timeline of Piyush Chandra — athletics, communication credentials, academic projects, and professional development."

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/experience" },
  openGraph: { title, description, type: "website" },
  twitter: { card: "summary_large_image", title, description },
}

export default function ExperiencePage() {
  return <ExperienceContent />
}
