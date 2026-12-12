import type { Metadata } from "next"
import { SITE_CONFIG } from "@/config/site"
import { ContactContent } from "@/components/contact/ContactContent"

const title = `Contact – ${SITE_CONFIG.displayName} | ${SITE_CONFIG.title}`
const description = `Get in touch with ${SITE_CONFIG.displayName}, Full Stack Developer based in ${SITE_CONFIG.contact.location}. Open to internships, freelance projects, and development opportunities.`

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/contact" },
  openGraph: { title, description, type: "website" },
  twitter: { card: "summary_large_image", title, description },
}

export default function ContactPage() {
  return <ContactContent />
}
