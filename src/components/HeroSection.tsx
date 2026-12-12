"use client"

import { useRef } from "react"
import Link from "next/link"
import {
  motion,
  stagger,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  type Variants,
} from "motion/react"
import { ArrowDown, ArrowRight, Github, Linkedin, Mail } from "lucide-react"
import { SITE_CONFIG } from "@/config/site"
import { trySmoothScrollOnHome } from "@/lib/home-navigation"
import { FloatingPortrait } from "./FloatingPortrait"
import TechText from "./TechText"
import { useTheme } from "./ThemeProvider"

const SPRING_BUTTON = {
  type: "spring",
  stiffness: 420,
  damping: 26,
} as const

export function HeroSection() {
  const heroRef = useRef<HTMLElement>(null)
  const shouldReduceMotion = useReducedMotion()
  const { isDark } = useTheme()

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  })
  const rawPortraitScrollY = useTransform(scrollYProgress, [0, 1], [0, 48])
  const portraitScrollY = useSpring(rawPortraitScrollY, {
    stiffness: 180,
    damping: 28,
    mass: 0.45,
  })
  const rawTextScrollY = useTransform(scrollYProgress, [0, 1], [0, -24])
  const textScrollY = useSpring(rawTextScrollY, {
    stiffness: 180,
    damping: 28,
    mass: 0.45,
  })

  const textContainerVariants: Variants = {
    hidden: {},
    visible: {
      transition: {
        delayChildren: stagger(shouldReduceMotion ? 0 : 0.065, {
          startDelay: shouldReduceMotion ? 0 : 0.14,
        }),
      },
    },
  }

  const textItemVariants: Variants = {
    hidden: shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 16 },
    visible: shouldReduceMotion
      ? { opacity: 1, transition: { duration: 0.25 } }
      : {
          opacity: 1,
          y: 0,
          transition: {
            type: "spring",
            stiffness: 240,
            damping: 26,
            mass: 0.9,
          },
        },
  }

  return (
    <section
      ref={heroRef}
      id="explore"
      aria-label="Hero introduction"
      className="relative flex min-h-[calc(100svh-4.5rem)] w-full flex-col justify-between overflow-x-clip bg-[#FFFFFF] pt-2 pb-10 transition-colors duration-300 dark:bg-[#0A0A0A] sm:pt-4 sm:pb-12 lg:pt-2 lg:pb-12"
    >
      {/* Main Composition Canvas */}
      <div className="relative mx-auto flex w-full max-w-7xl flex-1 flex-col justify-between px-6 sm:px-10 lg:block lg:px-14">
        {/* Dominant Portrait Visual (Desktop Image 2 ~45-50% visual area, Mobile Image 3) */}
        <motion.div
          style={shouldReduceMotion ? undefined : { y: portraitScrollY }}
          className="relative flex w-full items-center justify-center lg:absolute lg:inset-0 lg:items-center lg:justify-end"
        >
          <FloatingPortrait />
        </motion.div>

        {/* Lower-Left Editorial Typography (stacks cleanly below portrait on mobile/tablet) */}
        <motion.div
          variants={textContainerVariants}
          initial="hidden"
          animate="visible"
          style={shouldReduceMotion ? undefined : { y: textScrollY }}
          className="relative z-20 mt-2 w-full max-w-xl pb-2 md:mt-4 lg:absolute lg:bottom-8 lg:left-14 lg:mt-0 lg:max-w-[440px] xl:max-w-[520px]"
        >
          <motion.p
            variants={textItemVariants}
            className="text-[11px] font-medium tracking-[0.22em] text-[#777777] uppercase dark:text-[#A1A1AA]"
          >
            {SITE_CONFIG.greeting}
          </motion.p>

          <motion.h1
            variants={textItemVariants}
            aria-label={SITE_CONFIG.heroHeading}
            className="mt-1.5 w-full text-[#111111] dark:text-[#FFFFFF]"
          >
            <span className="sr-only">{SITE_CONFIG.heroHeading}</span>
            <div
              className="relative -ml-[4%] h-[96px] w-[104%] sm:h-[118px] lg:h-[136px]"
              style={{ position: "relative" }}
            >
              <TechText
                text="Piyush Chandra."
                fontWeight={600}
                fontSize={150}
                align="left"
                accentColor={isDark ? "#60A5FA" : "#2563EB"}
                reveal="letter"
                dashLength={4}
                dashGap={2}
                specks={15}
                intro="none"
                introDuration={2}
                clickKick
                guides={false}
              />
            </div>
          </motion.h1>

          <motion.p
            variants={textItemVariants}
            className="mt-0.5 text-base font-medium tracking-[-0.015em] text-[#111111]/85 dark:text-[#E4E4E7] sm:text-lg"
          >
            {SITE_CONFIG.title}
          </motion.p>

          <motion.p
            variants={textItemVariants}
            className="mt-3.5 max-w-[38ch] text-sm leading-relaxed text-[#777777] dark:text-[#A1A1AA] sm:text-[15px]"
          >
            {SITE_CONFIG.description}
          </motion.p>

          {/* Primary & Secondary CTAs */}
          <motion.div
            variants={textItemVariants}
            className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center"
          >
            <motion.div
              whileHover={{ y: -2, scale: 1.015 }}
              whileTap={{ scale: 0.98 }}
              transition={SPRING_BUTTON}
            >
              <Link
                href={SITE_CONFIG.primaryCta.href}
                onClick={(event) =>
                  trySmoothScrollOnHome(
                    "/",
                    SITE_CONFIG.primaryCta.href,
                    Boolean(shouldReduceMotion),
                    event
                  )
                }
                className="group inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-full bg-[#111111] px-5 py-2.5 text-sm font-medium text-white shadow-[0_6px_20px_rgba(17,17,17,0.12)] transition-colors hover:bg-[#2563EB] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB] dark:bg-[#FFFFFF] dark:text-[#111111] dark:shadow-[0_6px_20px_rgba(0,0,0,0.45)] dark:hover:bg-[#2563EB] dark:hover:text-white sm:w-auto"
              >
                <span>{SITE_CONFIG.primaryCta.label}</span>
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </Link>
            </motion.div>

            {SITE_CONFIG.resume.isAvailable ? (
              <motion.a
                href={SITE_CONFIG.resume.filePath}
                download="Piyush_Chandra_Resume.pdf"
                whileHover={{ y: -2, scale: 1.015 }}
                whileTap={{ scale: 0.98 }}
                transition={SPRING_BUTTON}
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full border border-[#111111]/12 bg-[#F5F5F5]/80 px-5 py-2.5 text-sm font-medium text-[#111111] transition-colors hover:border-[#111111]/25 hover:bg-[#EAEAEA] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB] dark:border-white/15 dark:bg-[#161616] dark:text-[#F5F5F5] dark:hover:border-white/30 dark:hover:bg-[#222222]"
              >
                <span>{SITE_CONFIG.secondaryCta.label}</span>
                <ArrowDown
                  className="h-4 w-4 text-[#777777] dark:text-[#A1A1AA]"
                  aria-hidden="true"
                />
              </motion.a>
            ) : (
              <motion.div
                whileHover={{ y: -2, scale: 1.015 }}
                whileTap={{ scale: 0.98 }}
                transition={SPRING_BUTTON}
              >
                <Link
                  href={SITE_CONFIG.resume.pageHref}
                  className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-full border border-[#111111]/12 bg-[#F5F5F5]/80 px-5 py-2.5 text-sm font-medium text-[#111111] transition-colors hover:border-[#111111]/25 hover:bg-[#EAEAEA] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB] dark:border-white/15 dark:bg-[#161616] dark:text-[#F5F5F5] dark:hover:border-white/30 dark:hover:bg-[#222222] sm:w-auto"
                >
                  <span>{SITE_CONFIG.secondaryCta.label}</span>
                  <ArrowDown
                    className="h-4 w-4 text-[#777777] dark:text-[#A1A1AA]"
                    aria-hidden="true"
                  />
                </Link>
              </motion.div>
            )}
          </motion.div>

          {/* Minimal Social Links */}
          <motion.div
            variants={textItemVariants}
            className="mt-6 flex flex-wrap items-center gap-5 border-t border-[#111111]/[0.08] pt-4 dark:border-white/10"
          >
            {SITE_CONFIG.social.map((item) => {
              const Icon =
                item.id === "github"
                  ? Github
                  : item.id === "linkedin"
                    ? Linkedin
                    : Mail
              const isConfigured = item.href.trim().length > 0
              const isExternal = item.href.startsWith("http")

              if (!isConfigured) {
                return (
                  <span
                    key={item.name}
                    aria-disabled="true"
                    title={`${item.name} URL not configured yet — add it in src/config/site.ts`}
                    className="inline-flex cursor-not-allowed items-center gap-1.5 text-xs font-medium tracking-wide text-[#777777]/65 dark:text-[#71717A]"
                  >
                    <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{item.name}</span>
                  </span>
                )
              }

              return (
                <motion.a
                  key={item.name}
                  href={item.href}
                  target={isExternal ? "_blank" : undefined}
                  rel={isExternal ? "noopener noreferrer" : undefined}
                  aria-label={item.ariaLabel}
                  whileHover={{ y: -1 }}
                  transition={SPRING_BUTTON}
                  className="inline-flex items-center gap-1.5 text-xs font-medium tracking-wide text-[#777777] transition-colors hover:text-[#111111] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#2563EB] dark:text-[#A1A1AA] dark:hover:text-[#FFFFFF]"
                >
                  <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{item.name}</span>
                </motion.a>
              )
            })}
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
