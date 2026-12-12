"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { motion, useReducedMotion } from "motion/react"
import { SITE_CONFIG } from "@/config/site"
import { trySmoothScrollOnHome } from "@/lib/home-navigation"

export function Footer() {
  const pathname = usePathname()
  const shouldReduceMotion = useReducedMotion()

  const githubItem = SITE_CONFIG.social.find((item) => item.id === "github")
  const linkedinItem = SITE_CONFIG.social.find((item) => item.id === "linkedin")

  return (
    <footer className="relative z-30 border-t border-[#262626] bg-[#141413] text-[#F4F3EF] print:hidden">
      <motion.div
        initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        className="mx-auto max-w-6xl px-6 pt-12 pb-10 sm:px-8 sm:pt-16 sm:pb-12"
      >
        {/* Top Monospace Metadata Row */}
        <div className="grid grid-cols-1 gap-6 font-mono text-xs leading-relaxed text-[#E5E4DF]/90 sm:grid-cols-3">
          <div>
            <p>{SITE_CONFIG.title}</p>
            <p className="text-[#A1A1AA]">Clean Code, Modern UI,</p>
            <p className="text-[#A1A1AA]">Web &amp; AI Solutions</p>
          </div>

          <div className="sm:justify-self-center">
            <p>B.Tech CSE · LPU</p>
            <Link
              href="/projects"
              onClick={(event) =>
                trySmoothScrollOnHome(
                  pathname,
                  "/projects",
                  Boolean(shouldReduceMotion),
                  event
                )
              }
              className="mt-0.5 inline-block text-[#F4F3EF] underline decoration-[#F4F3EF]/45 underline-offset-4 transition-colors hover:text-[#60A5FA] hover:decoration-[#60A5FA]"
            >
              View Work
            </Link>
          </div>

          <div className="sm:text-right">
            <p>{SITE_CONFIG.contact.location}</p>
            <p className="text-[#A1A1AA]">2026</p>
          </div>
        </div>

        {/* Center Massive Editorial Wordmark */}
        <div className="my-10 overflow-hidden sm:my-14">
          <Link
            href="/"
            onClick={(event) =>
              trySmoothScrollOnHome(
                pathname,
                "/",
                Boolean(shouldReduceMotion),
                event
              )
            }
            className="block w-full text-center font-bold tracking-[-0.045em] text-[#F4F3EF] leading-[0.92] transition-opacity duration-300 hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#60A5FA]"
            style={{ fontSize: "clamp(2.55rem, 11.2vw, 9.1rem)" }}
          >
            {SITE_CONFIG.displayName.toLowerCase()}
          </Link>
        </div>

        {/* Lower-Middle Contact & Email Row */}
        <div className="grid grid-cols-1 gap-3 font-mono text-xs sm:grid-cols-3 sm:items-center">
          <div>
            <Link
              href="/contact"
              onClick={(event) =>
                trySmoothScrollOnHome(
                  pathname,
                  "/contact",
                  Boolean(shouldReduceMotion),
                  event
                )
              }
              className="inline-block text-[#E5E4DF] underline decoration-[#E5E4DF]/45 underline-offset-4 transition-colors hover:text-[#60A5FA] hover:decoration-[#60A5FA]"
            >
              Contact
            </Link>
          </div>

          <div className="sm:justify-self-center">
            <a
              href={SITE_CONFIG.contact.emailHref}
              className="inline-block break-all text-[#E5E4DF] underline decoration-[#E5E4DF]/45 underline-offset-4 transition-colors hover:text-[#60A5FA] hover:decoration-[#60A5FA] sm:break-normal"
            >
              {SITE_CONFIG.contact.email}
            </a>
          </div>

          <div className="hidden sm:block" aria-hidden="true" />
        </div>

        {/* Bottom Copyright & Social Row */}
        <div className="mt-5 flex flex-col gap-3 font-mono text-xs text-[#A1A1AA] sm:flex-row sm:items-center sm:justify-between">
          <p className="flex flex-wrap items-center gap-x-2 gap-y-1">
            <span>© 2026 {SITE_CONFIG.displayName}</span>
            <span aria-hidden="true">|</span>
            {githubItem?.href && (
              <a
                href={githubItem.href}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#E5E4DF] underline decoration-[#E5E4DF]/40 underline-offset-4 transition-colors hover:text-[#60A5FA] hover:decoration-[#60A5FA]"
              >
                GitHub
              </a>
            )}
            {githubItem?.href && linkedinItem?.href && (
              <span aria-hidden="true">·</span>
            )}
            {linkedinItem?.href && (
              <a
                href={linkedinItem.href}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#E5E4DF] underline decoration-[#E5E4DF]/40 underline-offset-4 transition-colors hover:text-[#60A5FA] hover:decoration-[#60A5FA]"
              >
                LinkedIn
              </a>
            )}
          </p>

          <div className="flex items-center gap-4">
            <Link
              href="/resume"
              className="text-[#E5E4DF] underline decoration-[#E5E4DF]/40 underline-offset-4 transition-colors hover:text-[#60A5FA] hover:decoration-[#60A5FA]"
            >
              Resume
            </Link>
          </div>
        </div>
      </motion.div>
    </footer>
  )
}
