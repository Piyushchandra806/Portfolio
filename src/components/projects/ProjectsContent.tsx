"use client"

import { useId, useState } from "react"
import Link from "next/link"
import { AnimatePresence, motion, stagger, useReducedMotion, type Variants } from "motion/react"
import { ArrowRight, ExternalLink, Github } from "lucide-react"
import {
  PROJECT_FILTERS,
  PROJECTS_DATA,
  type ProjectFilterCategory,
  type ProjectItem,
} from "@/config/projects-data"
import { PageTransition } from "@/components/PageTransition"
import { TechIcon } from "@/components/skills/TechIcon"
import { ProjectPreviewArtwork } from "./ProjectPreviewArtwork"

const SPRING_FILTER = {
  type: "spring",
  stiffness: 420,
  damping: 32,
} as const

const SPRING_CARD = {
  type: "spring",
  stiffness: 320,
  damping: 26,
} as const

function getAsymmetricSpanClass(index: number, total: number): string {
  if (total === 5) {
    return index === 0 ? "lg:col-span-12" : "lg:col-span-6"
  }
  if (total === 4) {
    return index === 0 || index === 3 ? "lg:col-span-7" : "lg:col-span-5"
  }
  if (total === 3) {
    return index === 0 ? "lg:col-span-12" : "lg:col-span-6"
  }
  if (total === 1) {
    return "lg:col-span-10"
  }
  return "lg:col-span-6"
}

function getPreviewBgClass(theme: ProjectItem["visualTheme"]): string {
  switch (theme) {
    case "ai":
      return "bg-[radial-gradient(circle_at_80%_20%,rgba(37,99,235,0.09),rgba(245,245,245,0.8)_65%)] dark:bg-[radial-gradient(circle_at_80%_20%,rgba(59,130,246,0.18),rgba(20,20,20,0.95)_65%)]"
    case "civic":
      return "bg-[radial-gradient(circle_at_20%_20%,rgba(25,153,0,0.06),rgba(245,245,245,0.8)_65%)] dark:bg-[radial-gradient(circle_at_20%_20%,rgba(71,162,72,0.16),rgba(20,20,20,0.95)_65%)]"
    case "travel":
      return "bg-[radial-gradient(circle_at_80%_20%,rgba(0,184,124,0.07),rgba(245,245,245,0.8)_65%)] dark:bg-[radial-gradient(circle_at_80%_20%,rgba(0,184,124,0.16),rgba(20,20,20,0.95)_65%)]"
    default:
      return "bg-[radial-gradient(circle_at_20%_20%,rgba(17,17,17,0.045),rgba(245,245,245,0.85)_65%)] dark:bg-[radial-gradient(circle_at_20%_20%,rgba(255,255,255,0.07),rgba(20,20,20,0.95)_65%)]"
  }
}

export function ProjectsContent() {
  const [activeFilter, setActiveFilter] = useState<ProjectFilterCategory>("All Projects")
  const filterIndicatorId = useId()
  const shouldReduceMotion = useReducedMotion()

  const filteredProjects =
    activeFilter === "All Projects"
      ? PROJECTS_DATA
      : PROJECTS_DATA.filter((project) =>
          project.filterCategories.includes(activeFilter)
        )

  const headerVariants: Variants = {
    hidden: {},
    visible: {
      transition: {
        delayChildren: stagger(shouldReduceMotion ? 0 : 0.06, {
          startDelay: shouldReduceMotion ? 0 : 0.05,
        }),
      },
    },
  }

  const headerItemVariants: Variants = {
    hidden: shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 14 },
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
      <div className="bg-[#FFFFFF] dark:bg-[#0A0A0A]">
        {/* Hero Header */}
        <section className="mx-auto max-w-6xl px-6 pt-12 pb-10 sm:px-8 sm:pt-16 sm:pb-12">
          <motion.div
            variants={headerVariants}
            initial="hidden"
            animate="visible"
            className="max-w-2xl"
          >
            <motion.p
              variants={headerItemVariants}
              className="font-mono text-xs font-medium tracking-[0.22em] text-[#2563EB] uppercase dark:text-[#60A5FA]"
            >
              MY WORK
            </motion.p>

            <motion.h1
              variants={headerItemVariants}
              className="mt-3 text-4xl font-semibold tracking-[-0.035em] text-[#111111] leading-[1.06] dark:text-[#FFFFFF] sm:text-5xl"
            >
              Things I&apos;ve Built.
            </motion.h1>

            <motion.p
              variants={headerItemVariants}
              className="mt-4 text-sm leading-relaxed text-[#777777] dark:text-[#A1A1AA] sm:text-[15px]"
            >
              A collection of projects where I turn ideas into practical digital
              solutions through thoughtful engineering and modern technologies.
            </motion.p>
          </motion.div>

          {/* Interactive Filter Categories */}
          <div
            role="tablist"
            aria-label="Filter projects by category"
            className="mt-8 flex flex-wrap items-center gap-2"
          >
            {PROJECT_FILTERS.map((filter) => {
              const isSelected = activeFilter === filter
              return (
                <button
                  key={filter}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveFilter(filter)}
                  className={`relative min-h-[40px] cursor-pointer rounded-full px-4 py-2 text-xs font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB] ${
                    isSelected
                      ? "text-white dark:text-[#111111]"
                      : "border border-[#EAEAEA] bg-[#F5F5F5]/75 text-[#777777] hover:text-[#111111] dark:border-[#262626] dark:bg-[#161616] dark:text-[#A1A1AA] dark:hover:text-[#FFFFFF]"
                  }`}
                >
                  {isSelected && (
                    <motion.span
                      layoutId={filterIndicatorId}
                      transition={SPRING_FILTER}
                      className="absolute inset-0 rounded-full bg-[#111111] dark:bg-[#FFFFFF]"
                    />
                  )}
                  <span className="relative z-10">{filter}</span>
                </button>
              )
            })}
          </div>
        </section>

        {/* Asymmetric Featured Projects Grid */}
        <section className="border-t border-[#EAEAEA] bg-[#FFFFFF] py-12 dark:border-[#262626] dark:bg-[#0A0A0A] sm:py-16">
          <div className="mx-auto max-w-6xl px-6 sm:px-8">
            <motion.div
              layout
              className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:gap-7"
            >
              <AnimatePresence mode="popLayout">
                {filteredProjects.map((project, index) => {
                  const spanClass = getAsymmetricSpanClass(
                    index,
                    filteredProjects.length
                  )
                  const previewBg = getPreviewBgClass(project.visualTheme)
                  const isFeaturedCard =
                    Boolean(project.featured) && spanClass === "lg:col-span-12"

                  return (
                    <motion.article
                      key={project.id}
                      layout
                      initial={
                        shouldReduceMotion
                          ? { opacity: 0 }
                          : { opacity: 0, y: 20, scale: 0.98 }
                      }
                      animate={{
                        opacity: 1,
                        y: 0,
                        scale: 1,
                        transition: {
                          type: "spring",
                          stiffness: 240,
                          damping: 26,
                          delay: shouldReduceMotion ? 0 : index * 0.05,
                        },
                      }}
                      exit={
                        shouldReduceMotion
                          ? { opacity: 0 }
                          : { opacity: 0, scale: 0.97, transition: { duration: 0.16 } }
                      }
                      whileHover={{ y: -4, transition: SPRING_CARD }}
                      className={`group overflow-hidden rounded-3xl border bg-[#FFFFFF] transition-[border-color,box-shadow] duration-300 hover:shadow-[0_18px_42px_rgba(17,17,17,0.06)] dark:bg-[#141414] dark:hover:shadow-[0_18px_42px_rgba(0,0,0,0.45)] ${
                        isFeaturedCard
                          ? "grid grid-cols-1 border-[#2563EB]/30 hover:border-[#2563EB]/55 dark:border-[#60A5FA]/35 dark:hover:border-[#60A5FA]/60 lg:grid-cols-12"
                          : "flex flex-col justify-between border-[#EAEAEA] hover:border-[#2563EB]/35 dark:border-[#262626] dark:hover:border-[#60A5FA]/40"
                      } ${spanClass}`}
                    >
                      {/* Large Project Preview Area */}
                      <Link
                        href={`/projects/${project.slug}`}
                        data-cursor="view"
                        data-cursor-label="View"
                        aria-label={`View ${project.title} case study`}
                        className={`relative flex items-center justify-center overflow-hidden border-[#EAEAEA] dark:border-[#262626] ${
                          isFeaturedCard
                            ? "aspect-[16/10] w-full border-b lg:col-span-7 lg:aspect-auto lg:h-full lg:min-h-[360px] lg:border-r lg:border-b-0"
                            : "aspect-[16/10] w-full border-b"
                        } ${previewBg}`}
                      >
                        <ProjectPreviewArtwork
                          project={project}
                          priority={index < 2}
                          sizes={
                            isFeaturedCard
                              ? "(min-width: 1024px) 660px, 100vw"
                              : "(min-width: 1024px) 540px, 100vw"
                          }
                        />
                      </Link>

                      {/* Card Body */}
                      <div
                        className={`flex flex-1 flex-col justify-between p-6 sm:p-7 ${
                          isFeaturedCard ? "lg:col-span-5 lg:p-8" : ""
                        }`}
                      >
                        <div>
                          <div className="flex items-center justify-between gap-3">
                            <span className="font-mono text-xs font-medium tracking-[0.16em] text-[#2563EB] uppercase dark:text-[#60A5FA]">
                              {project.category}
                            </span>
                            <span
                              className={`rounded-full border px-2.5 py-0.5 font-mono text-xs ${
                                project.featured
                                  ? "border-[#2563EB]/30 bg-[#2563EB]/10 font-semibold text-[#2563EB] dark:border-[#60A5FA]/35 dark:bg-[#60A5FA]/15 dark:text-[#60A5FA]"
                                  : "border-transparent text-[#777777] dark:text-[#A1A1AA]"
                              }`}
                            >
                              {project.number}
                            </span>
                          </div>

                          <h2 className="mt-2.5 text-xl font-semibold tracking-[-0.025em] text-[#111111] dark:text-[#FFFFFF] sm:text-2xl">
                            <Link
                              href={`/projects/${project.slug}`}
                              className="transition-colors hover:text-[#2563EB] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#2563EB] dark:hover:text-[#60A5FA]"
                            >
                              {project.title}
                            </Link>
                          </h2>

                          <p className="mt-2.5 text-sm leading-relaxed text-[#777777] dark:text-[#A1A1AA] sm:text-[15px]">
                            {project.description}
                          </p>

                          {/* Confirmed Feature Highlights */}
                          <div className="mt-4 flex flex-wrap gap-1.5">
                            {project.features.map((feature) => (
                              <span
                                key={feature.title}
                                className="rounded-full border border-[#EAEAEA] bg-[#F5F5F5]/80 px-2.5 py-1 text-[11px] font-medium text-[#111111]/80 dark:border-[#262626] dark:bg-[#1C1C1C] dark:text-[#D4D4D8]"
                              >
                                {feature.title}
                              </span>
                            ))}
                          </div>

                          {/* Colorful Brand Technology Pills */}
                          <div className="mt-5 flex flex-wrap items-center gap-2">
                            {project.technologies.map((tech) => (
                              <motion.span
                                key={tech.id}
                                whileHover={
                                  shouldReduceMotion ? undefined : { y: -1.5, scale: 1.04 }
                                }
                                transition={SPRING_CARD}
                                style={{ backgroundColor: tech.tintBg }}
                                className="inline-flex items-center gap-1.5 rounded-xl border border-[#111111]/[0.07] px-2.5 py-1.5 text-xs font-medium text-[#111111] dark:border-white/[0.1] dark:text-[#F5F5F5]"
                              >
                                <TechIcon id={tech.id} className="h-3.5 w-3.5" />
                                <span>{tech.name}</span>
                              </motion.span>
                            ))}
                          </div>
                        </div>

                        {/* Actions */}
                        <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[#EAEAEA] pt-5 dark:border-[#262626]">
                          <motion.div
                            whileHover={{ x: shouldReduceMotion ? 0 : 2 }}
                            whileTap={{ scale: 0.98 }}
                            transition={SPRING_CARD}
                          >
                            <Link
                              href={`/projects/${project.slug}`}
                              className="group/btn inline-flex min-h-[40px] items-center gap-2 rounded-full bg-[#111111] px-4 py-2 text-xs font-medium text-white transition-colors hover:bg-[#2563EB] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB] dark:bg-[#FFFFFF] dark:text-[#111111] dark:hover:bg-[#3B82F6] dark:hover:text-white"
                            >
                              <span>View Case Study</span>
                              <ArrowRight
                                className="h-3.5 w-3.5 transition-transform duration-200 group-hover/btn:translate-x-0.5"
                                aria-hidden="true"
                              />
                            </Link>
                          </motion.div>

                          <div className="flex items-center gap-2">
                            {project.githubUrl && (
                              <motion.a
                                href={project.githubUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                whileHover={{ y: -1 }}
                                whileTap={{ scale: 0.97 }}
                                transition={SPRING_CARD}
                                className="inline-flex min-h-[38px] items-center gap-1.5 rounded-full border border-[#EAEAEA] bg-[#F5F5F5]/75 px-3.5 py-1.5 text-xs font-medium text-[#111111] transition-colors hover:border-[#111111]/25 hover:bg-[#F5F5F5] dark:border-[#262626] dark:bg-[#1C1C1C] dark:text-[#F5F5F5] dark:hover:border-white/25 dark:hover:bg-[#242424]"
                              >
                                <Github className="h-3.5 w-3.5" aria-hidden="true" />
                                <span>GitHub</span>
                              </motion.a>
                            )}

                            {project.liveDemoUrl && (
                              <motion.a
                                href={project.liveDemoUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                whileHover={{ y: -1 }}
                                whileTap={{ scale: 0.97 }}
                                transition={SPRING_CARD}
                                className="inline-flex min-h-[38px] items-center gap-1.5 rounded-full border border-[#2563EB]/25 bg-[#2563EB]/[0.06] px-3.5 py-1.5 text-xs font-medium text-[#2563EB] transition-colors hover:bg-[#2563EB] hover:text-white dark:border-[#60A5FA]/30 dark:bg-[#2563EB]/15 dark:text-[#60A5FA] dark:hover:bg-[#2563EB] dark:hover:text-white"
                              >
                                <span>Live Demo</span>
                                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                              </motion.a>
                            )}
                          </div>
                        </div>
                      </div>
                    </motion.article>
                  )
                })}
              </AnimatePresence>
            </motion.div>
          </div>
        </section>
      </div>
    </PageTransition>
  )
}
