"use client"

import { motion, useReducedMotion } from "motion/react"
import { SITE_CONFIG } from "@/config/site"
import { WhatsAppIcon } from "./WhatsAppIcon"

const SPRING_BUTTON = {
  type: "spring",
  stiffness: 380,
  damping: 26,
} as const

export function FloatingWhatsApp() {
  const shouldReduceMotion = useReducedMotion()

  return (
    <motion.div
      initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.85, y: 16 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: 0.45, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
      className="fixed right-5 bottom-5 z-40 print:hidden sm:right-6 sm:bottom-6"
    >
      <div className="group relative flex items-center">
        {/* Desktop Hover Label */}
        <span
          aria-hidden="true"
          className="pointer-events-none mr-2.5 hidden rounded-full border border-[#EAEAEA] bg-white/95 px-3 py-1.5 text-xs font-medium whitespace-nowrap text-[#111111] opacity-0 shadow-[0_8px_24px_rgba(17,17,17,0.08)] backdrop-blur-md transition-all duration-200 group-hover:translate-x-0 group-hover:opacity-100 dark:border-[#262626] dark:bg-[#141414]/95 dark:text-[#F5F5F5] sm:inline-block sm:translate-x-1"
        >
          Chat on WhatsApp
        </span>

        <motion.a
          href={SITE_CONFIG.contact.whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Chat with ${SITE_CONFIG.displayName} on WhatsApp (+91 ${SITE_CONFIG.contact.whatsappDisplay})`}
          whileHover={shouldReduceMotion ? undefined : { scale: 1.07, y: -2 }}
          whileTap={{ scale: 0.94 }}
          transition={SPRING_BUTTON}
          className="relative flex h-12 w-12 items-center justify-center rounded-full bg-[#25D366] text-white shadow-[0_10px_28px_rgba(37,211,102,0.34)] ring-1 ring-black/5 transition-shadow hover:shadow-[0_14px_34px_rgba(37,211,102,0.46)] focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-[#25D366] sm:h-[52px] sm:w-[52px]"
        >
          {!shouldReduceMotion && (
            <motion.span
              aria-hidden="true"
              animate={{ scale: [1, 1.32, 1], opacity: [0.42, 0, 0] }}
              transition={{
                duration: 2.8,
                repeat: Infinity,
                repeatDelay: 1.6,
                ease: "easeOut",
              }}
              className="pointer-events-none absolute inset-0 rounded-full bg-[#25D366]"
            />
          )}
          <WhatsAppIcon className="relative z-10 h-6 w-6" />
        </motion.a>
      </div>
    </motion.div>
  )
}
