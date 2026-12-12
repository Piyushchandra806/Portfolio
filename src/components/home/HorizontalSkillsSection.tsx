"use client"

import { useEffect, useRef, type CSSProperties } from "react"
import Link from "next/link"
import { gsap } from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { motion, useReducedMotion } from "motion/react"
import { ArrowRight, ChevronLeft, ChevronRight, MoveHorizontal } from "lucide-react"
import { DEFAULT_SKILL_THEME, SKILL_THEMES } from "@/config/skill-themes"
import { SectionHeader } from "@/components/SectionHeader"
import { useTheme } from "@/components/ThemeProvider"
import { TechIcon } from "@/components/skills/TechIcon"

gsap.registerPlugin(ScrollTrigger)

interface SkillItem {
  id: string
  name: string
}

interface SkillCategoryGroup {
  id: string
  label: string
  subtitle: string
  items: SkillItem[]
}

const HORIZONTAL_SKILL_CATEGORIES: SkillCategoryGroup[] = [
  {
    id: "frontend",
    label: "Frontend Development",
    subtitle: "Interfaces & UI Architecture",
    items: [
      { id: "html5", name: "HTML5" },
      { id: "css3", name: "CSS3" },
      { id: "js-fe", name: "JavaScript" },
      { id: "react", name: "React.js" },
      { id: "nextjs", name: "Next.js" },
      { id: "tailwind", name: "Tailwind CSS" },
    ],
  },
  {
    id: "backend",
    label: "Backend Development",
    subtitle: "APIs & Server Engineering",
    items: [
      { id: "nodejs", name: "Node.js" },
      { id: "expressjs", name: "Express.js" },
      { id: "rest-apis", name: "REST APIs" },
      { id: "jwt", name: "JWT Authentication" },
    ],
  },
  {
    id: "database",
    label: "Database & Storage",
    subtitle: "Persistence & Caching",
    items: [
      { id: "mongodb", name: "MongoDB" },
      { id: "mysql", name: "MySQL" },
      { id: "redis", name: "Redis" },
      { id: "upstash", name: "Upstash" },
    ],
  },
  {
    id: "languages",
    label: "Programming Languages",
    subtitle: "Core Syntax & Problem Solving",
    items: [
      { id: "cpp", name: "C++" },
      { id: "javascript", name: "JavaScript" },
      { id: "python", name: "Python" },
    ],
  },
  {
    id: "tools",
    label: "Tools & Platforms",
    subtitle: "Workflow, Design & Deployment",
    items: [
      { id: "git", name: "Git" },
      { id: "github", name: "GitHub" },
      { id: "vscode", name: "VS Code" },
      { id: "postman", name: "Postman" },
      { id: "figma", name: "Figma" },
      { id: "vercel", name: "Vercel" },
      { id: "render", name: "Render" },
    ],
  },
  {
    id: "core",
    label: "Core Computer Science",
    subtitle: "Engineering Foundations",
    items: [
      { id: "dsa", name: "Data Structures & Algorithms" },
      { id: "oop", name: "Object-Oriented Programming" },
      { id: "db-mgmt", name: "DBMS" },
      { id: "os", name: "Operating Systems" },
      { id: "networks", name: "Computer Networks" },
      { id: "aoa", name: "Analysis of Algorithms" },
    ],
  },
]

export function HorizontalSkillsSection() {
  const { isDark } = useTheme()
  const shouldReduceMotion = useReducedMotion()

  const sectionRef = useRef<HTMLElement | null>(null)
  const viewportRef = useRef<HTMLDivElement | null>(null)
  const trackRef = useRef<HTMLDivElement | null>(null)

  const scrollByCard = (direction: "prev" | "next") => {
    const viewport = viewportRef.current
    if (!viewport) return
    const distance = direction === "next" ? 340 : -340
    viewport.scrollBy({
      left: distance,
      behavior: shouldReduceMotion ? "auto" : "smooth",
    })
  }

  useEffect(() => {
    const section = sectionRef.current
    const viewport = viewportRef.current
    const track = trackRef.current
    if (!section || !viewport || !track) return

    const mm = gsap.matchMedia()
    let rafId = 0

    mm.add(
      "(min-width: 768px) and (prefers-reduced-motion: no-preference)",
      () => {
        const getTravel = () =>
          Math.max(0, track.scrollWidth - viewport.clientWidth)

        gsap.set(track, { x: 0, willChange: "transform" })

        const tween = gsap.to(track, {
          x: () => -getTravel(),
          ease: "none",
          scrollTrigger: {
            trigger: section,
            pin: true,
            scrub: 0.75,
            start: "top top",
            end: () => `+=${Math.max(getTravel(), 1)}`,
            invalidateOnRefresh: true,
            anticipatePin: 1,
          },
        })

        return () => {
          tween.scrollTrigger?.kill()
          tween.kill()
          gsap.set(track, { clearProps: "transform,willChange" })
        }
      },
    )

    const ro = new ResizeObserver(() => {
      cancelAnimationFrame(rafId)
      rafId = requestAnimationFrame(() => {
        ScrollTrigger.refresh()
      })
    })
    ro.observe(track)
    ro.observe(viewport)

    return () => {
      cancelAnimationFrame(rafId)
      ro.disconnect()
      mm.revert()
    }
  }, [])

  return (
    <section
      ref={sectionRef}
      id="skills"
      aria-label="Skills and Technologies"
      className="scroll-mt-24 overflow-x-clip border-t border-[#EAEAEA] bg-[#FFFFFF] py-16 transition-colors duration-300 dark:border-[#262626] dark:bg-[#0A0A0A] md:flex md:min-h-screen md:flex-col md:justify-center md:py-20"
    >
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <SectionHeader
            index="02"
            eyebrow="TECHNICAL STACK"
            title="Skills & Technologies"
            description="Languages, frameworks, databases, tools, and core computer science foundations."
          />
          <Link
            href="/skills"
            className="group mb-10 inline-flex shrink-0 items-center gap-1.5 text-xs font-medium text-[#2563EB] transition-colors hover:text-[#111111] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#2563EB] dark:text-[#60A5FA] dark:hover:text-[#FFFFFF]"
          >
            <span>Explore Interactive Skills Page</span>
            <ArrowRight
              className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </Link>
        </div>
      </div>

      {/* Full-bleed Horizontal Viewport: spans edge-to-edge across the entire screen */}
      <div
        ref={viewportRef}
        className="[scrollbar-width:none] [&::-webkit-scrollbar]:hidden w-full overflow-x-auto pb-2 snap-x snap-mandatory md:overflow-hidden md:pb-0 md:snap-none"
      >
        <div
          ref={trackRef}
          className="flex w-max items-stretch gap-5 px-4 sm:gap-6 sm:px-8 lg:px-[max(2rem,calc((100vw-72rem)/2+2rem))]"
        >
          {HORIZONTAL_SKILL_CATEGORIES.map((category, idx) => (
            <article
              key={category.id}
              className="flex w-[84vw] max-w-[360px] shrink-0 snap-start flex-col justify-between rounded-3xl border border-[#EAEAEA] bg-[#FAFAFA]/85 p-5 shadow-[0_6px_28px_rgba(17,17,17,0.03)] transition-colors duration-300 dark:border-[#262626] dark:bg-[#121212]/90 dark:shadow-[0_6px_28px_rgba(0,0,0,0.3)] sm:w-[390px] sm:max-w-none sm:p-6 md:w-[430px] md:p-7"
            >
              <div>
                <div className="flex items-start justify-between gap-4 border-b border-[#EAEAEA] pb-4 dark:border-[#262626]">
                  <div>
                    <p className="font-mono text-[11px] tracking-[0.16em] text-[#2563EB] uppercase dark:text-[#60A5FA]">
                      0{idx + 1} · {category.subtitle}
                    </p>
                    <h3 className="mt-1.5 text-lg font-semibold tracking-[-0.02em] text-[#111111] dark:text-[#FFFFFF]">
                      {category.label}
                    </h3>
                  </div>
                  <span className="shrink-0 rounded-full border border-[#EAEAEA] bg-[#FFFFFF] px-2.5 py-1 font-mono text-[11px] text-[#777777] dark:border-[#262626] dark:bg-[#18181B] dark:text-[#A1A1AA]">
                    {category.items.length}
                  </span>
                </div>

                <div className="mt-5 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                  {category.items.map((skill) => {
                    const theme = SKILL_THEMES[skill.id] ?? DEFAULT_SKILL_THEME
                    const cardStyle = {
                      background: isDark ? theme.darkTint : theme.tint,
                      "--skill-border-hover": isDark
                        ? (theme.darkBorderHover ?? theme.borderHover)
                        : theme.borderHover,
                    } as CSSProperties

                    return (
                      <div
                        key={skill.id}
                        style={cardStyle}
                        className="group flex items-center gap-3 rounded-2xl border border-[#EAEAEA] px-3.5 py-2.5 transition-all duration-200 hover:-translate-y-0.5 hover:border-[color:var(--skill-border-hover)] hover:shadow-[0_6px_16px_rgba(17,17,17,0.05)] dark:border-[#262626] dark:hover:shadow-[0_6px_16px_rgba(0,0,0,0.35)]"
                      >
                        <span
                          className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl transition-transform duration-200 group-hover:scale-110"
                          style={{
                            backgroundColor: isDark
                              ? (theme.darkIconBg ?? theme.iconBg)
                              : theme.iconBg,
                          }}
                        >
                          <TechIcon id={skill.id} className="h-4.5 w-4.5" />
                        </span>
                        <span className="text-xs font-medium leading-snug text-[#111111] dark:text-[#F5F5F5]">
                          {skill.name}
                        </span>
                      </div>
                    )
                  })}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Subtle Horizontal Scroll Cue (Mobile + Desktop) */}
      <div className="mx-auto mt-6 w-full max-w-6xl px-4 sm:px-8">
        {/* Mobile: Swipe cue + tappable Prev/Next buttons */}
        <div className="flex items-center justify-between md:hidden">
          <div className="inline-flex items-center gap-2 font-mono text-[11px] tracking-[0.14em] text-[#777777] uppercase dark:text-[#A1A1AA]">
            <MoveHorizontal className="h-3.5 w-3.5 text-[#2563EB] dark:text-[#60A5FA]" aria-hidden="true" />
            <span>Swipe sideways</span>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => scrollByCard("prev")}
              aria-label="Scroll skills left"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-[#EAEAEA] bg-[#FFFFFF] text-[#111111] transition-colors active:scale-95 hover:border-[#2563EB]/40 hover:text-[#2563EB] dark:border-[#262626] dark:bg-[#141414] dark:text-[#F5F5F5] dark:hover:border-[#60A5FA]/40"
            >
              <ChevronLeft className="h-4 w-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => scrollByCard("next")}
              aria-label="Scroll skills right"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-[#EAEAEA] bg-[#FFFFFF] text-[#111111] transition-colors active:scale-95 hover:border-[#2563EB]/40 hover:text-[#2563EB] dark:border-[#262626] dark:bg-[#141414] dark:text-[#F5F5F5] dark:hover:border-[#60A5FA]/40"
            >
              <ChevronRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Desktop: Minimal animated horizontal scroll sign */}
        <div className="hidden items-center justify-between md:flex">
          <span className="font-mono text-[11px] tracking-[0.16em] text-[#777777] uppercase dark:text-[#A1A1AA]">
            0{HORIZONTAL_SKILL_CATEGORIES.length} CATEGORIES
          </span>
          <div className="inline-flex items-center gap-2.5 rounded-full border border-[#EAEAEA] bg-[#FAFAFA] px-3.5 py-1.5 font-mono text-[11px] tracking-[0.12em] text-[#555555] uppercase dark:border-[#262626] dark:bg-[#141414] dark:text-[#A1A1AA]">
            <span>Scroll to explore sideways</span>
            <motion.span
              aria-hidden="true"
              animate={shouldReduceMotion ? undefined : { x: [0, 4, 0] }}
              transition={
                shouldReduceMotion
                  ? undefined
                  : { duration: 1.5, repeat: Infinity, ease: "easeInOut" }
              }
              className="inline-flex text-[#2563EB] dark:text-[#60A5FA]"
            >
              <ArrowRight className="h-3.5 w-3.5" />
            </motion.span>
          </div>
        </div>
      </div>
    </section>
  )
}
