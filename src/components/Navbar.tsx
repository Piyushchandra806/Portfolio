"use client"

import {
  useEffect,
  useState,
  type ComponentPropsWithoutRef,
} from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
} from "motion/react"
import { Download, Moon, Sun } from "lucide-react"
import { SITE_CONFIG } from "@/config/site"
import { HOME_SECTION_ORDER } from "@/lib/home-navigation"
import PillNav, { type PillNavItem } from "./PillNav"
import { useTheme } from "./ThemeProvider"

const NAV_SPRING = {
  type: "spring",
  stiffness: 420,
  damping: 32,
} as const

function resolveActiveHref(pathname: string): string {
  if (pathname === "/") return "/"
  if (pathname.startsWith("/about")) return "/about"
  if (pathname.startsWith("/skills")) return "/skills"
  if (pathname.startsWith("/projects")) return "/projects"
  if (pathname.startsWith("/experience")) return "/experience"
  if (pathname.startsWith("/contact")) return "/contact"
  if (pathname.startsWith("/resume")) return ""
  return "/"
}

type PortfolioNavLinkProps = Omit<ComponentPropsWithoutRef<typeof Link>, "href"> & {
  href?: string
}

function PortfolioNavLink({ href = "/", ...props }: PortfolioNavLinkProps) {
  const isHashPlaceholder = href.startsWith("/#")
  return (
    <Link
      href={href}
      scroll
      prefetch={isHashPlaceholder ? false : undefined}
      {...props}
    />
  )
}

const PILL_NAV_ITEMS: PillNavItem[] = SITE_CONFIG.navItems.map((item) => ({
  label: item.label,
  href: item.href,
  ariaLabel: item.label,
}))

export function Navbar() {
  const pathname = usePathname()
  const [homeActiveHref, setHomeActiveHref] = useState("/")
  const [brandActive, setBrandActive] = useState(false)
  const [brandHovered, setBrandHovered] = useState(false)
  const activeHref = pathname === "/" ? homeActiveHref : resolveActiveHref(pathname)
  const [isScrolled, setIsScrolled] = useState(false)
  const { isDark, toggleTheme } = useTheme()
  const shouldReduceMotion = useReducedMotion()
  const { scrollY } = useScroll()

  useMotionValueEvent(scrollY, "change", (latest) => {
    const next = latest > 20
    if (next !== isScrolled) {
      setIsScrolled(next)
    }
  })

  useEffect(() => {
    if (pathname !== "/") return

    const updateVisibleSection = () => {
      if (window.scrollY < 120) {
        setHomeActiveHref("/")
        return
      }

      const nearBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 80
      if (nearBottom) {
        setHomeActiveHref("/contact")
        return
      }

      let currentHref = "/"
      for (const section of HOME_SECTION_ORDER) {
        const el = document.getElementById(section.id)
        if (!el) continue
        if (el.getBoundingClientRect().top <= 180) {
          currentHref = section.href
        }
      }
      setHomeActiveHref(currentHref)
    }

    updateVisibleSection()
    window.addEventListener("scroll", updateVisibleSection, { passive: true })
    window.addEventListener("resize", updateVisibleSection, { passive: true })

    return () => {
      window.removeEventListener("scroll", updateVisibleSection)
      window.removeEventListener("resize", updateVisibleSection)
    }
  }, [pathname])

  const handleNavItemClick = (item: PillNavItem) => {
    if (pathname === "/" && item.href === "/") {
      window.scrollTo({
        top: 0,
        behavior: shouldReduceMotion ? "auto" : "smooth",
      })
      setHomeActiveHref("/")
    }
  }

  const glassPillClass = `rounded-full border border-white/70 ring-1 transition-all duration-300 backdrop-blur-[22px] backdrop-saturate-150 dark:border-white/10 ${
    isScrolled
      ? "bg-white/92 shadow-[0_12px_36px_rgba(17,17,17,0.08)] ring-[#111111]/[0.09] dark:bg-[#141414]/92 dark:shadow-[0_12px_36px_rgba(0,0,0,0.45)] dark:ring-white/10"
      : "bg-white/82 shadow-[0_6px_24px_rgba(17,17,17,0.045)] ring-[#111111]/[0.06] dark:bg-[#141414]/80 dark:shadow-[0_6px_24px_rgba(0,0,0,0.35)] dark:ring-white/10"
  }`

  const pillBarColor = isDark
    ? isScrolled
      ? "rgba(20, 20, 20, 0.94)"
      : "rgba(20, 20, 20, 0.84)"
    : isScrolled
      ? "rgba(255, 255, 255, 0.95)"
      : "rgba(255, 255, 255, 0.90)"

  return (
    <motion.header
      initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: -16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      className="sticky top-4 z-50 mx-auto w-full max-w-6xl px-4 print:hidden sm:top-5 sm:px-6"
    >
      <div className="relative flex w-full items-center justify-between gap-2 sm:gap-3">
        {/* Left: Brand Pill */}
        <Link
          href="/"
          scroll
          onMouseEnter={() => setBrandHovered(true)}
          onMouseLeave={() => setBrandHovered(false)}
          onFocus={() => setBrandHovered(true)}
          onBlur={() => setBrandHovered(false)}
          onClick={(event) => {
            setBrandActive(true)
            window.setTimeout(() => setBrandActive(false), 350)

            if (
              pathname === "/" &&
              !event.metaKey &&
              !event.ctrlKey &&
              !event.shiftKey &&
              !event.altKey
            ) {
              event.preventDefault()
              window.scrollTo({ top: 0, behavior: "auto" })
              setHomeActiveHref("/")
            }
          }}
          aria-label={`${SITE_CONFIG.displayName} — Home`}
          className={`group relative z-20 order-1 inline-flex h-[40px] shrink-0 items-center px-3 transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB] sm:h-[44px] sm:px-5 ${glassPillClass} ${
            brandActive || brandHovered
              ? "!border-[#111111] !bg-[#111111] !text-white dark:!border-[#FFFFFF] dark:!bg-[#FFFFFF] dark:!text-[#111111]"
              : "text-[#111111] active:!bg-[#111111] active:!text-white dark:text-[#F5F5F5] dark:active:!bg-[#FFFFFF] dark:active:!text-[#111111]"
          }`}
        >
          <motion.span
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.96 }}
            transition={NAV_SPRING}
            className="text-[10.5px] font-semibold tracking-[0.1em] transition-colors duration-300 sm:text-[13px] sm:tracking-[0.14em]"
          >
            {SITE_CONFIG.brandName}
          </motion.span>
        </Link>

        {/* Center on Desktop, Far-Right on Mobile: React Bits PillNav */}
        <div className="order-4 flex min-w-0 items-center justify-end lg:order-2 lg:flex-1 lg:justify-center">
          <PillNav
            items={PILL_NAV_ITEMS}
            activeHref={brandHovered || brandActive ? "__brand__" : activeHref}
            onItemClick={handleNavItemClick}
            linkComponent={PortfolioNavLink}
            theme={isDark ? "dark" : "light"}
            layout="split"
            size="md"
            surface="glass"
            itemStyle="plain"
            hoverEffect="glide"
            indicator="pill"
            highlightColor={isDark ? "#FFFFFF" : "#111111"}
            highlightTextColor={isDark ? "#111111" : "#FFFFFF"}
            textColor={isDark ? "#F5F5F5" : "#111111"}
            barColor={pillBarColor}
            bounce={0.28}
            stretch={0.45}
            collapse="auto"
            ariaLabel="Primary navigation"
            className="justify-end [&[data-collapsed]]:!w-auto [&>div[id]]:right-0 [&>div[id]]:left-auto [&>div[id]]:z-10 [&>div[id]]:w-[calc(100vw-2rem)] [&>div[id]]:max-w-[420px] [&>div[id]]:pt-[calc(var(--pn-h)+14px)] sm:[&>div[id]]:w-[calc(100vw-3rem)]"
          />
        </div>

        {/* Right Controls: Dark Mode Toggle + Resume CTA */}
        <div className="relative z-20 order-2 ml-auto flex shrink-0 items-center gap-1.5 sm:gap-2 lg:order-3 lg:ml-0">
          <motion.button
            type="button"
            onClick={toggleTheme}
            whileHover={{ y: -1, scale: 1.05 }}
            whileTap={{ scale: 0.94 }}
            transition={NAV_SPRING}
            aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
            aria-pressed={isDark}
            title={isDark ? "Switch to light mode" : "Switch to dark mode"}
            className={`inline-flex h-[42px] w-[42px] cursor-pointer items-center justify-center text-[#111111] transition-colors hover:text-[#2563EB] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB] dark:text-[#F5F5F5] dark:hover:text-[#60A5FA] sm:h-[44px] sm:w-[44px] ${glassPillClass}`}
          >
            <AnimatePresence mode="wait" initial={false}>
              {isDark ? (
                <motion.span
                  key="sun"
                  initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, rotate: -45, scale: 0.75 }}
                  animate={{ opacity: 1, rotate: 0, scale: 1 }}
                  exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, rotate: 45, scale: 0.75 }}
                  transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
                  className="inline-flex"
                >
                  <Sun className="h-4 w-4" aria-hidden="true" />
                </motion.span>
              ) : (
                <motion.span
                  key="moon"
                  initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, rotate: 45, scale: 0.75 }}
                  animate={{ opacity: 1, rotate: 0, scale: 1 }}
                  exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, rotate: -45, scale: 0.75 }}
                  transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
                  className="inline-flex"
                >
                  <Moon className="h-4 w-4" aria-hidden="true" />
                </motion.span>
              )}
            </AnimatePresence>
          </motion.button>

          {SITE_CONFIG.resume.isAvailable ? (
            <motion.a
              href={SITE_CONFIG.resume.filePath}
              download="Piyush_Chandra_Resume.pdf"
              whileHover={{ y: -1, scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              transition={NAV_SPRING}
              className="group inline-flex h-[40px] shrink-0 items-center gap-1.5 rounded-full bg-[#111111] px-3 text-xs font-medium text-white shadow-[0_6px_20px_rgba(17,17,17,0.14)] transition-colors hover:bg-[#2563EB] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB] dark:bg-[#FFFFFF] dark:text-[#111111] dark:shadow-[0_6px_20px_rgba(0,0,0,0.45)] dark:hover:bg-[#2563EB] dark:hover:text-white sm:h-[44px] sm:px-5"
            >
              <span>Resume</span>
              <Download
                className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-y-0.5"
                aria-hidden="true"
              />
            </motion.a>
          ) : (
            <motion.div
              whileHover={{ y: -1, scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              transition={NAV_SPRING}
            >
              <Link
                href={SITE_CONFIG.resume.pageHref}
                className="group inline-flex h-[40px] shrink-0 items-center gap-1.5 rounded-full bg-[#111111] px-3 text-xs font-medium text-white shadow-[0_6px_20px_rgba(17,17,17,0.14)] transition-colors hover:bg-[#2563EB] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB] dark:bg-[#FFFFFF] dark:text-[#111111] dark:shadow-[0_6px_20px_rgba(0,0,0,0.45)] dark:hover:bg-[#2563EB] dark:hover:text-white sm:h-[44px] sm:px-5"
              >
                <span>Resume</span>
                <Download
                  className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-y-0.5"
                  aria-hidden="true"
                />
              </Link>
            </motion.div>
          )}
        </div>
      </div>
    </motion.header>
  )
}
