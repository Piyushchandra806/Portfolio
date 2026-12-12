"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { motion, useReducedMotion } from "motion/react"
import { SITE_CONFIG } from "@/config/site"
import { useTheme } from "@/components/ThemeProvider"
import WarpText from "@/components/WarpText"
import { trySmoothScrollOnHome } from "@/lib/home-navigation"

export function Footer() {
  const pathname = usePathname()
  const shouldReduceMotion = useReducedMotion()
  const { isDark } = useTheme()

  const githubItem = SITE_CONFIG.social.find((item) => item.id === "github")
  const linkedinItem = SITE_CONFIG.social.find((item) => item.id === "linkedin")

  return (
    <footer className="relative z-30 border-t border-[#262626] bg-[#141413] text-[#F4F3EF] transition-colors duration-300 dark:border-[#E5E4DF] dark:bg-[#F4F3EF] dark:text-[#141413] print:hidden">
      <motion.div
        initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        className="mx-auto max-w-6xl px-6 pt-12 pb-10 sm:px-8 sm:pt-16 sm:pb-12"
      >
        {/* Top Monospace Metadata Row */}
        <div className="grid grid-cols-1 gap-6 font-mono text-xs leading-relaxed text-[#E5E4DF]/90 dark:text-[#141413]/90 sm:grid-cols-3">
          <div>
            <p>{SITE_CONFIG.title}</p>
            <p className="text-[#A1A1AA] dark:text-[#525252]">Clean Code, Modern UI,</p>
            <p className="text-[#A1A1AA] dark:text-[#525252]">Web &amp; AI Solutions</p>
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
              className="mt-0.5 inline-block text-[#F4F3EF] underline decoration-[#F4F3EF]/45 underline-offset-4 transition-colors hover:text-[#60A5FA] hover:decoration-[#60A5FA] dark:text-[#141413] dark:decoration-[#141413]/45 dark:hover:text-[#2563EB] dark:hover:decoration-[#2563EB]"
            >
              View Work
            </Link>
          </div>

          <div className="sm:text-right">
            <p>{SITE_CONFIG.contact.location}</p>
            <p className="text-[#A1A1AA] dark:text-[#525252]">2026</p>
          </div>
        </div>

        {/* Center Massive Editorial Wordmark (WarpText WebGL) */}
        <div className="my-4 overflow-hidden sm:my-6">
          <Link
            href="/"
            aria-label="Piyush Chandra — Back to top"
            onClick={(event) =>
              trySmoothScrollOnHome(
                pathname,
                "/",
                Boolean(shouldReduceMotion),
                event
              )
            }
            className="block w-full focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#60A5FA] dark:focus-visible:outline-[#2563EB]"
          >
            <WarpText
              text={SITE_CONFIG.displayName.toLowerCase()}
              color={isDark ? "#141413" : "#F4F3EF"}
              warpStrength={0.08}
              warpScale={1.7}
              speed={0.55}
              lens="bulge"
              pointerInfluence={0.42}
              pointerStrength={0.54}
              refraction={0.018}
              chromatic={0.35}
              idleDrift={0.2}
              ripple
              clickRipple
              intro
              fontSize="clamp(2.8rem, 11.5vw, 9.2rem)"
              fontWeight={800}
              letterSpacing="-0.05em"
              lineHeight={0.92}
              className="!min-h-[140px] h-[140px] sm:!min-h-[210px] sm:h-[210px] lg:!min-h-[240px] lg:h-[240px]"
            />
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
              className="inline-block text-[#E5E4DF] underline decoration-[#E5E4DF]/45 underline-offset-4 transition-colors hover:text-[#60A5FA] hover:decoration-[#60A5FA] dark:text-[#141413] dark:decoration-[#141413]/45 dark:hover:text-[#2563EB] dark:hover:decoration-[#2563EB]"
            >
              Contact
            </Link>
          </div>

          <div className="sm:justify-self-center">
            <a
              href={SITE_CONFIG.contact.emailHref}
              className="inline-block break-all text-[#E5E4DF] underline decoration-[#E5E4DF]/45 underline-offset-4 transition-colors hover:text-[#60A5FA] hover:decoration-[#60A5FA] dark:text-[#141413] dark:decoration-[#141413]/45 dark:hover:text-[#2563EB] dark:hover:decoration-[#2563EB] sm:break-normal"
            >
              {SITE_CONFIG.contact.email}
            </a>
          </div>

          <div className="hidden sm:block" aria-hidden="true" />
        </div>

        {/* Bottom Copyright & Social Row */}
        <div className="mt-5 flex flex-col gap-3 font-mono text-xs text-[#A1A1AA] dark:text-[#525252] sm:flex-row sm:items-center sm:justify-between">
          <p className="flex flex-wrap items-center gap-x-2 gap-y-1">
            <span>© 2026 {SITE_CONFIG.displayName}</span>
            <span aria-hidden="true">|</span>
            {githubItem?.href && (
              <a
                href={githubItem.href}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#E5E4DF] underline decoration-[#E5E4DF]/40 underline-offset-4 transition-colors hover:text-[#60A5FA] hover:decoration-[#60A5FA] dark:text-[#141413] dark:decoration-[#141413]/40 dark:hover:text-[#2563EB] dark:hover:decoration-[#2563EB]"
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
                className="text-[#E5E4DF] underline decoration-[#E5E4DF]/40 underline-offset-4 transition-colors hover:text-[#60A5FA] hover:decoration-[#60A5FA] dark:text-[#141413] dark:decoration-[#141413]/40 dark:hover:text-[#2563EB] dark:hover:decoration-[#2563EB]"
              >
                LinkedIn
              </a>
            )}
          </p>

          <div className="flex items-center gap-4">
            <Link
              href="/resume"
              className="text-[#E5E4DF] underline decoration-[#E5E4DF]/40 underline-offset-4 transition-colors hover:text-[#60A5FA] hover:decoration-[#60A5FA] dark:text-[#141413] dark:decoration-[#141413]/40 dark:hover:text-[#2563EB] dark:hover:decoration-[#2563EB]"
            >
              Resume
            </Link>
          </div>
        </div>
      </motion.div>
    </footer>
  )
}
