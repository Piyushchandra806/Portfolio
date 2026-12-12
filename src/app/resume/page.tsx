import type { Metadata } from "next"
import { SITE_CONFIG } from "@/config/site"
import { ResumeContent } from "@/components/resume/ResumeContent"

const title = `Resume – ${SITE_CONFIG.displayName} | ${SITE_CONFIG.title}`
const description = `Resume preview and download page for ${SITE_CONFIG.displayName}, ${SITE_CONFIG.title}.`

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/resume" },
  openGraph: { title, description, type: "website" },
  twitter: { card: "summary_large_image", title, description },
}

export default function ResumePage() {
  return <ResumeContent />
}
