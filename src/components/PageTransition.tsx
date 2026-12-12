"use client"

import type { ReactNode } from "react"
import { motion, useReducedMotion } from "motion/react"

export function PageTransition({ children }: { children: ReactNode }) {
  const shouldReduceMotion = useReducedMotion()

  return (
    <motion.div
      initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={
        shouldReduceMotion
          ? { duration: 0.18 }
          : { duration: 0.34, ease: [0.22, 1, 0.36, 1] }
      }
      className="w-full"
    >
      {children}
    </motion.div>
  )
}
