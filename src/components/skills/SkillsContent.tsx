"use client"

import { useId, useMemo, useState, type CSSProperties } from "react"
import { motion, stagger, useReducedMotion, type Variants } from "motion/react"
import { SKILLS_DATA } from "@/config/portfolio-data"
import { DEFAULT_SKILL_THEME, SKILL_THEMES } from "@/config/skill-themes"
import { PageTransition } from "@/components/PageTransition"
import { ParallaxLayer } from "@/components/ParallaxLayer"
import { useTheme } from "@/components/ThemeProvider"
import { LogoLoop, type LogoItem } from "./LogoLoop"
import { TechIcon } from "./TechIcon"

const SPRING_FILTER = {
  type: "spring",
  stiffness: 420,
  damping: 32,
} as const

const SPRING_CARD = {
  type: "spring",
  stiffness: 340,
  damping: 26,
} as const

export function SkillsContent() {
  const [selectedCategory, setSelectedCategory] = useState<string>("all")
  const filterIndicatorId = useId()
  const shouldReduceMotion = useReducedMotion()
  const { isDark } = useTheme()

  const techLoopItems = useMemo<LogoItem[]>(
    () => [
      { node: <TechIcon id="cpp" className="h-[1em] w-[1em]" />, title: "C++", hoverColor: "#00599C" },
      { node: <TechIcon id="javascript" className="h-[1em] w-[1em]" />, title: "JavaScript", hoverColor: isDark ? "#F7DF1E" : "#C99A00" },
      { node: <TechIcon id="python" className="h-[1em] w-[1em]" />, title: "Python", hoverColor: isDark ? "#FFD43B" : "#3776AB" },
      { node: <TechIcon id="html5" className="h-[1em] w-[1em]" />, title: "HTML5", hoverColor: "#E34F26" },
      { node: <TechIcon id="css3" className="h-[1em] w-[1em]" />, title: "CSS3", hoverColor: "#1572B6" },
      { node: <TechIcon id="react" className="h-[1em] w-[1em]" />, title: "React.js", hoverColor: "#0891B2" },
      { node: <TechIcon id="nextjs" className="h-[1em] w-[1em]" />, title: "Next.js", hoverColor: isDark ? "#FFFFFF" : "#000000" },
      { node: <TechIcon id="tailwind" className="h-[1em] w-[1em]" />, title: "Tailwind CSS", hoverColor: "#06B6D4" },
      { node: <TechIcon id="nodejs" className="h-[1em] w-[1em]" />, title: "Node.js", hoverColor: "#339933" },
      { node: <TechIcon id="expressjs" className="h-[1em] w-[1em]" />, title: "Express.js", hoverColor: isDark ? "#D1D5DB" : "#374151" },
      { node: <TechIcon id="rest-apis" className="h-[1em] w-[1em]" />, title: "REST APIs", hoverColor: "#2563EB" },
      { node: <TechIcon id="mongodb" className="h-[1em] w-[1em]" />, title: "MongoDB", hoverColor: "#47A248" },
      { node: <TechIcon id="git" className="h-[1em] w-[1em]" />, title: "Git", hoverColor: "#F05032" },
      { node: <TechIcon id="github" className="h-[1em] w-[1em]" />, title: "GitHub", hoverColor: isDark ? "#FFFFFF" : "#181717" },
      { node: <TechIcon id="vscode" className="h-[1em] w-[1em]" />, title: "VS Code", hoverColor: "#007ACC" },
    ],
    [isDark]
  )

  const visibleCategories =
    selectedCategory === "all"
      ? SKILLS_DATA
      : SKILLS_DATA.filter((category) => category.id === selectedCategory)

  const gridVariants: Variants = {
    hidden: {},
    visible: {
      transition: {
        delayChildren: stagger(shouldReduceMotion ? 0 : 0.05),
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
          transition: { type: "spring", stiffness: 250, damping: 26 },
        },
  }

  return (
    <PageTransition>
      <div className="bg-[#FFFFFF] transition-colors duration-300 dark:bg-[#0A0A0A]">
        {/* Header */}
        <section className="mx-auto max-w-6xl px-6 pt-12 pb-10 sm:px-8 sm:pt-16 sm:pb-12">
          <div className="max-w-2xl">
            <p className="font-mono text-xs font-medium tracking-[0.22em] text-[#2563EB] uppercase dark:text-[#60A5FA]">
              TECHNICAL SKILLS
            </p>
            <h1 className="mt-3 text-4xl font-semibold tracking-[-0.035em] text-[#111111] leading-[1.06] dark:text-[#FFFFFF] sm:text-5xl">
              Tools, languages &amp; foundations.
            </h1>
            <p className="mt-4 text-sm leading-relaxed text-[#777777] dark:text-[#A1A1AA] sm:text-[15px]">
              A structured overview of the programming languages, frameworks,
              developer tools, and computer science concepts I use to build
              full-stack web software.
            </p>
          </div>

          {/* Interactive Technology Logo Loop */}
          <ParallaxLayer distance={12}>
            <div className="mt-8 py-2">
              <LogoLoop
                logos={techLoopItems}
                speed={65}
                direction="left"
                logoHeight={28}
                gap={44}
                hoverSpeed={0}
                scaleOnHover
                labels="inline"
                fadeOut
                fadeOutWidth={0.12}
                draggable
                ariaLabel="Core technologies and developer tools"
                className="text-[#111111] dark:text-[#F5F5F5]"
              />
            </div>
          </ParallaxLayer>

          {/* Interactive Category Filter Bar */}
          <div
            role="tablist"
            aria-label="Filter skill categories"
            className="mt-8 flex flex-wrap items-center gap-2"
          >
            <button
              type="button"
              role="tab"
              aria-selected={selectedCategory === "all"}
              onClick={() => setSelectedCategory("all")}
              className={`relative cursor-pointer rounded-full px-4 py-2 text-xs font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB] ${
                selectedCategory === "all"
                  ? "text-white dark:text-[#111111]"
                  : "border border-[#EAEAEA] bg-[#F5F5F5]/75 text-[#777777] hover:text-[#111111] dark:border-[#262626] dark:bg-[#161616] dark:text-[#A1A1AA] dark:hover:text-[#FFFFFF]"
              }`}
            >
              {selectedCategory === "all" && (
                <motion.span
                  layoutId={filterIndicatorId}
                  transition={SPRING_FILTER}
                  className="absolute inset-0 rounded-full bg-[#111111] dark:bg-[#FFFFFF]"
                />
              )}
              <span className="relative z-10">All Categories</span>
            </button>

            {SKILLS_DATA.map((category) => {
              const isSelected = selectedCategory === category.id
              return (
                <button
                  key={category.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setSelectedCategory(category.id)}
                  className={`relative cursor-pointer rounded-full px-4 py-2 text-xs font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB] ${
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
                  <span className="relative z-10">{category.shortLabel}</span>
                </button>
              )
            })}
          </div>
        </section>

        {/* Categorized Skill Grids */}
        <section className="border-t border-[#EAEAEA] bg-[#FFFFFF] py-12 transition-colors duration-300 dark:border-[#262626] dark:bg-[#0A0A0A] sm:py-16">
          <div className="mx-auto max-w-6xl space-y-16 px-6 sm:px-8">
            {visibleCategories.map((category, categoryIndex) => {
              const isFeaturedLanguages = category.id === "languages"

              return (
                <div key={category.id} className="scroll-mt-24">
                  <motion.div
                    initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 14 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ type: "spring", stiffness: 240, damping: 26 }}
                    className="mb-6 flex flex-col gap-2 border-b border-[#EAEAEA] pb-4 dark:border-[#262626] sm:flex-row sm:items-end sm:justify-between"
                  >
                    <div>
                      <div className="flex items-center gap-2.5">
                        <span className="font-mono text-xs text-[#2563EB] dark:text-[#60A5FA]">
                          {String(categoryIndex + 1).padStart(2, "0")}
                        </span>
                        {isFeaturedLanguages && (
                          <span className="rounded-full border border-[#2563EB]/20 bg-[#2563EB]/[0.06] px-2.5 py-0.5 font-mono text-[10px] font-medium tracking-wider text-[#2563EB] uppercase dark:border-[#60A5FA]/30 dark:bg-[#60A5FA]/10 dark:text-[#60A5FA]">
                            Core Languages
                          </span>
                        )}
                      </div>
                      <h2 className="mt-1.5 text-xl font-semibold tracking-[-0.025em] text-[#111111] dark:text-[#FFFFFF] sm:text-2xl">
                        {category.label}
                      </h2>
                      <p className="mt-1 text-sm text-[#777777] dark:text-[#A1A1AA]">
                        {category.description}
                      </p>
                    </div>
                    <span className="font-mono text-xs text-[#777777] dark:text-[#A1A1AA]">
                      {category.items.length}{" "}
                      {category.items.length === 1 ? "ITEM" : "ITEMS"}
                    </span>
                  </motion.div>

                  <motion.div
                    variants={gridVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.15 }}
                    className={`grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 ${
                      isFeaturedLanguages ? "gap-5 sm:gap-6" : "gap-4"
                    }`}
                  >
                    {category.items.map((skill) => {
                      const theme = SKILL_THEMES[skill.id] ?? DEFAULT_SKILL_THEME
                      const cardStyle = {
                        background: isDark ? theme.darkTint : theme.tint,
                        "--skill-border-hover": isDark
                          ? (theme.darkBorderHover ?? theme.borderHover)
                          : theme.borderHover,
                      } as CSSProperties

                      return (
                        <motion.article
                          key={skill.id}
                          variants={cardVariants}
                          whileHover={{ y: -4, transition: SPRING_CARD }}
                          style={cardStyle}
                          className={`group relative overflow-hidden border border-[#EAEAEA] transition-[border-color,box-shadow] duration-300 hover:border-[color:var(--skill-border-hover)] hover:shadow-[0_14px_34px_rgba(17,17,17,0.065)] dark:border-[#262626] dark:hover:shadow-[0_14px_34px_rgba(0,0,0,0.45)] ${
                            isFeaturedLanguages
                              ? "rounded-3xl p-6 sm:p-8"
                              : "rounded-2xl p-5 sm:p-6"
                          }`}
                        >
                          <div
                            aria-hidden="true"
                            style={{ background: theme.glow }}
                            className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                          />

                          {isFeaturedLanguages && (
                            <div
                              aria-hidden="true"
                              style={{
                                backgroundColor: isDark
                                  ? (theme.darkDot ?? theme.dot)
                                  : theme.dot,
                              }}
                              className="absolute inset-x-6 top-0 h-[2px] rounded-full opacity-65 transition-opacity duration-300 group-hover:opacity-100"
                            />
                          )}

                          <div className="relative z-10 flex items-center justify-between gap-3">
                            <div className="flex items-center gap-3.5">
                              <div
                                style={{
                                  backgroundColor: isDark
                                    ? (theme.darkIconBg ?? theme.iconBg)
                                    : theme.iconBg,
                                }}
                                className={`flex shrink-0 items-center justify-center border border-[#111111]/[0.06] transition-transform duration-300 ease-out dark:border-white/10 ${
                                  shouldReduceMotion ? "" : "group-hover:scale-110"
                                } ${
                                  isFeaturedLanguages
                                    ? "h-14 w-14 rounded-2xl"
                                    : "h-11 w-11 rounded-xl"
                                }`}
                              >
                                <TechIcon
                                  id={skill.id}
                                  className={isFeaturedLanguages ? "h-7 w-7" : "h-5 w-5"}
                                />
                              </div>

                              <div>
                                <h3
                                  className={`font-semibold tracking-[-0.02em] text-[#111111] dark:text-[#FFFFFF] ${
                                    isFeaturedLanguages
                                      ? "text-lg sm:text-xl"
                                      : "text-base"
                                  }`}
                                >
                                  {skill.name}
                                </h3>
                                {isFeaturedLanguages && (
                                  <span
                                    style={{
                                      color: isDark
                                        ? (theme.darkAccent ?? theme.accent)
                                        : theme.accent,
                                    }}
                                    className="font-mono text-[11px] font-medium"
                                  >
                                    Language
                                  </span>
                                )}
                              </div>
                            </div>

                            <span
                              aria-hidden="true"
                              style={{
                                backgroundColor: isDark
                                  ? (theme.darkDot ?? theme.dot)
                                  : theme.dot,
                              }}
                              className="h-2 w-2 shrink-0 rounded-full opacity-55 transition-transform duration-300 group-hover:scale-125 group-hover:opacity-100"
                            />
                          </div>

                          <p
                            className={`relative z-10 leading-relaxed text-[#777777] dark:text-[#A1A1AA] ${
                              isFeaturedLanguages
                                ? "mt-5 text-sm sm:text-[15px]"
                                : "mt-3.5 text-sm"
                            }`}
                          >
                            {skill.description}
                          </p>
                        </motion.article>
                      )
                    })}
                  </motion.div>
                </div>
              )
            })}
          </div>
        </section>
      </div>
    </PageTransition>
  )
}
