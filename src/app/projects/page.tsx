import type { Metadata } from "next"
import { ProjectsContent } from "@/components/projects/ProjectsContent"
import { SITE_CONFIG } from "@/config/site"

const title = `Projects – ${SITE_CONFIG.displayName} | ${SITE_CONFIG.title}`
const description =
  "Featured full-stack and AI projects built by Piyush Chandra — Shop Management System, AI Science Advisor, Garib Awas Yojana, and Yatra Travel Management."

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/projects" },
  openGraph: { title, description, type: "website" },
  twitter: { card: "summary_large_image", title, description },
}

export default function ProjectsPage() {
  return <ProjectsContent />
}
