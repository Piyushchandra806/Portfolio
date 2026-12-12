"use client"

import { useState } from "react"
import Link from "next/link"
import { motion, useReducedMotion } from "motion/react"
import {
  ArrowLeft,
  Download,
  ExternalLink,
  FileText,
  Github,
  Info,
  Linkedin,
  Mail,
  MapPin,
  Phone,
  Printer,
} from "lucide-react"
import {
  ABOUT_DATA,
  ACHIEVEMENTS_DATA,
  CERTIFICATIONS_DATA,
  DSA_TRAINING,
  EDUCATION_RECORDS,
  SKILLS_DATA,
} from "@/config/portfolio-data"
import { PROJECTS_DATA } from "@/config/projects-data"
import { SITE_CONFIG } from "@/config/site"
import { PageTransition } from "@/components/PageTransition"

const SPRING_BUTTON = {
  type: "spring",
  stiffness: 360,
  damping: 26,
} as const

export function ResumeContent() {
  const shouldReduceMotion = useReducedMotion()
  const { isAvailable, filePath } = SITE_CONFIG.resume
  const [viewMode, setViewMode] = useState<"pdf" | "structured">(
    isAvailable ? "pdf" : "structured"
  )

  const handlePrint = () => {
    if (viewMode === "pdf") {
      setViewMode("structured")
      setTimeout(() => window.print(), 120)
      return
    }
    window.print()
  }

  return (
    <PageTransition>
      <div className="bg-[#FFFFFF] transition-colors duration-300 dark:bg-[#0A0A0A] print:bg-white">
        {/* Top Action Bar (Hidden when printing) */}
        <section className="mx-auto max-w-5xl px-6 pt-12 pb-8 sm:px-8 sm:pt-16 print:hidden">
          <motion.div
            initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col justify-between gap-6 border-b border-[#EAEAEA] pb-8 dark:border-[#262626] md:flex-row md:items-end"
          >
            <div>
              <Link
                href="/"
                className="group inline-flex items-center gap-2 rounded-full border border-[#EAEAEA] bg-[#F5F5F5]/75 px-3.5 py-1.5 text-xs font-medium text-[#777777] transition-colors hover:border-[#111111]/20 hover:text-[#111111] dark:border-[#262626] dark:bg-[#161616] dark:text-[#A1A1AA] dark:hover:border-white/25 dark:hover:text-[#FFFFFF]"
              >
                <ArrowLeft
                  className="h-3.5 w-3.5 transition-transform duration-200 group-hover:-translate-x-0.5"
                  aria-hidden="true"
                />
                <span>Back to Home</span>
              </Link>

              <p className="mt-6 font-mono text-xs font-medium tracking-[0.22em] text-[#2563EB] uppercase dark:text-[#60A5FA]">
                CURRICULUM VITAE
              </p>
              <h1 className="mt-2.5 text-3xl font-semibold tracking-[-0.03em] text-[#111111] dark:text-[#FFFFFF] sm:text-4xl">
                Resume
              </h1>
              <p className="mt-2 max-w-xl text-sm leading-relaxed text-[#777777] dark:text-[#A1A1AA]">
                View the official resume PDF directly or switch to the clean responsive summary below.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              {isAvailable ? (
                <>
                  <motion.a
                    href={filePath}
                    download="Piyush_Chandra_Resume.pdf"
                    whileHover={shouldReduceMotion ? undefined : { y: -2, scale: 1.015 }}
                    whileTap={{ scale: 0.98 }}
                    transition={SPRING_BUTTON}
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[#111111] px-5 py-2.5 text-sm font-medium text-white shadow-[0_6px_20px_rgba(17,17,17,0.12)] transition-colors hover:bg-[#2563EB] dark:bg-[#FFFFFF] dark:text-[#111111] dark:hover:bg-[#2563EB] dark:hover:text-white"
                  >
                    <Download className="h-4 w-4" aria-hidden="true" />
                    <span>Download Resume</span>
                  </motion.a>

                  <motion.a
                    href={filePath}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={shouldReduceMotion ? undefined : { y: -2, scale: 1.015 }}
                    whileTap={{ scale: 0.98 }}
                    transition={SPRING_BUTTON}
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-[#EAEAEA] bg-[#FFFFFF] px-4 py-2.5 text-sm font-medium text-[#111111] transition-colors hover:border-[#111111]/25 hover:bg-[#F5F5F5] dark:border-[#262626] dark:bg-[#141414] dark:text-[#F5F5F5] dark:hover:border-white/25 dark:hover:bg-[#1C1C1C]"
                  >
                    <span>Open PDF</span>
                    <ExternalLink className="h-3.5 w-3.5 text-[#777777] dark:text-[#A1A1AA]" aria-hidden="true" />
                  </motion.a>
                </>
              ) : (
                <button
                  type="button"
                  disabled
                  aria-disabled="true"
                  title={`PDF download activates after uploading ${filePath} and enabling SITE_CONFIG.resume.isAvailable`}
                  className="inline-flex min-h-[44px] cursor-not-allowed items-center gap-2 rounded-full border border-dashed border-[#EAEAEA] bg-[#F5F5F5] px-5 py-2.5 text-sm font-medium text-[#777777] dark:border-[#262626] dark:bg-[#161616] dark:text-[#71717A]"
                >
                  <Download className="h-4 w-4" aria-hidden="true" />
                  <span>Download Resume (PDF Pending)</span>
                </button>
              )}

              <motion.button
                type="button"
                onClick={handlePrint}
                whileHover={shouldReduceMotion ? undefined : { y: -2, scale: 1.015 }}
                whileTap={{ scale: 0.98 }}
                transition={SPRING_BUTTON}
                className="inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-full border border-[#EAEAEA] bg-[#FFFFFF] px-4 py-2.5 text-sm font-medium text-[#111111] transition-colors hover:border-[#111111]/25 hover:bg-[#F5F5F5] dark:border-[#262626] dark:bg-[#141414] dark:text-[#F5F5F5] dark:hover:border-white/25 dark:hover:bg-[#1C1C1C]"
              >
                <Printer className="h-4 w-4 text-[#777777] dark:text-[#A1A1AA]" aria-hidden="true" />
                <span>Print</span>
              </motion.button>
            </div>
          </motion.div>

          {/* View Mode Switcher when PDF is available */}
          {isAvailable ? (
            <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
              <div
                role="tablist"
                aria-label="Resume display mode"
                className="inline-flex rounded-full border border-[#EAEAEA] bg-[#F5F5F5]/80 p-1 dark:border-[#262626] dark:bg-[#141414]"
              >
                <button
                  type="button"
                  role="tab"
                  aria-selected={viewMode === "pdf"}
                  onClick={() => setViewMode("pdf")}
                  className={`cursor-pointer rounded-full px-4 py-1.5 text-xs font-medium transition-colors ${
                    viewMode === "pdf"
                      ? "bg-[#111111] text-white dark:bg-[#FFFFFF] dark:text-[#111111]"
                      : "text-[#777777] hover:text-[#111111] dark:text-[#A1A1AA] dark:hover:text-[#FFFFFF]"
                  }`}
                >
                  Official PDF Viewer
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={viewMode === "structured"}
                  onClick={() => setViewMode("structured")}
                  className={`cursor-pointer rounded-full px-4 py-1.5 text-xs font-medium transition-colors ${
                    viewMode === "structured"
                      ? "bg-[#111111] text-white dark:bg-[#FFFFFF] dark:text-[#111111]"
                      : "text-[#777777] hover:text-[#111111] dark:text-[#A1A1AA] dark:hover:text-[#FFFFFF]"
                  }`}
                >
                  Structured Summary
                </button>
              </div>
              <p className="font-mono text-[11px] text-[#777777] dark:text-[#A1A1AA]">
                FILE: public{filePath}
              </p>
            </div>
          ) : (
            <motion.div
              initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.08 }}
              className="mt-6 flex items-start gap-3 rounded-2xl border border-[#2563EB]/20 bg-[#2563EB]/[0.05] p-4 text-xs leading-relaxed text-[#111111]/85 dark:border-[#60A5FA]/25 dark:bg-[#2563EB]/10 dark:text-[#E4E4E7]"
            >
              <Info
                className="mt-0.5 h-4 w-4 shrink-0 text-[#2563EB] dark:text-[#60A5FA]"
                aria-hidden="true"
              />
              <div>
                <p className="font-medium text-[#111111] dark:text-[#FFFFFF]">
                  Actual Resume PDF Placeholder Active
                </p>
                <p className="mt-1 text-[#777777] dark:text-[#A1A1AA]">
                  Direct PDF download is disabled until your final PDF is placed at{" "}
                  <code className="rounded bg-black/5 px-1.5 py-0.5 font-mono text-[11px] dark:bg-white/10">
                    public{filePath}
                  </code>{" "}
                  and{" "}
                  <code className="rounded bg-black/5 px-1.5 py-0.5 font-mono text-[11px] dark:bg-white/10">
                    SITE_CONFIG.resume.isAvailable
                  </code>{" "}
                  is set to{" "}
                  <code className="rounded bg-black/5 px-1.5 py-0.5 font-mono text-[11px] dark:bg-white/10">
                    true
                  </code>
                  .
                </p>
              </div>
            </motion.div>
          )}
        </section>

        {/* Embedded PDF Viewer OR Structured Document Preview */}
        <section className="mx-auto max-w-5xl px-6 pb-20 sm:px-8 print:max-w-none print:px-0 print:pb-0">
          {isAvailable && viewMode === "pdf" ? (
            <motion.div
              initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="overflow-hidden rounded-3xl border border-[#EAEAEA] bg-[#F5F5F5] shadow-[0_14px_48px_rgba(17,17,17,0.04)] dark:border-[#262626] dark:bg-[#141414] dark:shadow-[0_14px_48px_rgba(0,0,0,0.45)] print:hidden"
            >
              <iframe
                src={`${filePath}#view=FitH`}
                title={`${SITE_CONFIG.displayName} Resume PDF`}
                className="h-[68vh] min-h-[420px] w-full border-0 bg-white sm:h-[78vh] sm:min-h-[560px]"
              />
            </motion.div>
          ) : (
            <motion.article
              initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1], delay: 0.08 }}
              aria-label="Resume document preview"
              className="rounded-3xl border border-[#EAEAEA] bg-[#FFFFFF] p-7 shadow-[0_14px_48px_rgba(17,17,17,0.04)] dark:border-[#262626] dark:bg-[#141414] dark:shadow-[0_14px_48px_rgba(0,0,0,0.45)] sm:p-12 print:rounded-none print:border-0 print:bg-white print:p-0 print:shadow-none"
            >
              {/* Document Header */}
              <header className="flex flex-col justify-between gap-5 border-b border-[#EAEAEA] pb-7 dark:border-[#262626] sm:flex-row sm:items-end print:border-[#EAEAEA]">
                <div>
                  <div className="inline-flex items-center gap-2 font-mono text-[11px] tracking-[0.18em] text-[#2563EB] uppercase dark:text-[#60A5FA] print:hidden">
                    <FileText className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>RESUME DOCUMENT PREVIEW</span>
                  </div>
                  <h2 className="mt-2 text-2xl font-semibold tracking-[-0.03em] text-[#111111] dark:text-[#FFFFFF] sm:text-3xl print:mt-0 print:text-[#111111]">
                    {SITE_CONFIG.displayName}
                  </h2>
                  <p className="mt-1 text-sm font-medium text-[#777777] dark:text-[#A1A1AA] print:text-[#555555]">
                    {SITE_CONFIG.title}
                  </p>
                  <div className="mt-3 flex flex-wrap items-center gap-3 text-xs text-[#777777] dark:text-[#A1A1AA]">
                    {SITE_CONFIG.social
                      .filter((s) => s.id !== "email" && s.href)
                      .map((social) => {
                        const Icon = social.id === "github" ? Github : Linkedin
                        return (
                          <a
                            key={social.id}
                            href={social.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 transition-colors hover:text-[#2563EB] dark:hover:text-[#60A5FA] print:text-[#111111]"
                          >
                            <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>{social.placeholderLabel}</span>
                          </a>
                        )
                      })}
                  </div>
                </div>

                <div className="space-y-1.5 text-xs text-[#777777] dark:text-[#A1A1AA] sm:text-right print:text-[#555555]">
                  <p className="inline-flex items-center gap-1.5 sm:justify-end">
                    <Mail className="h-3.5 w-3.5 text-[#2563EB] dark:text-[#60A5FA]" aria-hidden="true" />
                    <span>{SITE_CONFIG.contact.email}</span>
                  </p>
                  <p className="flex items-center gap-1.5 sm:justify-end">
                    <Phone className="h-3.5 w-3.5 text-[#2563EB] dark:text-[#60A5FA]" aria-hidden="true" />
                    <span>+91 {SITE_CONFIG.contact.phoneDisplay}</span>
                  </p>
                  <p className="flex items-center gap-1.5 sm:justify-end">
                    <MapPin className="h-3.5 w-3.5 text-[#2563EB] dark:text-[#60A5FA]" aria-hidden="true" />
                    <span>{SITE_CONFIG.contact.location}</span>
                  </p>
                </div>
              </header>

              {/* Summary */}
              <div className="border-b border-[#EAEAEA] py-6 dark:border-[#262626] print:border-[#EAEAEA]">
                <h3 className="font-mono text-[11px] font-semibold tracking-[0.18em] text-[#2563EB] uppercase dark:text-[#60A5FA]">
                  PROFILE
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#111111]/85 dark:text-[#D4D4D8] print:text-[#111111]">
                  {ABOUT_DATA.introLead} {SITE_CONFIG.contact.availabilitySummary}
                </p>
              </div>

              {/* Technical Skills */}
              <div className="border-b border-[#EAEAEA] py-6 dark:border-[#262626] print:border-[#EAEAEA]">
                <h3 className="font-mono text-[11px] font-semibold tracking-[0.18em] text-[#2563EB] uppercase dark:text-[#60A5FA]">
                  TECHNICAL SKILLS
                </h3>
                <div className="mt-3.5 grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {SKILLS_DATA.map((category) => (
                    <div key={category.id}>
                      <p className="text-xs font-semibold text-[#111111] dark:text-[#FFFFFF] print:text-[#111111]">
                        {category.label}
                      </p>
                      <p className="mt-1 text-xs leading-relaxed text-[#777777] dark:text-[#A1A1AA] print:text-[#555555]">
                        {category.items.map((item) => item.name).join(" · ")}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Projects */}
              <div className="border-b border-[#EAEAEA] py-6 dark:border-[#262626] print:border-[#EAEAEA]">
                <h3 className="font-mono text-[11px] font-semibold tracking-[0.18em] text-[#2563EB] uppercase dark:text-[#60A5FA]">
                  PROJECTS
                </h3>
                <div className="mt-4 space-y-4">
                  {PROJECTS_DATA.map((project) => (
                    <div key={project.id}>
                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <p className="text-sm font-semibold text-[#111111] dark:text-[#FFFFFF] print:text-[#111111]">
                          {project.title}
                        </p>
                        <p className="font-mono text-[11px] text-[#777777] dark:text-[#A1A1AA] print:text-[#555555]">
                          {project.technologies.map((tech) => tech.name).join(" · ")}
                        </p>
                      </div>
                      <p className="mt-1 text-xs leading-relaxed text-[#777777] dark:text-[#A1A1AA] print:text-[#444444]">
                        {project.description}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Training & Certifications */}
              <div className="border-b border-[#EAEAEA] py-6 dark:border-[#262626] print:border-[#EAEAEA]">
                <h3 className="font-mono text-[11px] font-semibold tracking-[0.18em] text-[#2563EB] uppercase dark:text-[#60A5FA]">
                  TRAINING &amp; CERTIFICATIONS
                </h3>
                <div className="mt-3">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <p className="text-xs font-semibold text-[#111111] dark:text-[#FFFFFF] print:text-[#111111]">
                      {DSA_TRAINING.title} — {DSA_TRAINING.provider}
                    </p>
                    <span className="font-mono text-[11px] text-[#777777] dark:text-[#A1A1AA]">
                      {DSA_TRAINING.period}
                    </span>
                  </div>
                  <ul className="mt-2.5 space-y-1.5 text-xs text-[#777777] dark:text-[#A1A1AA] print:text-[#444444]">
                    {CERTIFICATIONS_DATA.map((cert) => (
                      <li key={cert.title} className="flex flex-wrap items-baseline justify-between gap-2">
                        <span>
                          <strong className="font-medium text-[#111111] dark:text-[#F5F5F5] print:text-[#111111]">
                            {cert.title}
                          </strong>{" "}
                          · {cert.issuer}
                        </span>
                        {cert.period && (
                          <span className="font-mono text-[11px]">{cert.period}</span>
                        )}
                      </li>
                    ))}
                    {ACHIEVEMENTS_DATA.map((item) => (
                      <li key={item.id}>
                        <strong className="font-medium text-[#111111] dark:text-[#F5F5F5] print:text-[#111111]">
                          {item.title}
                        </strong>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Education */}
              <div className="pt-6">
                <h3 className="font-mono text-[11px] font-semibold tracking-[0.18em] text-[#2563EB] uppercase dark:text-[#60A5FA]">
                  EDUCATION
                </h3>
                <div className="mt-3.5 space-y-3">
                  {EDUCATION_RECORDS.map((edu) => (
                    <div
                      key={`${edu.institution}-${edu.period}`}
                      className="flex flex-col justify-between gap-1 sm:flex-row sm:items-baseline"
                    >
                      <div>
                        <p className="text-xs font-semibold text-[#111111] dark:text-[#FFFFFF] print:text-[#111111]">
                          {edu.institution}
                        </p>
                        <p className="text-xs text-[#777777] dark:text-[#A1A1AA] print:text-[#555555]">
                          {edu.credential}
                        </p>
                      </div>
                      <p className="font-mono text-[11px] text-[#777777] dark:text-[#A1A1AA] sm:text-right print:text-[#555555]">
                        {edu.location} · {edu.period}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </motion.article>
          )}
        </section>
      </div>
    </PageTransition>
  )
}
