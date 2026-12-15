"use client"

import { useEffect, useRef } from "react"
import Image from "next/image"
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "motion/react"
import { SITE_CONFIG } from "@/config/site"
import { HeroSceneCanvas } from "./hero/HeroSceneCanvas"
import type { HeroPointerTarget } from "./hero/HeroScene3D"
import { useTheme } from "./ThemeProvider"

const PARALLAX_SPRING = {
  stiffness: 120,
  damping: 22,
  mass: 0.8,
} as const

export function FloatingPortrait() {
  const shouldReduceMotion = useReducedMotion()
  const { isDark } = useTheme()

  const pointerX = useMotionValue(0)
  const pointerY = useMotionValue(0)
  const scenePointerRef = useRef<HeroPointerTarget>({ x: 0, y: 0 })

  const smoothX = useSpring(pointerX, PARALLAX_SPRING)
  const smoothY = useSpring(pointerY, PARALLAX_SPRING)

  const parallaxX = useTransform(smoothX, [-1, 1], [-12, 12])
  const parallaxY = useTransform(smoothY, [-1, 1], [-8, 8])
  const frontDepthX = useTransform(smoothX, [-1, 1], [-18, 18])
  const frontDepthY = useTransform(smoothY, [-1, 1], [-12, 12])
  const rotateY = useTransform(smoothX, [-1, 1], [-2, 2])
  const rotateX = useTransform(smoothY, [-1, 1], [1.5, -1.5])

  useEffect(() => {
    if (shouldReduceMotion) return
    if (typeof window === "undefined") return

    const mediaQuery = window.matchMedia("(pointer: fine)")
    if (!mediaQuery.matches) return

    const handlePointerMove = (event: PointerEvent) => {
      const normalizedX = (event.clientX / window.innerWidth) * 2 - 1
      const normalizedY = (event.clientY / window.innerHeight) * 2 - 1
      pointerX.set(normalizedX)
      pointerY.set(normalizedY)
      scenePointerRef.current.x = normalizedX
      scenePointerRef.current.y = normalizedY
    }

    const handlePointerLeave = () => {
      pointerX.set(0)
      pointerY.set(0)
      scenePointerRef.current.x = 0
      scenePointerRef.current.y = 0
    }

    window.addEventListener("pointermove", handlePointerMove, { passive: true })
    document.addEventListener("mouseleave", handlePointerLeave)

    return () => {
      window.removeEventListener("pointermove", handlePointerMove)
      document.removeEventListener("mouseleave", handlePointerLeave)
    }
  }, [pointerX, pointerY, shouldReduceMotion])

  const desktopMaskStyle = isDark
    ? {
        WebkitMaskImage:
          "radial-gradient(ellipse 68% 78% at 50% 48%, black 38%, transparent 86%)",
        maskImage:
          "radial-gradient(ellipse 68% 78% at 50% 48%, black 38%, transparent 86%)",
      }
    : undefined

  const mobileMaskStyle = isDark
    ? {
        WebkitMaskImage:
          "radial-gradient(ellipse 76% 70% at 50% 56%, black 42%, transparent 90%)",
        maskImage:
          "radial-gradient(ellipse 76% 70% at 50% 56%, black 42%, transparent 90%)",
      }
    : undefined

  return (
    <motion.div
      initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.985 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
      className="relative flex w-full items-center justify-center select-none"
      style={{ perspective: 1200 }}
    >
      {/* Background Three.js 3D Atmosphere Layer (desktop/tablet, lazy-loaded, static fallback) */}
      <div className="pointer-events-none absolute inset-0 z-0 mx-auto hidden max-w-[780px] md:block lg:ml-auto lg:mr-0 lg:max-w-[820px] xl:max-w-[980px]">
        <HeroSceneCanvas
          isDark={isDark}
          reducedMotion={Boolean(shouldReduceMotion)}
          pointerRef={scenePointerRef}
        />
      </div>

      {/* Subtle 2.5D pointer-responsive portrait layer (mid depth plane) */}
      <motion.div
        style={
          shouldReduceMotion
            ? undefined
            : {
                x: parallaxX,
                y: parallaxY,
                rotateX,
                rotateY,
              }
        }
        className="relative z-10 flex w-full flex-col items-center justify-center"
      >
        {/* Gentle continuous vertical floating animation */}
        <motion.div
          animate={shouldReduceMotion ? undefined : { y: [0, -7, 0] }}
          transition={
            shouldReduceMotion
              ? undefined
              : {
                  duration: 6.5,
                  repeat: Infinity,
                  ease: "easeInOut",
                }
          }
          className="relative w-full"
        >
          {/* Desktop photograph (Reference Image 2): 1248x832 landscape monochrome */}
          <div className="relative mx-auto hidden w-full max-w-[700px] md:block lg:ml-auto lg:mr-0 lg:max-w-[720px] xl:max-w-[880px] 2xl:max-w-[960px]">
            <div className="relative aspect-[1248/832] w-full" style={desktopMaskStyle}>
              <Image
                src={SITE_CONFIG.images.desktop.src}
                alt={SITE_CONFIG.images.desktop.alt}
                width={SITE_CONFIG.images.desktop.width}
                height={SITE_CONFIG.images.desktop.height}
                quality={95}
                priority
                sizes="(min-width: 1536px) 960px, (min-width: 1280px) 880px, (min-width: 1024px) 720px, 700px"
                className="block h-full w-full object-contain object-center dark:hidden"
              />
              <Image
                src={SITE_CONFIG.images.desktopDark.src}
                alt={SITE_CONFIG.images.desktopDark.alt}
                width={SITE_CONFIG.images.desktopDark.width}
                height={SITE_CONFIG.images.desktopDark.height}
                quality={95}
                priority
                sizes="(min-width: 1536px) 960px, (min-width: 1280px) 880px, (min-width: 1024px) 720px, 700px"
                className="hidden h-full w-full object-contain object-center dark:block"
              />

              {/* Subtle bottom & side atmospheric fade matching active theme */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-[26%] bg-gradient-to-t from-[#FFFFFF] via-[#FFFFFF]/70 to-transparent dark:from-[#0A0A0A] dark:via-[#0A0A0A]/80"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-y-0 left-0 w-10 bg-gradient-to-r from-[#FFFFFF] to-transparent dark:from-[#0A0A0A]"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-y-0 right-0 w-10 bg-gradient-to-l from-[#FFFFFF] to-transparent dark:from-[#0A0A0A]"
              />
            </div>
          </div>

          {/* Mobile photograph (Reference Image 3): 864x1152 portrait monochrome */}
          <div className="relative mx-auto block w-full max-w-[430px] sm:max-w-[490px] md:hidden">
            <div className="relative aspect-[864/1152] w-full" style={mobileMaskStyle}>
              <Image
                src={SITE_CONFIG.images.mobile.src}
                alt={SITE_CONFIG.images.mobile.alt}
                width={SITE_CONFIG.images.mobile.width}
                height={SITE_CONFIG.images.mobile.height}
                quality={95}
                priority
                sizes="(max-width: 639px) 430px, 490px"
                className="block h-full w-full object-contain object-center dark:hidden"
              />
              <Image
                src={SITE_CONFIG.images.mobileDark.src}
                alt={SITE_CONFIG.images.mobileDark.alt}
                width={SITE_CONFIG.images.mobileDark.width}
                height={SITE_CONFIG.images.mobileDark.height}
                quality={95}
                priority
                sizes="(max-width: 639px) 430px, 490px"
                className="hidden h-full w-full object-contain object-center dark:block"
              />

              {/* Subtle bottom fade matching active theme */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-[22%] bg-gradient-to-t from-[#FFFFFF] via-[#FFFFFF]/70 to-transparent dark:from-[#0A0A0A] dark:via-[#0A0A0A]/80"
              />
            </div>
          </div>
        </motion.div>

        {/* Minimal ambient ground shadow synced with subtle float */}
        <motion.div
          aria-hidden="true"
          animate={
            shouldReduceMotion
              ? undefined
              : {
                  scaleX: [1, 0.94, 1],
                  opacity: [0.055, 0.03, 0.055],
                }
          }
          transition={
            shouldReduceMotion
              ? undefined
              : {
                  duration: 6.5,
                  repeat: Infinity,
                  ease: "easeInOut",
                }
          }
          className="pointer-events-none -mt-5 h-4 w-48 rounded-full bg-[#111111] blur-xl dark:bg-white/25 sm:w-64 lg:-mt-7 lg:w-80"
        />
      </motion.div>

      {/* Subtle front-plane differential-speed parallax accents (desktop only) */}
      {!shouldReduceMotion && (
        <motion.div
          aria-hidden="true"
          style={{ x: frontDepthX, y: frontDepthY }}
          className="pointer-events-none absolute inset-0 z-20 mx-auto hidden max-w-[880px] lg:ml-auto lg:mr-0 lg:block"
        >
          <span className="absolute top-[18%] right-[12%] h-2 w-2 rounded-full border border-[#2563EB]/45 bg-[#2563EB]/15 dark:border-[#60A5FA]/50 dark:bg-[#60A5FA]/20" />
          <span className="absolute bottom-[28%] left-[18%] h-1.5 w-1.5 rounded-full bg-[#111111]/20 dark:bg-white/25" />
        </motion.div>
      )}
    </motion.div>
  )
}
