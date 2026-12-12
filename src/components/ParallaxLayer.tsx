"use client"

import { useRef, type ReactNode } from "react"
import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "motion/react"

interface ParallaxLayerProps {
  children: ReactNode
  /** Vertical travel in pixels across the viewport scroll pass (default: 20). */
  distance?: number
  /** Optional subtle scale transition across scroll progress (e.g. [0.985, 1.015]). */
  scaleRange?: [number, number]
  /** Optional horizontal travel in pixels across the scroll pass. */
  horizontalDistance?: number
  className?: string
}

const PARALLAX_SPRING = {
  stiffness: 180,
  damping: 28,
  mass: 0.45,
} as const

export function ParallaxLayer({
  children,
  distance = 20,
  scaleRange,
  horizontalDistance = 0,
  className = "",
}: ParallaxLayerProps) {
  const ref = useRef<HTMLDivElement>(null)
  const shouldReduceMotion = useReducedMotion()

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  })

  const rawY = useTransform(scrollYProgress, [0, 1], [distance, -distance])
  const smoothY = useSpring(rawY, PARALLAX_SPRING)

  const rawX = useTransform(
    scrollYProgress,
    [0, 1],
    [horizontalDistance, -horizontalDistance]
  )
  const smoothX = useSpring(rawX, PARALLAX_SPRING)

  const rawScale = useTransform(
    scrollYProgress,
    [0, 0.5, 1],
    scaleRange ? [scaleRange[0], 1, scaleRange[1]] : [1, 1, 1]
  )

  return (
    <div ref={ref} className={className}>
      <motion.div
        style={
          shouldReduceMotion
            ? undefined
            : {
                y: smoothY,
                ...(horizontalDistance !== 0 ? { x: smoothX } : {}),
                ...(scaleRange ? { scale: rawScale } : {}),
              }
        }
        className="h-full w-full will-change-transform"
      >
        {children}
      </motion.div>
    </div>
  )
}
