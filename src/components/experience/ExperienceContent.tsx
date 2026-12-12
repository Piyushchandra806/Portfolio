"use client"

import { motion, stagger, useReducedMotion, type Variants } from "motion/react"
import { Award, Briefcase, MessageSquareQuote, Trophy } from "lucide-react"
import {
  ACHIEVEMENTS_DATA,
  EXPERIENCE_CATEGORIES,
  EXPERIENCE_ENTRIES,
} from "@/config/portfolio-data"
import { PageTransition } from "@/components/PageTransition"
import { ParallaxLayer } from "@/components/ParallaxLayer"
import { SectionHeader } from "@/components/SectionHeader"

const SPRING_CARD = {
  type: "spring",
  stiffness: 340,
  damping: 26,
} as const

const ACHIEVEMENT_ICONS = {
  trophy: Trophy,
  award: Award,
  message: MessageSquareQuote,
} as const

export function ExperienceContent() {
  const shouldReduceMotion = useReducedMotion()

  const gridVariants: Variants = {
    hidden: {},
    visible: {
      transition: {
        delayChildren: stagger(shouldReduceMotion ? 0 : 0.08),
      },
    },
  }

  const cardVariants: Variants = {
    hidden: shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 18 },
    visible: shouldReduceMotion
      ? { opacity: 1, transition: { duration: 0.2 } }
      : {
          opacity: 1,
          y: 0,
          transition: { type: "spring", stiffness: 240, damping: 26 },
        },
  }

  return (
    <PageTransition>
      <div className="bg-[#FFFFFF] transition-colors duration-300 dark:bg-[#0A0A0A]">
        {/* Page Header */}
        <section className="mx-auto max-w-6xl px-6 pt-12 pb-12 sm:px-8 sm:pt-16 sm:pb-16">
          <div className="max-w-2xl">
            <p className="font-mono text-xs font-medium tracking-[0.22em] text-[#2563EB] uppercase dark:text-[#60A5FA]">
              ACHIEVEMENTS &amp; EXPERIENCE
            </p>
            <h1 className="mt-3 text-4xl font-semibold tracking-[-0.035em] text-[#111111] leading-[1.06] dark:text-[#FFFFFF] sm:text-5xl">
              Milestones, discipline &amp; growth.
            </h1>
            <p className="mt-4 text-sm leading-relaxed text-[#777777] dark:text-[#A1A1AA] sm:text-[15px]">
              Verified achievements across competitive athletics and
              communication, alongside my academic and full-stack development
              timeline.
            </p>
          </div>
        </section>

        {/* 1. Achievements Section */}
        <section className="border-t border-[#EAEAEA] bg-[#F5F5F5]/45 py-16 transition-colors duration-300 dark:border-[#262626] dark:bg-[#111111]/70 sm:py-24">
          <div className="mx-auto max-w-6xl px-6 sm:px-8">
            <SectionHeader
              index="01"
              eyebrow="RECOGNITION"
              title="Achievements &amp; Credentials"
              description="Distinctions outside of code that carry directly into teamwork, consistency, and communication in software engineering."
            />

            <motion.div
              variants={gridVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              className="grid grid-cols-1 gap-6 md:grid-cols-3"
            >
              {ACHIEVEMENTS_DATA.map((item) => {
                const Icon = ACHIEVEMENT_ICONS[item.icon]
                return (
                  <motion.article
                    key={item.id}
                    variants={cardVariants}
                    whileHover={{ y: -4, transition: SPRING_CARD }}
                    className="group flex flex-col justify-between rounded-3xl border border-[#EAEAEA] bg-[#FFFFFF] p-6 transition-colors hover:border-[#2563EB]/35 hover:shadow-[0_12px_32px_rgba(17,17,17,0.05)] dark:border-[#262626] dark:bg-[#161616] dark:hover:border-[#60A5FA]/40 sm:p-7"
                  >
                    <div>
                      <div className="flex items-center justify-between">
                        <div className="flex h-11 w-11 items-center justify-center rounded-2xl border border-[#EAEAEA] bg-[#F5F5F5] text-[#111111] transition-colors group-hover:border-[#2563EB]/25 group-hover:bg-[#2563EB]/[0.06] group-hover:text-[#2563EB] dark:border-[#2A2A2A] dark:bg-[#1F1F1F] dark:text-[#F5F5F5] dark:group-hover:text-[#60A5FA]">
                          <Icon className="h-5 w-5" aria-hidden="true" />
                        </div>
                        <span className="font-mono text-[10px] tracking-[0.16em] text-[#777777] uppercase dark:text-[#A1A1AA]">
                          {item.category}
                        </span>
                      </div>

                      <h3 className="mt-5 text-lg font-semibold tracking-[-0.02em] text-[#111111] dark:text-[#FFFFFF]">
                        {item.title}
                      </h3>
                      <p className="mt-2.5 text-sm leading-relaxed text-[#777777] dark:text-[#A1A1AA]">
                        {item.description}
                      </p>
                    </div>
                  </motion.article>
                )
              })}
            </motion.div>
          </div>
        </section>

        {/* 2. Experience Timeline Structure */}
        <section className="border-t border-[#EAEAEA] bg-[#FFFFFF] py-16 transition-colors duration-300 dark:border-[#262626] dark:bg-[#0A0A0A] sm:py-24">
          <div className="mx-auto max-w-6xl px-6 sm:px-8">
            <SectionHeader
              index="02"
              eyebrow="TIMELINE"
              title="Experience &amp; Development"
              description="Structured to track internships, freelance development, college projects, and ongoing professional development."
            />

            {/* Supported Timeline Tracks */}
            <div className="mb-10 flex flex-wrap items-center gap-2">
              {EXPERIENCE_CATEGORIES.map((category) => (
                <span
                  key={category}
                  className="rounded-full border border-[#EAEAEA] bg-[#F5F5F5]/75 px-3.5 py-1 font-mono text-[11px] text-[#777777] dark:border-[#262626] dark:bg-[#161616] dark:text-[#A1A1AA]"
                >
                  {category}
                </span>
              ))}
            </div>

            <ParallaxLayer distance={16}>
              <div className="relative pl-6 sm:pl-8">
                <div
                  aria-hidden="true"
                  className="absolute top-2 bottom-2 left-[9px] w-px bg-[#EAEAEA] dark:bg-[#262626] sm:left-[11px]"
                />

              <div className="space-y-6">
                {EXPERIENCE_ENTRIES.map((entry, idx) => (
                  <motion.article
                    key={entry.id}
                    initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 18 }}
                    whileInView={{
                      opacity: 1,
                      y: 0,
                      transition: {
                        type: "spring",
                        stiffness: 240,
                        damping: 26,
                        delay: shouldReduceMotion ? 0 : idx * 0.06,
                      },
                    }}
                    viewport={{ once: true, amount: 0.2 }}
                    className="group relative"
                  >
                    <span
                      aria-hidden="true"
                      className="absolute top-6 -left-6 flex h-5 w-5 items-center justify-center rounded-full border border-[#EAEAEA] bg-[#FFFFFF] transition-colors group-hover:border-[#2563EB] dark:border-[#262626] dark:bg-[#0A0A0A] dark:group-hover:border-[#60A5FA] sm:-left-8"
                    >
                      <span className="h-2 w-2 rounded-full bg-[#2563EB] dark:bg-[#60A5FA]" />
                    </span>

                    <motion.div
                      whileHover={{ x: shouldReduceMotion ? 0 : 4, transition: SPRING_CARD }}
                      className="rounded-3xl border border-[#EAEAEA] bg-[#FFFFFF] p-6 transition-colors hover:border-[#2563EB]/35 hover:shadow-[0_10px_28px_rgba(17,17,17,0.045)] dark:border-[#262626] dark:bg-[#141414] dark:hover:border-[#60A5FA]/40 sm:p-7"
                    >
                      <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                        <div>
                          <span className="inline-flex items-center rounded-full border border-[#2563EB]/20 bg-[#2563EB]/[0.06] px-3 py-0.5 font-mono text-[11px] font-medium text-[#2563EB] dark:border-[#60A5FA]/30 dark:bg-[#60A5FA]/10 dark:text-[#60A5FA]">
                            {entry.category}
                          </span>
                          <h3 className="mt-2.5 text-lg font-semibold tracking-[-0.02em] text-[#111111] dark:text-[#FFFFFF] sm:text-xl">
                            {entry.title}
                          </h3>
                          <p className="mt-1 text-xs font-medium text-[#777777] dark:text-[#A1A1AA] sm:text-sm">
                            {entry.context}
                          </p>
                        </div>
                      </div>

                      <p className="mt-3.5 text-sm leading-relaxed text-[#777777] dark:text-[#A1A1AA]">
                        {entry.summary}
                      </p>

                      <ul className="mt-4 space-y-2 border-t border-[#EAEAEA] pt-4 dark:border-[#262626]">
                        {entry.highlights.map((highlight) => (
                          <li
                            key={highlight}
                            className="flex items-start gap-2.5 text-sm leading-relaxed text-[#111111]/85 dark:text-[#E4E4E7]"
                          >
                            <span
                              aria-hidden="true"
                              className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[#2563EB] dark:bg-[#60A5FA]"
                            />
                            <span>{highlight}</span>
                          </li>
                        ))}
                      </ul>
                    </motion.div>
                  </motion.article>
                ))}

                {/* Future Internships / Freelance Availability Slot */}
                <motion.div
                  initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ type: "spring", stiffness: 240, damping: 26 }}
                  className="relative"
                >
                  <span
                    aria-hidden="true"
                    className="absolute top-6 -left-6 flex h-5 w-5 items-center justify-center rounded-full border border-dashed border-[#111111]/25 bg-[#FFFFFF] dark:border-white/25 dark:bg-[#0A0A0A] sm:-left-8"
                  >
                    <span className="h-1.5 w-1.5 rounded-full bg-[#111111]/30 dark:bg-white/30" />
                  </span>

                  <div className="rounded-3xl border border-dashed border-[#EAEAEA] bg-[#F5F5F5]/55 p-6 dark:border-[#262626] dark:bg-[#141414]/60 sm:p-7">
                    <div className="flex items-start gap-3.5">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#EAEAEA] bg-[#FFFFFF] text-[#2563EB] dark:border-[#262626] dark:bg-[#1B1B1B] dark:text-[#60A5FA]">
                        <Briefcase className="h-4 w-4" aria-hidden="true" />
                      </div>
                      <div>
                        <p className="font-mono text-[11px] tracking-[0.16em] text-[#2563EB] uppercase dark:text-[#60A5FA]">
                          Internships &amp; Freelance
                        </p>
                        <h3 className="mt-1 text-base font-semibold text-[#111111] dark:text-[#FFFFFF]">
                          Open to Software Engineering Internships &amp; Freelance Collaborations
                        </h3>
                        <p className="mt-1.5 text-sm leading-relaxed text-[#777777] dark:text-[#A1A1AA]">
                          Actively looking to contribute to production teams,
                          build impactful full-stack software, and grow through
                          real-world engineering challenges.
                        </p>
                      </div>
                    </div>
                  </div>
                </motion.div>
              </div>
              </div>
            </ParallaxLayer>
          </div>
        </section>
      </div>
    </PageTransition>
  )
}
