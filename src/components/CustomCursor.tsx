"use client"

import { useEffect, useState } from "react"
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from "motion/react"

type CursorVariant = "default" | "interactive" | "view"

const CURSOR_SPRING = {
  stiffness: 520,
  damping: 36,
  mass: 0.4,
} as const

export function CustomCursor() {
  const shouldReduceMotion = useReducedMotion()
  const [enabled, setEnabled] = useState(false)
  const [visible, setVisible] = useState(false)
  const [variant, setVariant] = useState<CursorVariant>("default")
  const [label, setLabel] = useState("View")

  const rawX = useMotionValue(-100)
  const rawY = useMotionValue(-100)
  const x = useSpring(rawX, CURSOR_SPRING)
  const y = useSpring(rawY, CURSOR_SPRING)

  useEffect(() => {
    if (shouldReduceMotion || typeof window === "undefined") {
      setEnabled(false)
      return
    }

    const pointerQuery = window.matchMedia("(pointer: fine) and (hover: hover)")
    const evaluateSupport = () => {
      setEnabled(pointerQuery.matches && window.innerWidth >= 1024)
    }

    evaluateSupport()
    pointerQuery.addEventListener("change", evaluateSupport)
    window.addEventListener("resize", evaluateSupport, { passive: true })

    return () => {
      pointerQuery.removeEventListener("change", evaluateSupport)
      window.removeEventListener("resize", evaluateSupport)
    }
  }, [shouldReduceMotion])

  useEffect(() => {
    if (!enabled) return

    const resolveTargetVariant = (target: EventTarget | null) => {
      if (!(target instanceof Element)) {
        setVariant("default")
        return
      }

      if (target.closest("iframe")) {
        setVisible(false)
        setVariant("default")
        return
      }

      const viewEl = target.closest<HTMLElement>('[data-cursor="view"]')
      if (viewEl) {
        setLabel(viewEl.dataset.cursorLabel || "View")
        setVariant("view")
        return
      }

      const interactiveEl = target.closest(
        'a, button, [role="button"], [role="tab"], input, select, textarea, label[for]'
      )
      setVariant(interactiveEl ? "interactive" : "default")
    }

    const handlePointerMove = (event: PointerEvent) => {
      if (event.pointerType === "touch") {
        setVisible(false)
        return
      }
      rawX.set(event.clientX)
      rawY.set(event.clientY)
      setVisible(true)
      resolveTargetVariant(event.target)
    }

    const handlePointerDown = (event: PointerEvent) => {
      if (event.pointerType === "touch") {
        setVisible(false)
      }
    }

    const handleMouseLeave = () => {
      setVisible(false)
    }

    window.addEventListener("pointermove", handlePointerMove, { passive: true })
    window.addEventListener("pointerdown", handlePointerDown, { passive: true })
    document.addEventListener("mouseleave", handleMouseLeave)

    return () => {
      window.removeEventListener("pointermove", handlePointerMove)
      window.removeEventListener("pointerdown", handlePointerDown)
      document.removeEventListener("mouseleave", handleMouseLeave)
    }
  }, [enabled, rawX, rawY])

  if (!enabled || shouldReduceMotion) {
    return null
  }

  const isView = variant === "view"
  const isInteractive = variant === "interactive"

  return (
    <motion.div
      aria-hidden="true"
      style={{ x, y }}
      animate={{
        opacity: visible ? 1 : 0,
        scale: isView ? 1 : isInteractive ? 1.45 : 1,
      }}
      transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
      className="pointer-events-none fixed top-0 left-0 z-[90] -translate-x-1/2 -translate-y-1/2 print:hidden"
    >
      {isView ? (
        <motion.div
          initial={{ scale: 0.75, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ type: "spring", stiffness: 420, damping: 28 }}
          className="flex items-center justify-center rounded-full bg-[#111111] px-3 py-1.5 font-mono text-[10px] font-semibold tracking-[0.14em] text-white uppercase shadow-[0_8px_24px_rgba(17,17,17,0.22)] dark:bg-[#FFFFFF] dark:text-[#111111]"
        >
          {label}
        </motion.div>
      ) : (
        <div
          className={`h-4 w-4 rounded-full border transition-colors duration-200 ${
            isInteractive
              ? "border-[#2563EB] bg-[#2563EB]/15 dark:border-[#60A5FA] dark:bg-[#60A5FA]/20"
              : "border-[#111111]/45 bg-[#111111]/[0.06] dark:border-white/50 dark:bg-white/10"
          }`}
        />
      )}
    </motion.div>
  )
}
