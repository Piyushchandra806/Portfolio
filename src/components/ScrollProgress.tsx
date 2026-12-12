"use client"

import { useEffect, useState } from "react"
import {
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "motion/react"

export function ScrollProgress() {
  const shouldReduceMotion = useReducedMotion()
  const { scrollYProgress } = useScroll()
  const [percent, setPercent] = useState(0)
  const [isScrollable, setIsScrollable] = useState(false)

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 260,
    damping: 32,
    restDelta: 0.001,
  })

  const activeProgress = shouldReduceMotion ? scrollYProgress : smoothProgress
  const dotTop = useTransform(activeProgress, [0, 1], ["0%", "100%"])

  useMotionValueEvent(activeProgress, "change", (latest) => {
    const rounded = Math.min(100, Math.max(0, Math.round(latest * 100)))
    setPercent((prev) => (prev === rounded ? prev : rounded))
  })

  useEffect(() => {
    const checkScrollable = () => {
      const hasOverflow =
        document.documentElement.scrollHeight > window.innerHeight + 32
      setIsScrollable(hasOverflow)
    }

    checkScrollable()

    const resizeObserver = new ResizeObserver(checkScrollable)
    resizeObserver.observe(document.documentElement)
    window.addEventListener("resize", checkScrollable, { passive: true })

    return () => {
      resizeObserver.disconnect()
      window.removeEventListener("resize", checkScrollable)
    }
  }, [])

  if (!isScrollable) {
    return null
  }

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed top-1/2 right-2 z-40 -translate-y-1/2 print:hidden sm:right-5 md:right-6 lg:right-7"
    >
      <div className="group pointer-events-auto relative flex items-center justify-center px-2 py-2 sm:px-2.5">
        {/* Vertical Track */}
        <div className="relative h-32 w-[2px] rounded-full bg-[#111111]/10 dark:bg-white/15 sm:h-48 sm:w-[3px]">
          {/* Animated Blue Fill with Subtle Glow */}
          <motion.div
            style={{ scaleY: activeProgress }}
            className="h-full w-full origin-top rounded-full bg-gradient-to-b from-[#2563EB] to-[#3B82F6] shadow-[0_0_10px_rgba(37,99,235,0.55)] dark:from-[#60A5FA] dark:to-[#3B82F6] dark:shadow-[0_0_12px_rgba(96,165,250,0.65)]"
          />

          {/* Moving Circular Indicator Dot + Hover Percentage */}
          <motion.div
            style={{ top: dotTop }}
            className="absolute left-1/2 -translate-x-1/2 -translate-y-1/2"
          >
            <div className="relative flex items-center">
              {/* Optional Minimal Percentage Label (Desktop/Hover) */}
              <span className="pointer-events-none absolute right-5 hidden rounded-full border border-[#EAEAEA] bg-white/95 px-2 py-0.5 font-mono text-[10px] font-medium tabular-nums text-[#111111] opacity-0 shadow-[0_6px_18px_rgba(17,17,17,0.08)] backdrop-blur-md transition-opacity duration-200 group-hover:opacity-100 dark:border-[#262626] dark:bg-[#141414]/95 dark:text-[#F5F5F5] sm:inline-block">
                {percent}%
              </span>

              <span className="block h-2 w-2 rounded-full bg-[#2563EB] ring-3 ring-[#2563EB]/20 shadow-[0_0_10px_rgba(37,99,235,0.75)] transition-transform duration-200 group-hover:scale-125 dark:bg-[#60A5FA] dark:ring-[#60A5FA]/25 dark:shadow-[0_0_12px_rgba(96,165,250,0.85)] sm:h-2.5 sm:w-2.5 sm:ring-4" />
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  )
}
