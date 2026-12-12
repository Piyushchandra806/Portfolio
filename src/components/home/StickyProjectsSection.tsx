"use client"

import { useEffect, useRef, type RefObject } from "react"
import Link from "next/link"
import { gsap } from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { ArrowRight, ExternalLink, Github } from "lucide-react"
import { PROJECTS_DATA } from "@/config/projects-data"
import { SectionHeader } from "@/components/SectionHeader"
import { ProjectPreviewArtwork } from "@/components/projects/ProjectPreviewArtwork"
import { TechIcon } from "@/components/skills/TechIcon"

gsap.registerPlugin(ScrollTrigger)

function getPreviewBgClass(theme: (typeof PROJECTS_DATA)[number]["visualTheme"]): string {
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

export function StickyProjectsSection({
  sectionRef,
}: {
  sectionRef?: RefObject<HTMLElement | null>
} = {}) {
  const stageRef = useRef<HTMLDivElement | null>(null)
  const cardRefs = useRef<Array<HTMLElement | null>>([])

  useEffect(() => {
    const stage = stageRef.current
    const cards = cardRefs.current.filter((el): el is HTMLElement => el !== null)
    if (!stage || cards.length < 2) return

    const mm = gsap.matchMedia()
    let rafId = 0

    mm.add(
      "(min-width: 768px) and (prefers-reduced-motion: no-preference)",
      () => {
        // Initialize card 0 at rest and subsequent cards positioned below the stage
        cards.forEach((card, idx) => {
          gsap.set(card, {
            yPercent: idx === 0 ? 0 : 105,
            scale: 1,
            opacity: 1,
            filter: "blur(0px)",
            zIndex: idx + 1,
            willChange: "transform, opacity, filter",
          })
        })

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: stage,
            pin: true,
            scrub: 0.65,
            start: "top 92px",
            end: () =>
              `+=${Math.max((cards.length - 1) * stage.offsetHeight * 0.95, 1)}`,
            invalidateOnRefresh: true,
            anticipatePin: 1,
          },
        })

        for (let i = 0; i < cards.length - 1; i++) {
          const stepLabel = `stack-${i}`
          tl.addLabel(stepLabel)

          // Incoming card slides smoothly from bottom to cover the previous card
          tl.fromTo(
            cards[i + 1],
            { yPercent: 105 },
            { yPercent: 0, ease: "none", duration: 1 },
            stepLabel,
          )

          // Previous card subtly blurs, dims, and recesses behind the incoming card
          tl.to(
            cards[i],
            {
              filter: "blur(5.5px)",
              opacity: 0.74,
              scale: 0.965,
              ease: "none",
              duration: 1,
            },
            stepLabel,
          )
        }

        return () => {
          tl.scrollTrigger?.kill()
          tl.kill()
          cards.forEach((card) => {
            gsap.set(card, {
              clearProps: "transform,opacity,filter,zIndex,willChange",
            })
          })
        }
      },
    )

    const ro = new ResizeObserver(() => {
      cancelAnimationFrame(rafId)
      rafId = requestAnimationFrame(() => {
        ScrollTrigger.refresh()
      })
    })
    ro.observe(stage)

    return () => {
      cancelAnimationFrame(rafId)
      ro.disconnect()
      mm.revert()
    }
  }, [])

  return (
    <section
      ref={sectionRef}
      id="projects"
      aria-label="Featured Projects"
      className="relative z-20 scroll-mt-24 border-t border-[#EAEAEA] bg-[#FFFFFF] py-16 shadow-[0_-24px_64px_rgba(17,17,17,0.1)] transition-colors duration-300 dark:border-[#262626] dark:bg-[#0A0A0A] dark:shadow-[0_-24px_64px_rgba(0,0,0,0.6)] sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <SectionHeader
            index="04"
            eyebrow="MY WORK"
            title="Things I've Built."
            description="Real-world full-stack and AI applications crafted with clean architecture and practical usability."
          />
          <Link
            href="/projects"
            className="group mb-10 inline-flex shrink-0 items-center gap-1.5 text-xs font-medium text-[#2563EB] transition-colors hover:text-[#111111] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#2563EB] dark:text-[#60A5FA] dark:hover:text-[#FFFFFF]"
          >
            <span>Filter &amp; Explore All Projects</span>
            <ArrowRight
              className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </Link>
        </div>

        {/* Sticky Stacking Stage on Desktop (>= 768px), Clean Vertical Stack on Mobile */}
        <div
          ref={stageRef}
          className="relative flex flex-col gap-6 md:block md:h-[calc(100vh-8rem)] md:min-h-[500px] md:max-h-[680px] md:w-full md:overflow-hidden md:rounded-3xl"
        >
          {PROJECTS_DATA.map((project, index) => {
            const previewBg = getPreviewBgClass(project.visualTheme)
            const isFeatured = Boolean(project.featured)

            return (
              <article
                key={project.id}
                ref={(el) => {
                  cardRefs.current[index] = el
                }}
                className={`group flex flex-col overflow-hidden rounded-3xl border bg-[#FFFFFF] shadow-[0_18px_46px_rgba(17,17,17,0.06)] transition-[border-color] duration-300 dark:bg-[#141414] dark:shadow-[0_18px_46px_rgba(0,0,0,0.48)] md:absolute md:inset-0 md:grid md:h-full md:w-full md:grid-cols-12 ${
                  isFeatured
                    ? "border-[#2563EB]/30 hover:border-[#2563EB]/55 dark:border-[#60A5FA]/35 dark:hover:border-[#60A5FA]/60"
                    : "border-[#EAEAEA] hover:border-[#2563EB]/35 dark:border-[#262626] dark:hover:border-[#60A5FA]/40"
                }`}
              >
                {/* Project Visual Preview */}
                <Link
                  href={`/projects/${project.slug}`}
                  data-cursor="view"
                  data-cursor-label="View"
                  aria-label={`View ${project.title} case study`}
                  className={`relative flex aspect-[16/10] w-full shrink-0 items-center justify-center overflow-hidden border-b border-[#EAEAEA] dark:border-[#262626] md:aspect-auto md:h-full md:border-r md:border-b-0 ${
                    isFeatured ? "md:col-span-7" : "md:col-span-6"
                  } ${previewBg}`}
                >
                  <ProjectPreviewArtwork
                    project={project}
                    priority={index === 0}
                    sizes={
                      isFeatured
                        ? "(min-width: 1024px) 660px, 100vw"
                        : "(min-width: 1024px) 560px, 100vw"
                    }
                  />
                </Link>

                {/* Project Details */}
                <div
                  className={`flex flex-1 flex-col justify-between p-6 sm:p-7 md:p-8 lg:p-10 ${
                    isFeatured ? "md:col-span-5" : "md:col-span-6"
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-3">
                      <span className="font-mono text-xs font-medium tracking-[0.16em] text-[#2563EB] uppercase dark:text-[#60A5FA]">
                        {project.category}
                      </span>
                      <span
                        className={`rounded-full border px-2.5 py-0.5 font-mono text-xs ${
                          isFeatured
                            ? "border-[#2563EB]/30 bg-[#2563EB]/10 font-semibold text-[#2563EB] dark:border-[#60A5FA]/35 dark:bg-[#60A5FA]/15 dark:text-[#60A5FA]"
                            : "border-[#EAEAEA] bg-[#F5F5F5]/70 text-[#777777] dark:border-[#262626] dark:bg-[#1C1C1C] dark:text-[#A1A1AA]"
                        }`}
                      >
                        {project.number} / 0{PROJECTS_DATA.length}
                      </span>
                    </div>

                    <h3 className="mt-3 text-xl font-semibold tracking-[-0.025em] text-[#111111] dark:text-[#FFFFFF] sm:text-2xl lg:text-3xl">
                      <Link
                        href={`/projects/${project.slug}`}
                        className="transition-colors hover:text-[#2563EB] dark:hover:text-[#60A5FA]"
                      >
                        {project.title}
                      </Link>
                    </h3>

                    <p className="mt-3 text-sm leading-relaxed text-[#777777] dark:text-[#A1A1AA] md:text-[15px]">
                      {project.description}
                    </p>

                    <div className="mt-5 flex flex-wrap items-center gap-2">
                      {project.technologies.map((tech) => (
                        <span
                          key={tech.id}
                          style={{ backgroundColor: tech.tintBg }}
                          className="inline-flex items-center gap-1.5 rounded-xl border border-[#111111]/[0.07] px-2.5 py-1 text-xs font-medium text-[#111111] dark:border-white/[0.1] dark:text-[#F5F5F5]"
                        >
                          <TechIcon id={tech.id} className="h-3.5 w-3.5" />
                          <span>{tech.name}</span>
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[#EAEAEA] pt-5 dark:border-[#262626]">
                    <Link
                      href={`/projects/${project.slug}`}
                      className="group/btn inline-flex min-h-[40px] items-center gap-2 rounded-full bg-[#111111] px-4 py-2 text-xs font-medium text-white transition-colors hover:bg-[#2563EB] dark:bg-[#FFFFFF] dark:text-[#111111] dark:hover:bg-[#3B82F6] dark:hover:text-white"
                    >
                      <span>View Case Study</span>
                      <ArrowRight
                        className="h-3.5 w-3.5 transition-transform duration-200 group-hover/btn:translate-x-0.5"
                        aria-hidden="true"
                      />
                    </Link>

                    <div className="flex items-center gap-2">
                      {project.githubUrl && (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex min-h-[38px] items-center gap-1.5 rounded-full border border-[#EAEAEA] bg-[#F5F5F5]/75 px-3.5 py-1.5 text-xs font-medium text-[#111111] transition-colors hover:border-[#111111]/25 dark:border-[#262626] dark:bg-[#1C1C1C] dark:text-[#F5F5F5]"
                        >
                          <Github className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>GitHub</span>
                        </a>
                      )}
                      {project.liveDemoUrl && (
                        <a
                          href={project.liveDemoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex min-h-[38px] items-center gap-1.5 rounded-full border border-[#2563EB]/25 bg-[#2563EB]/[0.06] px-3.5 py-1.5 text-xs font-medium text-[#2563EB] transition-colors hover:bg-[#2563EB] hover:text-white dark:border-[#60A5FA]/30 dark:text-[#60A5FA]"
                        >
                          <span>Live Demo</span>
                          <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
