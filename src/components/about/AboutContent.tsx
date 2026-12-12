"use client"

import { useMemo, useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { motion, stagger, useReducedMotion, type Variants } from "motion/react"
import {
  ArrowRight,
  Boxes,
  Code2,
  Compass,
  Database,
  GraduationCap,
  Layers,
  Layout,
  MapPin,
  Server,
  Sparkles,
  Terminal,
} from "lucide-react"
import { ABOUT_DATA } from "@/config/portfolio-data"
import { SITE_CONFIG } from "@/config/site"
import { PageTransition } from "@/components/PageTransition"
import { ParallaxLayer } from "@/components/ParallaxLayer"
import { SectionHeader } from "@/components/SectionHeader"
import { useTheme } from "@/components/ThemeProvider"
import AnimatedList, { type AnimatedListEntry } from "./AnimatedList"
import CursorGrid from "./CursorGrid"

const SPRING_CARD = {
  type: "spring",
  stiffness: 340,
  damping: 26,
} as const

const DISCIPLINE_ICONS = {
  frontend: Code2,
  backend: Server,
  fullstack: Layers,
} as const

const JOURNEY_STEP_ICONS = [
  Terminal,
  Layout,
  Server,
  Database,
  Boxes,
  Sparkles,
] as const

export function AboutContent() {
  const shouldReduceMotion = useReducedMotion()
  const { isDark } = useTheme()
  const [selectedJourneyIndex, setSelectedJourneyIndex] = useState(0)

  const journeyListItems = useMemo<AnimatedListEntry[]>(
    () =>
      ABOUT_DATA.journey.map((step, index) => {
        const Icon = JOURNEY_STEP_ICONS[index] ?? Code2
        return {
          id: step.step,
          icon: <Icon className="h-4 w-4 text-[#60A5FA]" aria-hidden="true" />,
          title: step.title,
          description: step.description,
          meta: `STEP ${step.step}`,
        }
      }),
    []
  )

  const activeJourney =
    ABOUT_DATA.journey[selectedJourneyIndex] ?? ABOUT_DATA.journey[0]

  const heroStagger: Variants = {
    hidden: {},
    visible: {
      transition: {
        delayChildren: stagger(shouldReduceMotion ? 0 : 0.06, {
          startDelay: shouldReduceMotion ? 0 : 0.06,
        }),
      },
    },
  }

  const fadeUp: Variants = {
    hidden: shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 16 },
    visible: shouldReduceMotion
      ? { opacity: 1, transition: { duration: 0.2 } }
      : {
          opacity: 1,
          y: 0,
          transition: { type: "spring", stiffness: 240, damping: 26 },
        },
  }

  const cardGridVariants: Variants = {
    hidden: {},
    visible: {
      transition: {
        delayChildren: stagger(shouldReduceMotion ? 0 : 0.08),
      },
    },
  }

  const darkImageMask = isDark
    ? {
        WebkitMaskImage:
          "radial-gradient(ellipse 74% 78% at 50% 48%, black 42%, transparent 90%)",
        maskImage:
          "radial-gradient(ellipse 74% 78% at 50% 48%, black 42%, transparent 90%)",
      }
    : undefined

  return (
    <PageTransition>
      <div className="bg-[#FFFFFF] transition-colors duration-300 dark:bg-[#0A0A0A]">
        {/* 1. About Hero Section (Two-column editorial layout) */}
        <section className="mx-auto max-w-6xl px-6 pt-12 pb-16 sm:px-8 sm:pt-16 sm:pb-24">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Left column: Intro copy */}
            <motion.div
              variants={heroStagger}
              initial="hidden"
              animate="visible"
              className="min-w-0 lg:col-span-6"
            >
              <motion.p
                variants={fadeUp}
                className="font-mono text-xs font-medium tracking-[0.22em] text-[#2563EB] uppercase dark:text-[#60A5FA]"
              >
                {ABOUT_DATA.eyebrow}
              </motion.p>

              <motion.h1
                variants={fadeUp}
                className="mt-3 text-4xl font-semibold tracking-[-0.035em] text-[#111111] leading-[1.06] dark:text-[#FFFFFF] sm:text-5xl"
              >
                {ABOUT_DATA.heading}
              </motion.h1>

              <motion.p
                variants={fadeUp}
                className="mt-6 text-base font-medium leading-relaxed text-[#111111] dark:text-[#F5F5F5] sm:text-lg"
              >
                {ABOUT_DATA.introLead}
              </motion.p>

              <motion.p
                variants={fadeUp}
                className="mt-4 text-sm leading-relaxed text-[#777777] dark:text-[#A1A1AA] sm:text-[15px]"
              >
                {ABOUT_DATA.introBody}
              </motion.p>

              <motion.div
                variants={fadeUp}
                className="mt-8 flex flex-wrap items-center gap-3"
              >
                <motion.div whileHover={{ y: -2 }} whileTap={{ scale: 0.98 }} transition={SPRING_CARD}>
                  <Link
                    href="/skills"
                    className="group inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[#111111] px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#2563EB] dark:bg-[#FFFFFF] dark:text-[#111111] dark:hover:bg-[#2563EB] dark:hover:text-white"
                  >
                    <span>Explore Technical Skills</span>
                    <ArrowRight
                      className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </Link>
                </motion.div>

                <motion.div whileHover={{ y: -2 }} whileTap={{ scale: 0.98 }} transition={SPRING_CARD}>
                  <Link
                    href="/experience"
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-[#EAEAEA] bg-[#F5F5F5]/75 px-5 py-2.5 text-sm font-medium text-[#111111] transition-colors hover:border-[#111111]/25 hover:bg-[#F5F5F5] dark:border-[#262626] dark:bg-[#161616] dark:text-[#F5F5F5] dark:hover:border-white/25 dark:hover:bg-[#202020]"
                  >
                    <span>Achievements &amp; Experience</span>
                  </Link>
                </motion.div>
              </motion.div>
            </motion.div>

            {/* Right column: Monochrome photograph over CursorGrid background */}
            <motion.div
              initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.985 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
              className="lg:col-span-6"
            >
              <ParallaxLayer distance={22} scaleRange={[0.985, 1.01]}>
                <div className="relative mx-auto overflow-hidden rounded-3xl border border-[#EAEAEA] bg-[#FFFFFF] transition-colors duration-300 dark:border-[#262626] dark:bg-[#111111]">
                <CursorGrid
                  lightMode={!isDark}
                  cellSize={44}
                  color={isDark ? "#60A5FA" : "#2563EB"}
                  gridColor={isDark ? "#ffffff" : "#18181b"}
                  highlight="area"
                  gridStyle="lines"
                  radius={130}
                  holdTime={380}
                  fadeDuration={750}
                  maxOpacity={0.28}
                  fillOpacity={0.05}
                  gridOpacity={isDark ? 0.1 : 0.07}
                  spotlight={0.55}
                  edgeFade={0.18}
                  clickPulse
                  className="px-4 pt-6 sm:px-6 sm:pt-8"
                >
                  {/* Desktop image */}
                  <div
                    className="relative hidden aspect-[1248/832] w-full md:block"
                    style={darkImageMask}
                  >
                    <Image
                      src={SITE_CONFIG.images.desktop.src}
                      alt={SITE_CONFIG.images.desktop.alt}
                      width={SITE_CONFIG.images.desktop.width}
                      height={SITE_CONFIG.images.desktop.height}
                      quality={95}
                      priority
                      sizes="(min-width: 1024px) 540px, 640px"
                      className={`h-full w-full object-contain object-center ${
                        isDark ? "" : "mix-blend-multiply"
                      }`}
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#FFFFFF] to-transparent dark:from-[#111111]"
                    />
                  </div>

                  {/* Mobile image */}
                  <div
                    className="relative block aspect-[864/1152] w-full md:hidden"
                    style={darkImageMask}
                  >
                    <Image
                      src={SITE_CONFIG.images.mobile.src}
                      alt={SITE_CONFIG.images.mobile.alt}
                      width={SITE_CONFIG.images.mobile.width}
                      height={SITE_CONFIG.images.mobile.height}
                      quality={95}
                      priority
                      sizes="(max-width: 767px) 380px"
                      className={`h-full w-full object-contain object-center ${
                        isDark ? "" : "mix-blend-multiply"
                      }`}
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#FFFFFF] to-transparent dark:from-[#111111]"
                    />
                  </div>
                </CursorGrid>

                <div className="relative z-10 flex items-center justify-between border-t border-[#EAEAEA] bg-[#FFFFFF] px-4 py-3.5 text-xs text-[#777777] transition-colors duration-300 dark:border-[#262626] dark:bg-[#111111] dark:text-[#A1A1AA] sm:px-6">
                  <span className="font-mono tracking-wider text-[#111111] uppercase dark:text-[#F5F5F5]">
                    {SITE_CONFIG.displayName}
                  </span>
                  <span>Computer Science &amp; Engineering</span>
                </div>
                </div>
              </ParallaxLayer>
            </motion.div>
          </div>
        </section>

        {/* 2. Education Section */}
        <section className="border-t border-[#EAEAEA] bg-[#F5F5F5]/45 py-16 transition-colors duration-300 dark:border-[#262626] dark:bg-[#111111]/70 sm:py-24">
          <div className="mx-auto max-w-6xl px-6 sm:px-8">
            <SectionHeader
              index="01"
              eyebrow={ABOUT_DATA.education.eyebrow}
              title="Academic Foundation"
            />

            <motion.div
              initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ type: "spring", stiffness: 240, damping: 26 }}
              whileHover={{ y: -3, transition: SPRING_CARD }}
              className="rounded-3xl border border-[#EAEAEA] bg-[#FFFFFF] p-6 shadow-[0_6px_24px_rgba(17,17,17,0.03)] transition-colors dark:border-[#262626] dark:bg-[#161616] dark:shadow-[0_6px_24px_rgba(0,0,0,0.3)] sm:p-8"
            >
              <div className="flex flex-col gap-6 sm:flex-row sm:items-start sm:justify-between">
                <div className="flex items-start gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-[#EAEAEA] bg-[#F5F5F5] text-[#111111] dark:border-[#2A2A2A] dark:bg-[#1F1F1F] dark:text-[#F5F5F5]">
                    <GraduationCap
                      className="h-5 w-5 text-[#2563EB] dark:text-[#60A5FA]"
                      aria-hidden="true"
                    />
                  </div>
                  <div>
                    <p className="font-mono text-[11px] tracking-[0.18em] text-[#777777] uppercase dark:text-[#A1A1AA]">
                      Undergraduate Degree
                    </p>
                    <h3 className="mt-1 text-xl font-semibold tracking-[-0.02em] text-[#111111] dark:text-[#FFFFFF] sm:text-2xl">
                      {ABOUT_DATA.education.degree}
                    </h3>
                    <p className="mt-1.5 text-sm font-medium text-[#111111]/85 dark:text-[#E4E4E7] sm:text-base">
                      {ABOUT_DATA.education.university}
                    </p>
                    <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#777777] dark:text-[#A1A1AA]">
                      {ABOUT_DATA.education.focus}
                    </p>
                  </div>
                </div>

                <div className="inline-flex shrink-0 items-center gap-1.5 self-start rounded-full border border-[#EAEAEA] bg-[#F5F5F5] px-3.5 py-1.5 text-xs font-medium text-[#111111] dark:border-[#2A2A2A] dark:bg-[#1F1F1F] dark:text-[#F5F5F5]">
                  <MapPin
                    className="h-3.5 w-3.5 text-[#2563EB] dark:text-[#60A5FA]"
                    aria-hidden="true"
                  />
                  <span>{ABOUT_DATA.education.location}</span>
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* 3. My Development Journey (React Bits AnimatedList in Glowing Gradient Border) */}
        <section className="border-t border-[#EAEAEA] bg-[#FFFFFF] py-16 transition-colors duration-300 dark:border-[#262626] dark:bg-[#0A0A0A] sm:py-24">
          <div className="mx-auto max-w-6xl px-4 sm:px-8">
            <motion.div
              initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={
                shouldReduceMotion
                  ? { duration: 0.2 }
                  : { type: "spring", stiffness: 240, damping: 26 }
              }
              className="mb-10 max-w-2xl"
            >
              <div className="flex items-center gap-3 font-mono text-xs tracking-[0.18em] text-[#777777] uppercase dark:text-[#A1A1AA]">
                <span className="text-[#2563EB] dark:text-[#60A5FA]">02</span>
                <span aria-hidden="true" className="h-px w-6 bg-[#EAEAEA] dark:bg-[#262626]" />
                <span>JOURNEY</span>
              </div>

              <h2 className="mt-3 bg-gradient-to-r from-[#111111] via-[#2563EB] to-[#06B6D4] bg-clip-text text-2xl font-semibold tracking-[-0.03em] text-transparent dark:from-[#FFFFFF] dark:via-[#60A5FA] dark:to-[#22D3EE] sm:text-3xl">
                My Development Journey
              </h2>

              <p className="mt-3 text-sm leading-relaxed text-[#777777] dark:text-[#A1A1AA] sm:text-[15px]">
                Every step, every project, every experience — shaping my journey as a developer.
              </p>
            </motion.div>

            {/* Outer Glowing Gradient Border Container */}
            <ParallaxLayer distance={16}>
              <motion.div
                initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                className="relative"
              >
              {/* Soft Ambient Outer Glow (Blue, Purple, Cyan) */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -inset-1 rounded-[30px] bg-gradient-to-r from-[#2563EB]/28 via-[#8B5CF6]/25 to-[#06B6D4]/28 opacity-75 blur-xl transition-opacity duration-500 dark:opacity-90"
              />

              {/* Dedicated Gradient Border Shell */}
              <div className="relative rounded-[28px] bg-gradient-to-br from-[#2563EB]/60 via-[#8B5CF6]/50 to-[#06B6D4]/60 p-[1.5px] shadow-[0_24px_64px_-22px_rgba(37,99,235,0.28)]">
                {/* Dark Glassmorphism Inner Surface with Generous Padding */}
                <div className="relative overflow-hidden rounded-[26.5px] bg-[#0B0E17]/95 p-4 backdrop-blur-2xl sm:p-7 lg:p-9">
                  {/* Subtle Interior Ambient Highlight */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/25 to-transparent"
                  />

                  <div className="mb-5 flex flex-wrap items-center justify-between gap-3 px-1">
                    <div className="flex items-center gap-2.5">
                      <span className="h-2 w-2 rounded-full bg-[#38BDF8] shadow-[0_0_10px_#38BDF8]" />
                      <span className="font-mono text-[11px] font-medium tracking-[0.18em] text-zinc-300 uppercase">
                        DEVELOPMENT MILESTONES
                      </span>
                    </div>
                    <span className="font-mono text-[11px] text-zinc-400">
                      {ABOUT_DATA.journey.length} STEPS · INTERACTIVE LIST
                    </span>
                  </div>

                  {/* React Bits AnimatedList (kept visually separate inside padded shell) */}
                  <AnimatedList
                    items={journeyListItems}
                    initialSelectedIndex={0}
                    onItemSelect={(_, index) => setSelectedJourneyIndex(index)}
                    animation={shouldReduceMotion ? "none" : "pop"}
                    theme="dark"
                    width="100%"
                    maxHeight={430}
                    gap={10}
                    radius={16}
                    accentColor="#60A5FA"
                    className="w-full"
                    renderItem={(item, _, isSelected) => {
                      const entry =
                        typeof item === "object" && item !== null
                          ? item
                          : { title: item }
                      return (
                        <div className="flex w-full min-w-0 items-start gap-3.5 sm:items-center sm:gap-4">
                          {entry.icon && (
                            <span
                              className={`grid h-10 w-10 shrink-0 place-items-center rounded-xl border transition-colors ${
                                isSelected
                                  ? "border-[#60A5FA]/40 bg-[#2563EB]/20 text-[#93C5FD]"
                                  : "border-white/10 bg-white/[0.06] text-zinc-300"
                              }`}
                            >
                              {entry.icon}
                            </span>
                          )}

                          <div className="min-w-0 flex-1">
                            <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1">
                              <h3 className="text-sm font-semibold tracking-[-0.015em] text-zinc-100 sm:text-[15.5px]">
                                {entry.title}
                              </h3>
                              {entry.meta && (
                                <span
                                  className={`font-mono text-[11px] font-medium ${
                                    isSelected ? "text-[#60A5FA]" : "text-zinc-400"
                                  }`}
                                >
                                  {entry.meta}
                                </span>
                              )}
                            </div>

                            {entry.description && (
                              <p className="mt-1 text-xs leading-relaxed text-zinc-400 sm:text-[13.5px]">
                                {entry.description}
                              </p>
                            )}
                          </div>
                        </div>
                      )
                    }}
                  />

                  {/* Interactive Selection Footer */}
                  {activeJourney && (
                    <div className="mt-5 flex flex-col justify-between gap-2 border-t border-white/10 px-1 pt-4 text-xs text-zinc-400 sm:flex-row sm:items-center">
                      <p className="truncate">
                        <span className="font-mono text-[#60A5FA]">
                          STEP {activeJourney.step}
                        </span>{" "}
                        <span className="mx-1.5 text-zinc-600">·</span>{" "}
                        <span className="font-medium text-zinc-200">
                          {activeJourney.title}
                        </span>
                      </p>
                      <p className="font-mono text-[11px] text-zinc-500">
                        Click or use ↑ / ↓ keys to explore
                      </p>
                    </div>
                  )}
                </div>
              </div>
              </motion.div>
            </ParallaxLayer>
          </div>
        </section>

        {/* 4. What I Do */}
        <section className="border-t border-[#EAEAEA] bg-[#F5F5F5]/45 py-16 transition-colors duration-300 dark:border-[#262626] dark:bg-[#111111]/70 sm:py-24">
          <div className="mx-auto max-w-6xl px-6 sm:px-8">
            <SectionHeader
              index="03"
              eyebrow="DISCIPLINES"
              title="What I Do"
              description="Building cohesive software across the interface, server layer, and database."
            />

            <motion.div
              variants={cardGridVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              className="grid grid-cols-1 gap-6 md:grid-cols-3"
            >
              {ABOUT_DATA.disciplines.map((card) => {
                const Icon =
                  DISCIPLINE_ICONS[card.id as keyof typeof DISCIPLINE_ICONS] ?? Code2
                return (
                  <motion.article
                    key={card.id}
                    variants={fadeUp}
                    whileHover={{ y: -4, transition: SPRING_CARD }}
                    className="group flex flex-col justify-between rounded-3xl border border-[#EAEAEA] bg-[#FFFFFF] p-6 transition-colors hover:border-[#2563EB]/35 hover:shadow-[0_12px_32px_rgba(17,17,17,0.05)] dark:border-[#262626] dark:bg-[#161616] dark:hover:border-[#60A5FA]/40 sm:p-7"
                  >
                    <div>
                      <div className="flex h-11 w-11 items-center justify-center rounded-2xl border border-[#EAEAEA] bg-[#F5F5F5] text-[#111111] transition-colors group-hover:border-[#2563EB]/25 group-hover:text-[#2563EB] dark:border-[#2A2A2A] dark:bg-[#1F1F1F] dark:text-[#F5F5F5] dark:group-hover:text-[#60A5FA]">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </div>
                      <h3 className="mt-5 text-lg font-semibold tracking-[-0.02em] text-[#111111] dark:text-[#FFFFFF]">
                        {card.title}
                      </h3>
                      <ul className="mt-4 space-y-2.5">
                        {card.points.map((point) => (
                          <li
                            key={point}
                            className="flex items-start gap-2.5 text-sm leading-relaxed text-[#777777] dark:text-[#A1A1AA]"
                          >
                            <span
                              aria-hidden="true"
                              className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[#2563EB] dark:bg-[#60A5FA]"
                            />
                            <span>{point}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </motion.article>
                )
              })}
            </motion.div>
          </div>
        </section>

        {/* 5. How I Approach Problems */}
        <section className="border-t border-[#EAEAEA] bg-[#FFFFFF] py-16 transition-colors duration-300 dark:border-[#262626] dark:bg-[#0A0A0A] sm:py-24">
          <div className="mx-auto max-w-6xl px-6 sm:px-8">
            <SectionHeader
              index="04"
              eyebrow="METHODOLOGY"
              title="How I Approach Problems"
              description="A structured mindset centered on clarity, scalability, and steady iteration."
            />

            <motion.div
              variants={cardGridVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              className="grid grid-cols-1 gap-6 sm:grid-cols-2"
            >
              {ABOUT_DATA.approach.map((principle) => (
                <motion.article
                  key={principle.number}
                  variants={fadeUp}
                  whileHover={{ y: -3, transition: SPRING_CARD }}
                  className="group rounded-3xl border border-[#EAEAEA] bg-[#FFFFFF] p-6 transition-colors hover:border-[#2563EB]/35 hover:shadow-[0_8px_28px_rgba(17,17,17,0.04)] dark:border-[#262626] dark:bg-[#141414] dark:hover:border-[#60A5FA]/40 sm:p-7"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs font-semibold tracking-wider text-[#2563EB] dark:text-[#60A5FA]">
                      {principle.number}
                    </span>
                    <Compass
                      className="h-4 w-4 text-[#777777]/60 transition-colors group-hover:text-[#2563EB] dark:text-[#A1A1AA]/60 dark:group-hover:text-[#60A5FA]"
                      aria-hidden="true"
                    />
                  </div>
                  <h3 className="mt-4 text-lg font-semibold tracking-[-0.02em] text-[#111111] dark:text-[#FFFFFF]">
                    {principle.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#777777] dark:text-[#A1A1AA]">
                    {principle.description}
                  </p>
                </motion.article>
              ))}
            </motion.div>
          </div>
        </section>
      </div>
    </PageTransition>
  )
}
