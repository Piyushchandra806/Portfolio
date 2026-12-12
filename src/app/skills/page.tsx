import type { Metadata } from "next"
import { SkillsContent } from "@/components/skills/SkillsContent"
import { SITE_CONFIG } from "@/config/site"

const title = `Skills – ${SITE_CONFIG.displayName} | ${SITE_CONFIG.title}`
const description =
  "Technical skills of Piyush Chandra across programming languages, frontend, backend, MongoDB, developer tools, and computer science fundamentals."

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/skills" },
  openGraph: { title, description, type: "website" },
  twitter: { card: "summary_large_image", title, description },
}

export default function SkillsPage() {
  return <SkillsContent />
}
