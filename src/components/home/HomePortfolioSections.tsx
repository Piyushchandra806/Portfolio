"use client"

import { useEffect, useRef } from "react"
import dynamic from "next/dynamic"
import Link from "next/link"
import { gsap } from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { motion, stagger, useReducedMotion, type Variants } from "motion/react"
import {
  ArrowRight,
  ArrowUpRight,
  Award,
  BadgeCheck,
  Github,
  GraduationCap,
  Linkedin,
  Mail,
  MessageSquareQuote,
  Phone,
  Trophy,
} from "lucide-react"
import {
  ACHIEVEMENTS_DATA,
  CERTIFICATIONS_DATA,
  DSA_TRAINING,
  EDUCATION_RECORDS,
  EXPERIENCE_ENTRIES,
} from "@/config/portfolio-data"
import { SITE_CONFIG } from "@/config/site"
import { ParallaxLayer } from "@/components/ParallaxLayer"
import { FocusParagraph } from "@/components/FocusParagraph"
import SplitText from "@/components/SplitText"
import { SectionHeader } from "@/components/SectionHeader"
import { WhatsAppIcon } from "@/components/WhatsAppIcon"

gsap.registerPlugin(ScrollTrigger)
import { ContactFormCard } from "@/components/contact/ContactFormCard"
import { HorizontalSkillsSection } from "@/components/home/HorizontalSkillsSection"
import { StickyProjectsSection } from "@/components/home/StickyProjectsSection"

const Lanyard = dynamic(() => import("@/components/Lanyard"), {
  ssr: false,
  loading: () => (
    <div
      aria-hidden="true"
      className="h-full w-full rounded-3xl border border-[#EAEAEA]/60 bg-[#F5F5F5]/40 dark:border-[#262626]/60 dark:bg-[#141414]/40"
    />
  ),
})

const SPRING_CARD = {
  type: "spring",
  stiffness: 320,
  damping: 26,
} as const

const ACHIEVEMENT_ICONS = {
  trophy: Trophy,
  award: Award,
  message: MessageSquareQuote,
} as const

export function HomePortfolioSections() {
  const shouldReduceMotion = useReducedMotion()
  const experienceRef = useRef<HTMLElement | null>(null)
  const projectsRef = useRef<HTMLElement | null>(null)
  const achievementsRef = useRef<HTMLElement | null>(null)
  const contactRef = useRef<HTMLElement | null>(null)

  useEffect(() => {
    const pairs: Array<[HTMLElement, HTMLElement]> = []
    if (experienceRef.current && projectsRef.current) {
      pairs.push([experienceRef.current, projectsRef.current])
    }
    if (achievementsRef.current && contactRef.current) {
      pairs.push([achievementsRef.current, contactRef.current])
    }
    if (pairs.length === 0) return

    const mm = gsap.matchMedia()
    let rafId = 0

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const cleanups: Array<() => void> = []

      pairs.forEach(([prevEl, nextEl]) => {
        gsap.set(prevEl, {
          filter: "blur(0px)",
          opacity: 1,
          scale: 1,
          willChange: "transform, opacity, filter",
        })

        const pinTrigger = ScrollTrigger.create({
          trigger: prevEl,
          start: () =>
            prevEl.offsetHeight <= window.innerHeight
              ? "top top"
              : "bottom bottom",
          endTrigger: nextEl,
          end: "top top",
          pin: true,
          pinSpacing: false,
          anticipatePin: 1,
          invalidateOnRefresh: true,
        })

        const blurTween = gsap.fromTo(
          prevEl,
          { filter: "blur(0px)", opacity: 1, scale: 1 },
          {
            filter: "blur(5px)",
            opacity: 0.78,
            scale: 0.985,
            ease: "none",
            scrollTrigger: {
              trigger: nextEl,
              start: "top bottom",
              end: "top top",
              scrub: 0.6,
              invalidateOnRefresh: true,
            },
          },
        )

        cleanups.push(() => {
          pinTrigger.kill()
          blurTween.scrollTrigger?.kill()
          blurTween.kill()
          gsap.set(prevEl, {
            clearProps: "transform,opacity,filter,scale,willChange",
          })
        })
      })

      ScrollTrigger.sort()

      return () => {
        cleanups.forEach((fn) => fn())
      }
    })

    const ro = new ResizeObserver(() => {
      cancelAnimationFrame(rafId)
      rafId = requestAnimationFrame(() => {
        ScrollTrigger.refresh()
      })
    })
    pairs.forEach(([prevEl, nextEl]) => {
      ro.observe(prevEl)
      ro.observe(nextEl)
    })

    return () => {
      cancelAnimationFrame(rafId)
      ro.disconnect()
      mm.revert()
    }
  }, [])

  const gridStagger: Variants = {
    hidden: {},
    visible: {
      transition: {
        delayChildren: stagger(shouldReduceMotion ? 0 : 0.05),
      },
    },
  }

  const fadeUp: Variants = {
    hidden: shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 18 },
    visible: shouldReduceMotion
      ? { opacity: 1, transition: { duration: 0.2 } }
      : {
          opacity: 1,
          y: 0,
          transition: { type: "spring", stiffness: 240, damping: 26 },
        },
  }

  const contactCards = [
    {
      id: "call",
      title: "Call Me",
      value: SITE_CONFIG.contact.phoneDisplay,
      subtitle: "Direct mobile line (+91)",
      href: SITE_CONFIG.contact.phoneHref,
      icon: Phone,
      external: false,
      accentClass:
        "bg-[#2563EB]/10 text-[#2563EB] dark:bg-[#2563EB]/20 dark:text-[#60A5FA]",
    },
    {
      id: "whatsapp",
      title: "WhatsApp",
      value: SITE_CONFIG.contact.whatsappDisplay,
      subtitle: "Quick messaging (+91)",
      href: SITE_CONFIG.contact.whatsappHref,
      icon: WhatsAppIcon,
      external: true,
      accentClass:
        "bg-[#25D366]/14 text-[#16A34A] dark:bg-[#25D366]/20 dark:text-[#4ADE80]",
    },
    {
      id: "email",
      title: "Email",
      value: SITE_CONFIG.contact.email,
      subtitle: "Opens email client",
      href: SITE_CONFIG.contact.emailHref,
      icon: Mail,
      external: false,
      accentClass:
        "bg-[#111111]/[0.06] text-[#111111] dark:bg-white/10 dark:text-[#FFFFFF]",
    },
  ]

  return (
    <>
      {/* 2. ABOUT ME (Two-Column Editorial Reveal + Interactive 3D Lanyard) */}
      <section
        id="about"
        aria-label="About Me"
        className="scroll-mt-24 border-t border-[#EAEAEA] bg-[#FFFFFF] py-20 transition-colors duration-300 dark:border-[#262626] dark:bg-[#0A0A0A] sm:py-24 lg:py-28"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-8">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Left Column: About Heading, Introduction & CTA */}
            <div className="text-center lg:col-span-7 lg:text-left">
              <motion.div
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.2 }}
                className="flex items-center justify-center gap-3 font-mono text-xs tracking-[0.2em] text-[#777777] uppercase dark:text-[#A1A1AA] lg:justify-start"
              >
                <span className="text-[#2563EB] dark:text-[#60A5FA]">01</span>
                <span aria-hidden="true" className="h-px w-6 bg-[#EAEAEA] dark:bg-[#262626]" />
                <span>PERSONAL INTRODUCTION</span>
              </motion.div>

              <div className="mt-4 flex justify-center lg:justify-start">
                <SplitText
                  tag="h2"
                  text="ABOUT ME"
                  className="w-full text-[clamp(3.25rem,11vw,6.85rem)] font-black leading-[0.94] tracking-[-0.045em] text-[#111111] dark:text-[#FFFFFF]"
                  effect="rise"
                  splitType="chars"
                  delay={45}
                  duration={1.1}
                  staggerFrom="center"
                  trigger="view"
                  hoverEffect="lift"
                  threshold={0.1}
                  rootMargin="-80px"
                  textAlign="left"
                />
              </div>

              <motion.div
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.2 }}
                transition={{ delay: shouldReduceMotion ? 0 : 0.14 }}
              >
                <FocusParagraph
                  sentences={[
                    "I'm Piyush Chandra, a curious and creative individual who enjoys exploring new ideas, learning, and turning imagination into meaningful experiences.",
                    "I believe in continuous growth and creating things that make a difference.",
                  ]}
                  className="mx-auto mt-6 max-w-2xl text-center text-[clamp(1.08rem,2vw,1.42rem)] font-normal leading-[1.7] tracking-[-0.015em] text-[#333333] dark:text-[#D4D4D8] sm:mt-8 lg:mx-0 lg:text-left"
                />
              </motion.div>

              <motion.div
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.2 }}
                transition={{ delay: shouldReduceMotion ? 0 : 0.24 }}
                className="mt-8 flex justify-center sm:mt-10 lg:justify-start"
              >
                <Link
                  href="/about"
                  className="group inline-flex items-center gap-2 text-xs font-medium tracking-wide text-[#2563EB] transition-colors hover:text-[#111111] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#2563EB] dark:text-[#60A5FA] dark:hover:text-[#FFFFFF]"
                >
                  <span>Read Full Story</span>
                  <ArrowRight
                    className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </Link>
              </motion.div>
            </div>

            {/* Right Column: Interactive 3D Lanyard Badge */}
            <motion.div
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.15 }}
              transition={{ delay: shouldReduceMotion ? 0 : 0.18 }}
              className="lg:col-span-5"
            >
              <div className="relative h-[440px] w-full sm:h-[520px] lg:h-[600px]">
                <Lanyard
                  frontImage="/card-front.png"
                  backImage="/card-back.png"
                  strapImage="/band.png"
                />
              </div>
              <p className="mt-2 text-center font-mono text-[11px] tracking-wider text-[#777777] dark:text-[#A1A1AA]">
                DRAG OR CLICK CARD TO FLIP
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 3. SKILLS & TECHNOLOGIES (Pinned Horizontal Scroll) */}
      <HorizontalSkillsSection />

      {/* 4. EXPERIENCE & EDUCATION TIMELINE */}
      <section
        ref={experienceRef}
        id="experience"
        aria-label="Experience and Education"
        className="relative z-10 scroll-mt-24 border-t border-[#EAEAEA] bg-[#F5F5F5]/45 py-16 transition-colors duration-300 dark:border-[#262626] dark:bg-[#111111]/65 sm:py-24"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <SectionHeader
              index="03"
              eyebrow="BACKGROUND"
              title="Experience & Education"
              description="Academic foundation, technical training, and verified software development practice."
            />
            <Link
              href="/experience"
              className="group mb-10 inline-flex shrink-0 items-center gap-1.5 text-xs font-medium text-[#2563EB] transition-colors hover:text-[#111111] dark:text-[#60A5FA] dark:hover:text-[#FFFFFF]"
            >
              <span>Full Experience Timeline</span>
              <ArrowRight
                className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </Link>
          </div>

          <ParallaxLayer distance={14}>
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10">
              {/* Education Column */}
              <div className="min-w-0 space-y-4 lg:col-span-6">
                <p className="font-mono text-xs font-medium tracking-[0.18em] text-[#2563EB] uppercase dark:text-[#60A5FA]">
                  EDUCATION
                </p>
                <div className="relative space-y-4 pl-6">
                  <div
                    aria-hidden="true"
                    className="absolute top-2 bottom-2 left-[7px] w-px bg-[#EAEAEA] dark:bg-[#262626]"
                  />
                  {EDUCATION_RECORDS.map((edu, idx) => (
                    <motion.article
                      key={`${edu.institution}-${edu.period}`}
                      variants={fadeUp}
                      initial="hidden"
                      whileInView="visible"
                      viewport={{ once: true, amount: 0.2 }}
                      transition={{ delay: shouldReduceMotion ? 0 : idx * 0.05 }}
                      className="group relative rounded-2xl border border-[#EAEAEA] bg-[#FFFFFF] p-5 transition-colors hover:border-[#2563EB]/35 dark:border-[#262626] dark:bg-[#141414] dark:hover:border-[#60A5FA]/40"
                    >
                      <span
                        aria-hidden="true"
                        className="absolute top-6 -left-6 flex h-4 w-4 items-center justify-center rounded-full border border-[#EAEAEA] bg-[#FFFFFF] dark:border-[#262626] dark:bg-[#0A0A0A]"
                      >
                        <span className="h-1.5 w-1.5 rounded-full bg-[#2563EB] dark:bg-[#60A5FA]" />
                      </span>
                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <h3 className="inline-flex items-center gap-2 text-sm font-semibold text-[#111111] dark:text-[#FFFFFF] sm:text-base">
                          <GraduationCap className="h-4 w-4 text-[#2563EB] dark:text-[#60A5FA]" aria-hidden="true" />
                          <span>{edu.institution}</span>
                        </h3>
                        <span className="font-mono text-[11px] text-[#777777] dark:text-[#A1A1AA]">
                          {edu.period}
                        </span>
                      </div>
                      <p className="mt-1.5 text-xs font-medium text-[#111111]/85 dark:text-[#E4E4E7] sm:text-sm">
                        {edu.credential}
                      </p>
                      <p className="mt-1 text-xs text-[#777777] dark:text-[#A1A1AA]">
                        {edu.location}
                      </p>
                    </motion.article>
                  ))}
                </div>
              </div>

              {/* Experience & Training Column */}
              <div className="min-w-0 space-y-4 lg:col-span-6">
                <p className="font-mono text-xs font-medium tracking-[0.18em] text-[#2563EB] uppercase dark:text-[#60A5FA]">
                  EXPERIENCE &amp; TRAINING
                </p>
                <div className="relative space-y-4 pl-6">
                  <div
                    aria-hidden="true"
                    className="absolute top-2 bottom-2 left-[7px] w-px bg-[#EAEAEA] dark:bg-[#262626]"
                  />

                  <motion.article
                    variants={fadeUp}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.2 }}
                    className="relative rounded-2xl border border-[#EAEAEA] bg-[#FFFFFF] p-5 transition-colors hover:border-[#2563EB]/35 dark:border-[#262626] dark:bg-[#141414] dark:hover:border-[#60A5FA]/40"
                  >
                    <span
                      aria-hidden="true"
                      className="absolute top-6 -left-6 flex h-4 w-4 items-center justify-center rounded-full border border-[#EAEAEA] bg-[#FFFFFF] dark:border-[#262626] dark:bg-[#0A0A0A]"
                    >
                      <span className="h-1.5 w-1.5 rounded-full bg-[#2563EB] dark:bg-[#60A5FA]" />
                    </span>
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <span className="font-mono text-[11px] text-[#2563EB] uppercase dark:text-[#60A5FA]">
                        Technical Training
                      </span>
                      <span className="font-mono text-[11px] text-[#777777] dark:text-[#A1A1AA]">
                        {DSA_TRAINING.period}
                      </span>
                    </div>
                    <h3 className="mt-1.5 text-sm font-semibold text-[#111111] dark:text-[#FFFFFF] sm:text-base">
                      {DSA_TRAINING.title}
                    </h3>
                    <p className="mt-0.5 text-xs text-[#777777] dark:text-[#A1A1AA]">
                      {DSA_TRAINING.provider}
                    </p>
                    <p className="mt-2 text-xs leading-relaxed text-[#777777] dark:text-[#A1A1AA]">
                      {DSA_TRAINING.summary}
                    </p>
                  </motion.article>

                  {EXPERIENCE_ENTRIES.map((entry, idx) => (
                    <motion.article
                      key={entry.id}
                      variants={fadeUp}
                      initial="hidden"
                      whileInView="visible"
                      viewport={{ once: true, amount: 0.2 }}
                      transition={{ delay: shouldReduceMotion ? 0 : (idx + 1) * 0.05 }}
                      className="relative rounded-2xl border border-[#EAEAEA] bg-[#FFFFFF] p-5 transition-colors hover:border-[#2563EB]/35 dark:border-[#262626] dark:bg-[#141414] dark:hover:border-[#60A5FA]/40"
                    >
                      <span
                        aria-hidden="true"
                        className="absolute top-6 -left-6 flex h-4 w-4 items-center justify-center rounded-full border border-[#EAEAEA] bg-[#FFFFFF] dark:border-[#262626] dark:bg-[#0A0A0A]"
                      >
                        <span className="h-1.5 w-1.5 rounded-full bg-[#111111]/40 dark:bg-white/40" />
                      </span>
                      <span className="font-mono text-[11px] text-[#2563EB] uppercase dark:text-[#60A5FA]">
                        {entry.category}
                      </span>
                      <h3 className="mt-1.5 text-sm font-semibold text-[#111111] dark:text-[#FFFFFF] sm:text-base">
                        {entry.title}
                      </h3>
                      <p className="mt-0.5 text-xs text-[#777777] dark:text-[#A1A1AA]">
                        {entry.context}
                      </p>
                      <p className="mt-2 text-xs leading-relaxed text-[#777777] dark:text-[#A1A1AA]">
                        {entry.summary}
                      </p>
                    </motion.article>
                  ))}
                </div>
              </div>
            </div>
          </ParallaxLayer>
        </div>
      </section>

      {/* 5. PROJECTS (GSAP Sticky Stacking Sections with Blur Transition) */}
      <StickyProjectsSection sectionRef={projectsRef} />

      {/* 6. ACHIEVEMENTS & CERTIFICATIONS */}
      <section
        ref={achievementsRef}
        id="achievements"
        aria-label="Achievements and Certifications"
        className="relative z-10 scroll-mt-24 border-t border-[#EAEAEA] bg-[#F5F5F5]/45 py-16 transition-colors duration-300 dark:border-[#262626] dark:bg-[#111111]/65 sm:py-24"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-8">
          <SectionHeader
            index="05"
            eyebrow="RECOGNITION & CREDENTIALS"
            title="Achievements & Certifications"
            description="Verified athletics recognition, communication credentials, and technical certifications."
          />

          <motion.div
            variants={gridStagger}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.15 }}
            className="grid grid-cols-1 gap-6 md:grid-cols-3"
          >
            {ACHIEVEMENTS_DATA.map((item) => {
              const Icon = ACHIEVEMENT_ICONS[item.icon]
              return (
                <motion.article
                  key={item.id}
                  variants={fadeUp}
                  whileHover={{ y: -4, transition: SPRING_CARD }}
                  className="group rounded-3xl border border-[#EAEAEA] bg-[#FFFFFF] p-6 transition-colors hover:border-[#2563EB]/35 hover:shadow-[0_12px_32px_rgba(17,17,17,0.05)] dark:border-[#262626] dark:bg-[#141414] dark:hover:border-[#60A5FA]/40"
                >
                  <div className="flex h-11 w-11 items-center justify-center rounded-2xl border border-[#EAEAEA] bg-[#F5F5F5] text-[#2563EB] dark:border-[#262626] dark:bg-[#1C1C1C] dark:text-[#60A5FA]">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <p className="mt-4 font-mono text-[11px] tracking-[0.16em] text-[#2563EB] uppercase dark:text-[#60A5FA]">
                    {item.category}
                  </p>
                  <h3 className="mt-1.5 text-lg font-semibold tracking-[-0.02em] text-[#111111] dark:text-[#FFFFFF]">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#777777] dark:text-[#A1A1AA]">
                    {item.description}
                  </p>
                </motion.article>
              )
            })}
          </motion.div>

          {/* Verified Certifications Strip */}
          <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {CERTIFICATIONS_DATA.map((cert) => (
              <motion.div
                key={cert.title}
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.2 }}
                className="flex flex-col justify-between rounded-2xl border border-[#EAEAEA] bg-[#FFFFFF] p-4 dark:border-[#262626] dark:bg-[#141414]"
              >
                <div className="flex items-start gap-2.5">
                  <BadgeCheck
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#2563EB] dark:text-[#60A5FA]"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="text-xs font-semibold leading-snug text-[#111111] dark:text-[#F5F5F5]">
                      {cert.title}
                    </p>
                    <p className="mt-1 text-[11px] text-[#777777] dark:text-[#A1A1AA]">
                      {cert.issuer}
                    </p>
                  </div>
                </div>
                {cert.period && (
                  <p className="mt-3 font-mono text-[10px] text-[#777777] dark:text-[#A1A1AA]">
                    {cert.period}
                  </p>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. CONTACT SECTION */}
      <section
        ref={contactRef}
        id="contact"
        aria-label="Contact"
        className="relative z-20 scroll-mt-24 border-t border-[#EAEAEA] bg-[#FFFFFF] py-16 shadow-[0_-24px_64px_rgba(17,17,17,0.1)] transition-colors duration-300 dark:border-[#262626] dark:bg-[#0A0A0A] dark:shadow-[0_-24px_64px_rgba(0,0,0,0.6)] sm:py-24"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <SectionHeader
              index="06"
              eyebrow="GET IN TOUCH"
              title="Let's Build Something Great Together."
              description="Have an interesting project, collaboration opportunity or just want to connect? I'd love to hear from you."
            />
            <Link
              href="/contact"
              className="group mb-10 inline-flex shrink-0 items-center gap-1.5 text-xs font-medium text-[#2563EB] transition-colors hover:text-[#111111] dark:text-[#60A5FA] dark:hover:text-[#FFFFFF]"
            >
              <span>Open Dedicated Contact Page</span>
              <ArrowRight
                className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-12">
            <div className="w-full min-w-0 space-y-4 lg:col-span-5">
              {/* Availability Card */}
              <div className="rounded-2xl border border-[#EAEAEA] bg-[#F5F5F5]/65 p-5 dark:border-[#262626] dark:bg-[#141414]">
                <div className="inline-flex items-center gap-2 rounded-full border border-emerald-500/25 bg-emerald-500/10 px-3 py-1 text-[11px] font-medium text-emerald-700 dark:text-emerald-400">
                  <span className="h-2 w-2 rounded-full bg-emerald-500" />
                  <span>{SITE_CONFIG.contact.availabilityTitle}</span>
                </div>
                <p className="mt-3 text-xs leading-relaxed text-[#777777] dark:text-[#A1A1AA]">
                  {SITE_CONFIG.contact.availabilitySummary}
                </p>
              </div>

              {contactCards.map((card) => {
                const Icon = card.icon
                return (
                  <motion.a
                    key={card.id}
                    whileHover={shouldReduceMotion ? undefined : { y: -2, x: 2 }}
                    transition={SPRING_CARD}
                    href={card.href}
                    target={card.external ? "_blank" : undefined}
                    rel={card.external ? "noopener noreferrer" : undefined}
                    className="group flex w-full min-w-0 items-center justify-between gap-3 rounded-2xl border border-[#EAEAEA] bg-[#FFFFFF] p-4 transition-colors hover:border-[#2563EB]/35 dark:border-[#262626] dark:bg-[#141414] dark:hover:border-[#60A5FA]/40"
                  >
                    <div className="flex min-w-0 flex-1 items-center gap-3.5">
                      <span
                        className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${card.accentClass}`}
                      >
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <div className="min-w-0 flex-1">
                        <p className="text-xs text-[#777777] dark:text-[#A1A1AA]">
                          {card.title} · {card.subtitle}
                        </p>
                        <p className="mt-0.5 break-all text-sm font-semibold text-[#111111] dark:text-[#FFFFFF] sm:break-normal">
                          {card.value}
                        </p>
                      </div>
                    </div>
                    <ArrowUpRight
                      className="h-4 w-4 shrink-0 text-[#777777] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 dark:text-[#A1A1AA]"
                      aria-hidden="true"
                    />
                  </motion.a>
                )
              })}

              {/* Social Links */}
              <div className="flex flex-wrap gap-2.5 pt-1">
                {SITE_CONFIG.social.map((item) => {
                  const Icon =
                    item.id === "github"
                      ? Github
                      : item.id === "linkedin"
                        ? Linkedin
                        : Mail
                  const isExternal = item.href.startsWith("http")
                  if (!item.href) return null

                  return (
                    <a
                      key={item.id}
                      href={item.href}
                      target={isExternal ? "_blank" : undefined}
                      rel={isExternal ? "noopener noreferrer" : undefined}
                      aria-label={item.ariaLabel}
                      className="inline-flex min-h-[38px] items-center gap-2 rounded-full border border-[#EAEAEA] bg-[#F5F5F5]/75 px-3.5 py-1.5 text-xs font-medium text-[#111111] transition-colors hover:border-[#2563EB]/35 hover:text-[#2563EB] dark:border-[#262626] dark:bg-[#161616] dark:text-[#F5F5F5] dark:hover:border-[#60A5FA]/40 dark:hover:text-[#60A5FA]"
                    >
                      <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{item.name}</span>
                      <ArrowUpRight className="h-3 w-3 opacity-70" aria-hidden="true" />
                    </a>
                  )
                })}
              </div>
            </div>

            <ContactFormCard idPrefix="home-contact" className="lg:col-span-7" />
          </div>
        </div>
      </section>
    </>
  )
}
