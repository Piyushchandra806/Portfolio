"use client"

import { useRef } from "react"
import Image from "next/image"
import Link from "next/link"
import {
  motion,
  stagger,
  useReducedMotion,
  useScroll,
  useTransform,
  type Variants,
} from "motion/react"
import {
  ArrowLeft,
  ArrowRight,
  Boxes,
  BrainCircuit,
  CreditCard,
  ExternalLink,
  Filter,
  Github,
  ImageIcon,
  Map as MapIcon,
  MessageCircle,
  Printer,
  QrCode,
  Share2,
  Sparkles,
  Users,
  Workflow,
} from "lucide-react"
import type { ProjectFeature, ProjectItem } from "@/config/projects-data"
import { PageTransition } from "@/components/PageTransition"
import { SectionHeader } from "@/components/SectionHeader"
import { TechIcon } from "@/components/skills/TechIcon"
import { ProjectPreviewArtwork } from "./ProjectPreviewArtwork"

interface ProjectDetailContentProps {
  project: ProjectItem
  previousProject: ProjectItem
  nextProject: ProjectItem
}

const SPRING_CARD = {
  type: "spring",
  stiffness: 320,
  damping: 26,
} as const

const FEATURE_ICONS: Record<ProjectFeature["icon"], typeof Printer> = {
  printer: Printer,
  boxes: Boxes,
  creditCard: CreditCard,
  qrCode: QrCode,
  messageCircle: MessageCircle,
  sparkles: Sparkles,
  brainCircuit: BrainCircuit,
  users: Users,
  map: MapIcon,
  workflow: Workflow,
  filter: Filter,
  share2: Share2,
}

export function ProjectDetailContent({
  project,
  previousProject,
  nextProject,
}: ProjectDetailContentProps) {
  const heroCoverRef = useRef<HTMLDivElement>(null)
  const shouldReduceMotion = useReducedMotion()

  const { scrollYProgress } = useScroll({
    target: heroCoverRef,
    offset: ["start end", "end start"],
  })
  const coverParallaxY = useTransform(scrollYProgress, [0, 1], [14, -18])

  const heroStagger: Variants = {
    hidden: {},
    visible: {
      transition: {
        delayChildren: stagger(shouldReduceMotion ? 0 : 0.06, {
          startDelay: shouldReduceMotion ? 0 : 0.04,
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

  const gridStagger: Variants = {
    hidden: {},
    visible: {
      transition: {
        delayChildren: stagger(shouldReduceMotion ? 0 : 0.06),
      },
    },
  }

  return (
    <PageTransition>
      <div className="bg-[#FFFFFF] dark:bg-[#0A0A0A]">
        {/* A. Project Hero */}
        <section className="mx-auto max-w-6xl px-6 pt-10 pb-14 sm:px-8 sm:pt-14 sm:pb-20">
          <motion.div
            variants={heroStagger}
            initial="hidden"
            animate="visible"
          >
            <motion.div variants={fadeUp}>
              <Link
                href="/projects"
                className="group inline-flex items-center gap-2 rounded-full border border-[#EAEAEA] bg-[#F5F5F5]/75 px-3.5 py-1.5 text-xs font-medium text-[#777777] transition-colors hover:border-[#111111]/20 hover:text-[#111111] dark:border-[#262626] dark:bg-[#161616] dark:text-[#A1A1AA] dark:hover:border-white/25 dark:hover:text-[#FFFFFF]"
              >
                <ArrowLeft
                  className="h-3.5 w-3.5 transition-transform duration-200 group-hover:-translate-x-0.5"
                  aria-hidden="true"
                />
                <span>Back to All Projects</span>
              </Link>
            </motion.div>

            <motion.div
              variants={fadeUp}
              className="mt-7 flex flex-wrap items-center gap-3 font-mono text-xs uppercase"
            >
              <span className="text-[#2563EB] dark:text-[#60A5FA]">PROJECT {project.number}</span>
              <span aria-hidden="true" className="h-px w-5 bg-[#EAEAEA] dark:bg-[#262626]" />
              <span className="tracking-[0.16em] text-[#777777] dark:text-[#A1A1AA]">
                {project.category}
              </span>
            </motion.div>

            <motion.h1
              variants={fadeUp}
              className="mt-3 max-w-3xl text-4xl font-semibold tracking-[-0.035em] text-[#111111] leading-[1.06] dark:text-[#FFFFFF] sm:text-5xl"
            >
              {project.title}
            </motion.h1>

            <motion.p
              variants={fadeUp}
              className="mt-4 max-w-2xl text-base leading-relaxed text-[#777777] dark:text-[#A1A1AA] sm:text-lg"
            >
              {project.description}
            </motion.p>

            {/* Technology Stack Pills & Optional External Actions */}
            <motion.div
              variants={fadeUp}
              className="mt-7 flex flex-wrap items-center justify-between gap-4"
            >
              <div className="flex flex-wrap items-center gap-2">
                {project.technologies.map((tech) => (
                  <motion.span
                    key={tech.id}
                    whileHover={
                      shouldReduceMotion ? undefined : { y: -2, scale: 1.04 }
                    }
                    transition={SPRING_CARD}
                    style={{ backgroundColor: tech.tintBg }}
                    className="inline-flex items-center gap-2 rounded-xl border border-[#111111]/[0.07] px-3 py-1.5 text-xs font-medium text-[#111111] dark:border-white/[0.1] dark:text-[#F5F5F5]"
                  >
                    <TechIcon id={tech.id} className="h-4 w-4" />
                    <span>{tech.name}</span>
                  </motion.span>
                ))}
              </div>

              {(project.githubUrl || project.liveDemoUrl) && (
                <div className="flex flex-wrap items-center gap-2.5">
                  {project.githubUrl && (
                    <motion.a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      whileHover={{ y: -2 }}
                      whileTap={{ scale: 0.98 }}
                      transition={SPRING_CARD}
                      className="inline-flex min-h-[42px] items-center gap-2 rounded-full border border-[#EAEAEA] bg-[#F5F5F5]/80 px-4 py-2 text-xs font-medium text-[#111111] transition-colors hover:border-[#111111]/25 hover:bg-[#F5F5F5] dark:border-[#262626] dark:bg-[#161616] dark:text-[#F5F5F5] dark:hover:border-white/25 dark:hover:bg-[#1E1E1E]"
                    >
                      <Github className="h-4 w-4" aria-hidden="true" />
                      <span>View on GitHub</span>
                    </motion.a>
                  )}

                  {project.liveDemoUrl && (
                    <motion.a
                      href={project.liveDemoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      whileHover={{ y: -2 }}
                      whileTap={{ scale: 0.98 }}
                      transition={SPRING_CARD}
                      className="inline-flex min-h-[42px] items-center gap-2 rounded-full bg-[#111111] px-4 py-2 text-xs font-medium text-white transition-colors hover:bg-[#2563EB] dark:bg-[#FFFFFF] dark:text-[#111111] dark:hover:bg-[#3B82F6] dark:hover:text-white"
                    >
                      <span>Live Demo</span>
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    </motion.a>
                  )}
                </div>
              )}
            </motion.div>
          </motion.div>

          {/* Large Project Cover Preview with Subtle Scroll Parallax */}
          <motion.div
            ref={heroCoverRef}
            initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1], delay: 0.14 }}
            className="group mt-10 overflow-hidden rounded-3xl border border-[#EAEAEA] bg-[#F5F5F5]/65 dark:border-[#262626] dark:bg-[#141414]"
          >
            <motion.div
              style={{ y: shouldReduceMotion ? 0 : coverParallaxY }}
              className="aspect-video max-h-[560px] w-full"
            >
              <ProjectPreviewArtwork
                project={project}
                priority
                sizes="(min-width: 1024px) 1080px, 100vw"
              />
            </motion.div>
          </motion.div>
        </section>

        {/* B. Overview */}
        <section className="border-t border-[#EAEAEA] bg-[#F5F5F5]/45 py-16 dark:border-[#262626] dark:bg-[#111111]/70 sm:py-20">
          <div className="mx-auto max-w-6xl px-6 sm:px-8">
            <SectionHeader
              index="01"
              eyebrow="OVERVIEW"
              title="Context &amp; Solution"
            />

            <motion.div
              variants={gridStagger}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              className="grid grid-cols-1 gap-6 md:grid-cols-3"
            >
              {[
                { label: "WHAT IT IS", body: project.overview.whatItIs },
                { label: "PROBLEM ADDRESSED", body: project.overview.problem },
                { label: "SOLUTION PROVIDED", body: project.overview.solution },
              ].map((block) => (
                <motion.article
                  key={block.label}
                  variants={fadeUp}
                  whileHover={{ y: -3, transition: SPRING_CARD }}
                  className="rounded-3xl border border-[#EAEAEA] bg-[#FFFFFF] p-6 transition-colors hover:border-[#2563EB]/30 dark:border-[#262626] dark:bg-[#141414] dark:hover:border-[#60A5FA]/40 sm:p-7"
                >
                  <p className="font-mono text-[11px] font-medium tracking-[0.18em] text-[#2563EB] uppercase dark:text-[#60A5FA]">
                    {block.label}
                  </p>
                  <p className="mt-3.5 text-sm leading-relaxed text-[#111111]/85 dark:text-[#D4D4D8] sm:text-[15px]">
                    {block.body}
                  </p>
                </motion.article>
              ))}
            </motion.div>
          </div>
        </section>

        {/* C. Key Features */}
        <section className="border-t border-[#EAEAEA] bg-[#FFFFFF] py-16 dark:border-[#262626] dark:bg-[#0A0A0A] sm:py-20">
          <div className="mx-auto max-w-6xl px-6 sm:px-8">
            <SectionHeader
              index="02"
              eyebrow="CAPABILITIES"
              title="Key Features"
            />

            <motion.div
              variants={gridStagger}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.15 }}
              className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3"
            >
              {project.features.map((feature) => {
                const Icon = FEATURE_ICONS[feature.icon]
                return (
                  <motion.article
                    key={feature.title}
                    variants={fadeUp}
                    whileHover={{ y: -3, transition: SPRING_CARD }}
                    className="group rounded-2xl border border-[#EAEAEA] bg-[#FFFFFF] p-6 transition-colors hover:border-[#2563EB]/35 hover:shadow-[0_10px_28px_rgba(17,17,17,0.045)] dark:border-[#262626] dark:bg-[#141414] dark:hover:border-[#60A5FA]/40 dark:hover:shadow-[0_10px_28px_rgba(0,0,0,0.45)]"
                  >
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#EAEAEA] bg-[#F5F5F5] text-[#111111] transition-colors group-hover:border-[#2563EB]/25 group-hover:bg-[#2563EB]/[0.06] group-hover:text-[#2563EB] dark:border-[#262626] dark:bg-[#1C1C1C] dark:text-[#F5F5F5] dark:group-hover:border-[#60A5FA]/30 dark:group-hover:bg-[#2563EB]/15 dark:group-hover:text-[#60A5FA]">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <h3 className="mt-4 text-base font-semibold tracking-[-0.015em] text-[#111111] dark:text-[#FFFFFF]">
                      {feature.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#777777] dark:text-[#A1A1AA]">
                      {feature.description}
                    </p>
                  </motion.article>
                )
              })}
            </motion.div>
          </div>
        </section>

        {/* D. Technology Stack */}
        <section className="border-t border-[#EAEAEA] bg-[#F5F5F5]/45 py-16 dark:border-[#262626] dark:bg-[#111111]/70 sm:py-20">
          <div className="mx-auto max-w-6xl px-6 sm:px-8">
            <SectionHeader
              index="03"
              eyebrow="TECH STACK"
              title="Technologies Used"
            />

            <motion.div
              variants={gridStagger}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5"
            >
              {project.technologies.map((tech) => (
                <motion.div
                  key={tech.id}
                  variants={fadeUp}
                  whileHover={{ y: -3, transition: SPRING_CARD }}
                  style={{ backgroundColor: tech.tintBg }}
                  className="group flex items-center gap-3.5 rounded-2xl border border-[#EAEAEA] bg-[#FFFFFF] p-4 transition-colors hover:border-[#111111]/25 dark:border-[#262626] dark:hover:border-white/25"
                >
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#111111]/[0.07] bg-[#FFFFFF] transition-transform duration-300 group-hover:scale-110 dark:border-white/[0.1] dark:bg-[#141414]">
                    <TechIcon id={tech.id} className="h-5 w-5" />
                  </div>
                  <span className="text-sm font-semibold text-[#111111] dark:text-[#FFFFFF]">
                    {tech.name}
                  </span>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>

        {/* E. Project Architecture */}
        <section className="border-t border-[#EAEAEA] bg-[#FFFFFF] py-16 dark:border-[#262626] dark:bg-[#0A0A0A] sm:py-20">
          <div className="mx-auto max-w-6xl px-6 sm:px-8">
            <SectionHeader
              index="04"
              eyebrow="SYSTEM FLOW"
              title="Project Architecture"
              description="High-level flow across the confirmed layers of this application."
            />

            <motion.div
              variants={gridStagger}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              className="grid grid-cols-1 items-stretch gap-4 md:grid-cols-3"
            >
              {project.architecture.map((step, idx) => (
                <motion.div
                  key={step.layer}
                  variants={fadeUp}
                  whileHover={{ y: -3, transition: SPRING_CARD }}
                  className="relative flex flex-col justify-between rounded-3xl border border-[#EAEAEA] bg-[#FFFFFF] p-6 transition-colors hover:border-[#2563EB]/30 dark:border-[#262626] dark:bg-[#141414] dark:hover:border-[#60A5FA]/40"
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <span
                        style={{ color: step.accentColor }}
                        className="font-mono text-[11px] font-semibold tracking-[0.16em] uppercase"
                      >
                        {step.layer}
                      </span>
                      <span className="font-mono text-xs text-[#777777] dark:text-[#A1A1AA]">
                        0{idx + 1}
                      </span>
                    </div>
                    <h3 className="mt-3 text-lg font-semibold tracking-[-0.02em] text-[#111111] dark:text-[#FFFFFF]">
                      {step.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#777777] dark:text-[#A1A1AA]">
                      {step.detail}
                    </p>
                  </div>

                  <div
                    aria-hidden="true"
                    style={{ backgroundColor: step.accentColor }}
                    className="mt-5 h-0.5 w-10 rounded-full opacity-50 dark:opacity-75"
                  />
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>

        {/* F. Challenges & Learning (Editable Placeholder Sections) */}
        <section className="border-t border-[#EAEAEA] bg-[#F5F5F5]/45 py-16 dark:border-[#262626] dark:bg-[#111111]/70 sm:py-20">
          <div className="mx-auto max-w-6xl px-6 sm:px-8">
            <SectionHeader
              index="05"
              eyebrow="REFLECTION"
              title="Challenges &amp; Learning"
              description="Structured notes ready for your project-specific engineering reflections."
            />

            <motion.div
              variants={gridStagger}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              className="grid grid-cols-1 gap-6 md:grid-cols-3"
            >
              {[
                {
                  title: "Technical Challenges",
                  content: project.challenges.technicalChallenges,
                },
                {
                  title: "Implementation Decisions",
                  content: project.challenges.implementationDecisions,
                },
                {
                  title: "Lessons Learned",
                  content: project.challenges.lessonsLearned,
                },
              ].map((note) => (
                <motion.article
                  key={note.title}
                  variants={fadeUp}
                  className="rounded-3xl border border-dashed border-[#111111]/15 bg-[#FFFFFF] p-6 dark:border-white/15 dark:bg-[#141414] sm:p-7"
                >
                  <h3 className="text-base font-semibold tracking-[-0.015em] text-[#111111] dark:text-[#FFFFFF]">
                    {note.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#777777] dark:text-[#A1A1AA]">
                    {note.content}
                  </p>
                </motion.article>
              ))}
            </motion.div>
          </div>
        </section>

        {/* G. Project Gallery */}
        <section className="border-t border-[#EAEAEA] bg-[#FFFFFF] py-16 dark:border-[#262626] dark:bg-[#0A0A0A] sm:py-20">
          <div className="mx-auto max-w-6xl px-6 sm:px-8">
            <SectionHeader
              index="06"
              eyebrow="SCREENSHOTS"
              title="Project Gallery"
            />

            <motion.div
              variants={gridStagger}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              className="grid grid-cols-1 gap-6 md:grid-cols-2"
            >
              {project.gallery.map((shot) => (
                <motion.figure
                  key={shot.id}
                  variants={fadeUp}
                  whileHover={{ y: -3, transition: SPRING_CARD }}
                  className="overflow-hidden rounded-3xl border border-[#EAEAEA] bg-[#FFFFFF] dark:border-[#262626] dark:bg-[#141414]"
                >
                  {shot.src ? (
                    <div className="relative aspect-[16/10] w-full bg-[#F5F5F5] dark:bg-[#1A1A1A]">
                      <Image
                        src={shot.src}
                        alt={shot.alt ?? shot.label}
                        fill
                        sizes="(min-width: 768px) 520px, 100vw"
                        className="object-cover"
                      />
                    </div>
                  ) : (
                    <div className="flex aspect-[16/10] w-full flex-col items-center justify-center bg-[#F5F5F5]/75 p-6 text-center dark:bg-[#1A1A1A]">
                      <div className="flex h-11 w-11 items-center justify-center rounded-2xl border border-[#EAEAEA] bg-[#FFFFFF] text-[#777777] dark:border-[#262626] dark:bg-[#141414] dark:text-[#A1A1AA]">
                        <ImageIcon className="h-5 w-5" aria-hidden="true" />
                      </div>
                      <p className="mt-3 text-sm font-medium text-[#111111] dark:text-[#FFFFFF]">
                        {shot.label}
                      </p>
                      <p className="mt-1 max-w-xs text-xs text-[#777777] dark:text-[#A1A1AA]">
                        {shot.caption}
                      </p>
                    </div>
                  )}

                  <figcaption className="flex items-center justify-between border-t border-[#EAEAEA] px-5 py-3.5 text-xs text-[#777777] dark:border-[#262626] dark:text-[#A1A1AA]">
                    <span className="font-medium text-[#111111] dark:text-[#FFFFFF]">
                      {shot.label}
                    </span>
                    <span className="font-mono text-[11px]">
                      {shot.src ? "CAPTURED" : "PLACEHOLDER"}
                    </span>
                  </figcaption>
                </motion.figure>
              ))}
            </motion.div>
          </div>
        </section>

        {/* H. Previous / All / Next Navigation */}
        <section className="border-t border-[#EAEAEA] bg-[#F5F5F5]/45 py-12 dark:border-[#262626] dark:bg-[#111111]/70 sm:py-16">
          <div className="mx-auto max-w-6xl px-6 sm:px-8">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
              <motion.div whileHover={{ x: shouldReduceMotion ? 0 : -3 }} transition={SPRING_CARD}>
                <Link
                  href={`/projects/${previousProject.slug}`}
                  className="flex h-full flex-col justify-between rounded-2xl border border-[#EAEAEA] bg-[#FFFFFF] p-5 transition-colors hover:border-[#2563EB]/35 dark:border-[#262626] dark:bg-[#141414] dark:hover:border-[#60A5FA]/40"
                >
                  <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-[#777777] uppercase dark:text-[#A1A1AA]">
                    <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Previous Project</span>
                  </span>
                  <span className="mt-2 text-sm font-semibold text-[#111111] dark:text-[#FFFFFF] sm:text-base">
                    {previousProject.title}
                  </span>
                </Link>
              </motion.div>

              <motion.div whileHover={{ y: shouldReduceMotion ? 0 : -2 }} transition={SPRING_CARD}>
                <Link
                  href="/projects"
                  className="flex h-full flex-col items-center justify-center rounded-2xl border border-[#EAEAEA] bg-[#FFFFFF] p-5 text-center transition-colors hover:border-[#111111]/25 dark:border-[#262626] dark:bg-[#141414] dark:hover:border-white/25"
                >
                  <span className="font-mono text-[11px] text-[#2563EB] uppercase dark:text-[#60A5FA]">
                    Index
                  </span>
                  <span className="mt-1.5 text-sm font-semibold text-[#111111] dark:text-[#FFFFFF]">
                    Back to All Projects
                  </span>
                </Link>
              </motion.div>

              <motion.div whileHover={{ x: shouldReduceMotion ? 0 : 3 }} transition={SPRING_CARD}>
                <Link
                  href={`/projects/${nextProject.slug}`}
                  className="flex h-full flex-col items-end justify-between rounded-2xl border border-[#EAEAEA] bg-[#FFFFFF] p-5 text-right transition-colors hover:border-[#2563EB]/35 dark:border-[#262626] dark:bg-[#141414] dark:hover:border-[#60A5FA]/40"
                >
                  <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-[#777777] uppercase dark:text-[#A1A1AA]">
                    <span>Next Project</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                  <span className="mt-2 text-sm font-semibold text-[#111111] dark:text-[#FFFFFF] sm:text-base">
                    {nextProject.title}
                  </span>
                </Link>
              </motion.div>
            </div>
          </div>
        </section>
      </div>
    </PageTransition>
  )
}
