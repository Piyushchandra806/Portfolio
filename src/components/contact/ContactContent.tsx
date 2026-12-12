"use client"

import { useRef } from "react"
import { motion, stagger, useReducedMotion, type Variants } from "motion/react"
import {
  ArrowRight,
  ArrowUpRight,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Phone,
} from "lucide-react"
import { SITE_CONFIG } from "@/config/site"
import { PageTransition } from "@/components/PageTransition"
import { ParallaxLayer } from "@/components/ParallaxLayer"
import { WhatsAppIcon } from "@/components/WhatsAppIcon"
import { ContactFormCard } from "./ContactFormCard"

const SPRING_CARD = {
  type: "spring",
  stiffness: 340,
  damping: 26,
} as const

export function ContactContent() {
  const shouldReduceMotion = useReducedMotion()
  const nameInputRef = useRef<HTMLInputElement>(null)

  const scrollToForm = () => {
    const el = document.getElementById("contact-form")
    if (el) {
      el.scrollIntoView({
        behavior: shouldReduceMotion ? "auto" : "smooth",
        block: "start",
      })
      setTimeout(() => {
        nameInputRef.current?.focus({ preventScroll: true })
      }, 350)
    }
  }

  const headerVariants: Variants = {
    hidden: {},
    visible: {
      transition: {
        delayChildren: stagger(shouldReduceMotion ? 0 : 0.06, {
          startDelay: shouldReduceMotion ? 0 : 0.04,
        }),
      },
    },
  }

  const itemVariants: Variants = {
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
        delayChildren: stagger(shouldReduceMotion ? 0 : 0.07),
      },
    },
  }

  const contactCards = [
    {
      id: "call",
      title: "Call Me",
      value: SITE_CONFIG.contact.phoneDisplay,
      subtitle: "Direct mobile line (+91)",
      href: SITE_CONFIG.contact.phoneHref,
      actionLabel: "Open dialer",
      icon: Phone,
      external: false,
      accentClass:
        "bg-[#2563EB]/10 text-[#2563EB] dark:bg-[#2563EB]/20 dark:text-[#60A5FA]",
      hoverBorderClass: "hover:border-[#2563EB]/40 dark:hover:border-[#60A5FA]/40",
    },
    {
      id: "whatsapp",
      title: "WhatsApp",
      value: SITE_CONFIG.contact.whatsappDisplay,
      subtitle: "Quick messaging (+91)",
      href: SITE_CONFIG.contact.whatsappHref,
      actionLabel: "Start chat",
      icon: WhatsAppIcon,
      external: true,
      accentClass:
        "bg-[#25D366]/14 text-[#16A34A] dark:bg-[#25D366]/20 dark:text-[#4ADE80]",
      hoverBorderClass: "hover:border-[#25D366]/45 dark:hover:border-[#4ADE80]/45",
    },
    {
      id: "email",
      title: "Email",
      value: SITE_CONFIG.contact.email,
      subtitle: "Opens your email client",
      href: SITE_CONFIG.contact.emailHref,
      actionLabel: "Compose email",
      icon: Mail,
      external: false,
      accentClass:
        "bg-[#111111]/[0.06] text-[#111111] dark:bg-white/10 dark:text-[#FFFFFF]",
      hoverBorderClass: "hover:border-[#111111]/30 dark:hover:border-white/30",
    },
  ]

  return (
    <PageTransition>
      <div className="overflow-x-clip bg-[#FFFFFF] transition-colors duration-300 dark:bg-[#0A0A0A]">
        {/* Hero Section (2-Column Editorial Composition) */}
        <section className="mx-auto max-w-6xl px-4 pt-10 pb-12 sm:px-8 sm:pt-16 sm:pb-16">
          <motion.div
            variants={headerVariants}
            initial="hidden"
            animate="visible"
            className="grid grid-cols-1 items-end gap-8 lg:grid-cols-12 lg:gap-12"
          >
            <div className="min-w-0 lg:col-span-7">
              <motion.p
                variants={itemVariants}
                className="font-mono text-xs font-medium tracking-[0.22em] text-[#2563EB] uppercase dark:text-[#60A5FA]"
              >
                GET IN TOUCH
              </motion.p>

              <motion.h1
                variants={itemVariants}
                className="mt-3 text-4xl font-semibold tracking-[-0.035em] text-[#111111] leading-[1.06] dark:text-[#FFFFFF] sm:text-5xl"
              >
                Let&apos;s Build Something Great Together.
              </motion.h1>

              <motion.p
                variants={itemVariants}
                className="mt-4 max-w-xl text-sm leading-relaxed text-[#777777] dark:text-[#A1A1AA] sm:text-[15px]"
              >
                Have an interesting project, collaboration opportunity or just
                want to connect? I&apos;d love to hear from you.
              </motion.p>

              <motion.div
                variants={itemVariants}
                className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center"
              >
                <motion.button
                  type="button"
                  onClick={scrollToForm}
                  whileHover={shouldReduceMotion ? undefined : { y: -2, scale: 1.015 }}
                  whileTap={{ scale: 0.98 }}
                  transition={SPRING_CARD}
                  className="group inline-flex min-h-[44px] cursor-pointer items-center justify-center gap-2 rounded-full bg-[#111111] px-5 py-2.5 text-sm font-medium text-white shadow-[0_6px_20px_rgba(17,17,17,0.12)] transition-colors hover:bg-[#2563EB] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB] dark:bg-[#FFFFFF] dark:text-[#111111] dark:hover:bg-[#2563EB] dark:hover:text-white"
                >
                  <span>Let&apos;s Talk</span>
                  <ArrowRight
                    className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </motion.button>

                <motion.a
                  href={SITE_CONFIG.contact.emailHref}
                  whileHover={shouldReduceMotion ? undefined : { y: -2, scale: 1.015 }}
                  whileTap={{ scale: 0.98 }}
                  transition={SPRING_CARD}
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full border border-[#EAEAEA] bg-[#F5F5F5]/80 px-5 py-2.5 text-sm font-medium text-[#111111] transition-colors hover:border-[#111111]/25 hover:bg-[#EAEAEA] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB] dark:border-[#262626] dark:bg-[#161616] dark:text-[#F5F5F5] dark:hover:border-white/25 dark:hover:bg-[#222222]"
                >
                  <Mail className="h-4 w-4 text-[#777777] dark:text-[#A1A1AA]" aria-hidden="true" />
                  <span>Send an Email</span>
                </motion.a>
              </motion.div>
            </div>

            {/* Right Column: Snapshot Card */}
            <ParallaxLayer distance={14} className="w-full min-w-0 lg:col-span-5">
              <motion.aside
                variants={itemVariants}
                className="w-full min-w-0 rounded-3xl border border-[#EAEAEA] bg-[#F5F5F5]/60 p-5 dark:border-[#262626] dark:bg-[#141414] sm:p-6"
              >
                <div className="flex items-center justify-between gap-3 border-b border-[#EAEAEA] pb-4 dark:border-[#262626]">
                  <div>
                    <p className="font-mono text-[11px] font-medium tracking-[0.18em] text-[#2563EB] uppercase dark:text-[#60A5FA]">
                      DIRECT PROFILE
                    </p>
                    <p className="mt-1 text-base font-semibold text-[#111111] dark:text-[#FFFFFF]">
                      {SITE_CONFIG.displayName}
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-[#EAEAEA] bg-[#FFFFFF] px-3 py-1 text-xs font-medium text-[#111111] dark:border-[#262626] dark:bg-[#1A1A1A] dark:text-[#E4E4E7]">
                    <MapPin className="h-3.5 w-3.5 text-[#2563EB] dark:text-[#60A5FA]" aria-hidden="true" />
                    <span>{SITE_CONFIG.contact.location}</span>
                  </span>
                </div>

                <div className="mt-4 space-y-2.5">
                  <div className="flex items-center gap-2">
                    <span className="relative flex h-2.5 w-2.5">
                      {!shouldReduceMotion && (
                        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500 opacity-60" />
                      )}
                      <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-500" />
                    </span>
                    <span className="text-xs font-medium text-[#111111] dark:text-[#F5F5F5]">
                      Available for new opportunities
                    </span>
                  </div>
                  <p className="text-xs leading-relaxed text-[#777777] dark:text-[#A1A1AA]">
                    {SITE_CONFIG.contact.availabilitySummary}
                  </p>
                </div>
              </motion.aside>
            </ParallaxLayer>
          </motion.div>
        </section>

        {/* Two-Column Contact Cards + Working Contact Form */}
        <section
          id="contact-form"
          className="scroll-mt-24 border-t border-[#EAEAEA] bg-[#F5F5F5]/45 py-12 dark:border-[#262626] dark:bg-[#111111]/65 sm:py-20"
        >
          <div className="mx-auto grid max-w-6xl grid-cols-1 gap-8 px-4 sm:gap-10 sm:px-8 lg:grid-cols-12 lg:gap-12">
            {/* Left Column: Interactive Contact Cards & Socials */}
            <div className="w-full min-w-0 space-y-6 lg:col-span-5">
              <div>
                <p className="font-mono text-xs font-medium tracking-[0.2em] text-[#2563EB] uppercase dark:text-[#60A5FA]">
                  DIRECT CHANNELS
                </p>
                <h2 className="mt-2 text-2xl font-semibold tracking-[-0.025em] text-[#111111] dark:text-[#FFFFFF]">
                  Reach Out Directly
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-[#777777] dark:text-[#A1A1AA]">
                  Prefer a direct call, WhatsApp chat, or email? Choose whichever channel suits you best.
                </p>
              </div>

              <motion.div
                variants={cardGridVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.15 }}
                className="space-y-3.5"
              >
                {contactCards.map((card) => {
                  const Icon = card.icon
                  return (
                    <motion.a
                      key={card.id}
                      variants={itemVariants}
                      whileHover={shouldReduceMotion ? undefined : { y: -3, x: 2 }}
                      whileTap={{ scale: 0.99 }}
                      transition={SPRING_CARD}
                      href={card.href}
                      target={card.external ? "_blank" : undefined}
                      rel={card.external ? "noopener noreferrer" : undefined}
                      className={`group flex w-full min-w-0 items-center justify-between gap-3 rounded-2xl border border-[#EAEAEA] bg-[#FFFFFF] p-4 transition-all duration-200 hover:shadow-[0_12px_30px_rgba(17,17,17,0.05)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB] dark:border-[#262626] dark:bg-[#141414] dark:hover:shadow-[0_12px_30px_rgba(0,0,0,0.45)] sm:gap-4 sm:p-5 ${card.hoverBorderClass}`}
                    >
                      <div className="flex min-w-0 flex-1 items-center gap-3.5 sm:gap-4">
                        <span
                          className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl transition-transform duration-200 group-hover:scale-105 sm:h-11 sm:w-11 ${card.accentClass}`}
                        >
                          <Icon className="h-5 w-5" aria-hidden="true" />
                        </span>
                        <div className="min-w-0 flex-1">
                          <p className="text-xs font-medium text-[#777777] dark:text-[#A1A1AA]">
                            {card.title} · {card.subtitle}
                          </p>
                          <p className="mt-0.5 break-all text-sm font-semibold text-[#111111] dark:text-[#FFFFFF] sm:break-normal sm:text-[15px]">
                            {card.value}
                          </p>
                        </div>
                      </div>

                      <ArrowUpRight
                        className="h-4 w-4 shrink-0 text-[#777777] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#111111] dark:text-[#A1A1AA] dark:group-hover:text-[#FFFFFF] sm:hidden"
                        aria-hidden="true"
                      />

                      <span className="hidden shrink-0 items-center gap-1 rounded-full border border-[#EAEAEA] bg-[#F5F5F5]/80 px-2.5 py-1 font-mono text-[10px] font-medium text-[#777777] transition-colors group-hover:text-[#111111] dark:border-[#262626] dark:bg-[#1C1C1C] dark:text-[#A1A1AA] dark:group-hover:text-[#FFFFFF] sm:inline-flex">
                        <span>{card.actionLabel}</span>
                        <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                      </span>
                    </motion.a>
                  )
                })}
              </motion.div>

              {/* Social Profiles Box */}
              <motion.div
                variants={itemVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.2 }}
                className="rounded-2xl border border-[#EAEAEA] bg-[#FFFFFF] p-5 dark:border-[#262626] dark:bg-[#141414]"
              >
                <p className="font-mono text-[11px] font-medium tracking-[0.18em] text-[#777777] uppercase dark:text-[#A1A1AA]">
                  SOCIAL PROFILES
                </p>
                <div className="mt-3.5 flex flex-wrap gap-2.5">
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
                          key={item.id}
                          aria-disabled="true"
                          title={`Configure your ${item.name} URL in src/config/site.ts`}
                          className="inline-flex min-h-[38px] cursor-not-allowed items-center gap-2 rounded-full border border-dashed border-[#EAEAEA] bg-[#F5F5F5]/75 px-3.5 py-1.5 text-xs font-medium text-[#777777] dark:border-[#262626] dark:bg-[#1A1A1A] dark:text-[#71717A]"
                        >
                          <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>{item.name} (Pending URL)</span>
                        </span>
                      )
                    }

                    return (
                      <motion.a
                        key={item.id}
                        href={item.href}
                        target={isExternal ? "_blank" : undefined}
                        rel={isExternal ? "noopener noreferrer" : undefined}
                        aria-label={item.ariaLabel}
                        whileHover={shouldReduceMotion ? undefined : { y: -1.5 }}
                        whileTap={{ scale: 0.97 }}
                        transition={SPRING_CARD}
                        className="inline-flex min-h-[38px] items-center gap-2 rounded-full border border-[#EAEAEA] bg-[#F5F5F5]/75 px-3.5 py-1.5 text-xs font-medium text-[#111111] transition-colors hover:border-[#2563EB]/35 hover:text-[#2563EB] dark:border-[#262626] dark:bg-[#1C1C1C] dark:text-[#F5F5F5] dark:hover:border-[#60A5FA]/40 dark:hover:text-[#60A5FA]"
                      >
                        <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>{item.name}</span>
                        <ArrowUpRight className="h-3 w-3 opacity-70" aria-hidden="true" />
                      </motion.a>
                    )
                  })}
                </div>
              </motion.div>
            </div>

            {/* Right Column: Validated Working Contact Form */}
            <ContactFormCard
              idPrefix="contact-page"
              nameInputRef={nameInputRef}
              className="lg:col-span-7"
            />
          </div>
        </section>

        {/* Professional Availability Section */}
        <section className="border-t border-[#EAEAEA] bg-[#FFFFFF] py-12 dark:border-[#262626] dark:bg-[#0A0A0A] sm:py-20">
          <div className="mx-auto max-w-6xl px-4 sm:px-8">
            <motion.div
              initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              className="flex flex-col justify-between gap-8 rounded-3xl border border-[#EAEAEA] bg-[#F5F5F5]/65 p-6 dark:border-[#262626] dark:bg-[#141414] sm:p-10 lg:flex-row lg:items-center"
            >
              <div className="max-w-2xl">
                <div className="inline-flex items-center gap-2 rounded-full border border-emerald-500/25 bg-emerald-500/10 px-3 py-1 text-xs font-medium text-emerald-700 dark:text-emerald-400">
                  <span className="relative flex h-2 w-2">
                    {!shouldReduceMotion && (
                      <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500 opacity-75" />
                    )}
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
                  </span>
                  <span>OPEN FOR WORK</span>
                </div>

                <h2 className="mt-4 text-2xl font-semibold tracking-[-0.025em] text-[#111111] dark:text-[#FFFFFF] sm:text-3xl">
                  {SITE_CONFIG.contact.availabilityTitle}
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-[#777777] dark:text-[#A1A1AA] sm:text-[15px]">
                  {SITE_CONFIG.contact.availabilityDetail}
                </p>
              </div>

              <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap lg:shrink-0">
                <motion.button
                  type="button"
                  onClick={scrollToForm}
                  whileHover={shouldReduceMotion ? undefined : { y: -2 }}
                  whileTap={{ scale: 0.98 }}
                  transition={SPRING_CARD}
                  className="inline-flex min-h-[44px] cursor-pointer items-center justify-center gap-2 rounded-full bg-[#111111] px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#2563EB] dark:bg-[#FFFFFF] dark:text-[#111111] dark:hover:bg-[#2563EB] dark:hover:text-white"
                >
                  <span>Contact Me</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </motion.button>

                <motion.a
                  href={SITE_CONFIG.contact.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={shouldReduceMotion ? undefined : { y: -2 }}
                  whileTap={{ scale: 0.98 }}
                  transition={SPRING_CARD}
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full border border-[#25D366]/35 bg-[#FFFFFF] px-5 py-2.5 text-sm font-medium text-[#16A34A] transition-colors hover:bg-[#25D366] hover:text-white dark:border-[#4ADE80]/30 dark:bg-[#1A1A1A] dark:text-[#4ADE80] dark:hover:bg-[#25D366] dark:hover:text-white"
                >
                  <WhatsAppIcon className="h-4 w-4" />
                  <span>WhatsApp Quick Chat</span>
                </motion.a>
              </div>
            </motion.div>
          </div>
        </section>
      </div>
    </PageTransition>
  )
}
