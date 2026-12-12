"use client"

import { motion, useReducedMotion } from "motion/react"

interface SectionHeaderProps {
  index: string
  eyebrow: string
  title: string
  description?: string
}

export function SectionHeader({
  index,
  eyebrow,
  title,
  description,
}: SectionHeaderProps) {
  const shouldReduceMotion = useReducedMotion()

  return (
    <motion.div
      initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={
        shouldReduceMotion
          ? { duration: 0.2 }
          : { type: "spring", stiffness: 240, damping: 26 }
      }
      className="mb-10 max-w-2xl"
    >
      <div className="flex items-center gap-3 font-mono text-xs tracking-[0.18em] text-[#777777] uppercase dark:text-[#A1A1AA]">
        <span className="text-[#2563EB] dark:text-[#60A5FA]">{index}</span>
        <span aria-hidden="true" className="h-px w-6 bg-[#EAEAEA] dark:bg-[#262626]" />
        <span>{eyebrow}</span>
      </div>

      <h2 className="mt-3 text-2xl font-semibold tracking-[-0.03em] text-[#111111] dark:text-[#F5F5F5] sm:text-3xl">
        {title}
      </h2>

      {description && (
        <p className="mt-3 text-sm leading-relaxed text-[#777777] dark:text-[#A1A1AA] sm:text-[15px]">
          {description}
        </p>
      )}
    </motion.div>
  )
}
