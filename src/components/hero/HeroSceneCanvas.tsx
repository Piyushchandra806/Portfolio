"use client"

import {
  Component,
  useEffect,
  useState,
  type MutableRefObject,
  type ReactNode,
} from "react"
import dynamic from "next/dynamic"
import type { HeroPointerTarget } from "./HeroScene3D"

const LazyHeroScene3D = dynamic(() => import("./HeroScene3D"), {
  ssr: false,
  loading: () => null,
})

interface HeroSceneCanvasProps {
  isDark: boolean
  reducedMotion: boolean
  pointerRef: MutableRefObject<HeroPointerTarget>
}

interface ErrorBoundaryState {
  hasError: boolean
}

class SceneErrorBoundary extends Component<
  { children: ReactNode; fallback: ReactNode },
  ErrorBoundaryState
> {
  state: ErrorBoundaryState = { hasError: false }

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true }
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback
    }
    return this.props.children
  }
}

function StaticAtmosphereFallback({ isDark }: { isDark: boolean }) {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 flex items-center justify-center"
    >
      <div
        className={`h-[72%] w-[72%] rounded-full blur-3xl transition-colors duration-500 ${
          isDark
            ? "bg-[radial-gradient(circle,rgba(96,165,250,0.12)_0%,rgba(255,255,255,0.03)_55%,transparent_75%)]"
            : "bg-[radial-gradient(circle,rgba(37,99,235,0.07)_0%,rgba(17,17,17,0.03)_55%,transparent_75%)]"
        }`}
      />
    </div>
  )
}

function detectWebGLSupport(): boolean {
  try {
    const canvas = document.createElement("canvas")
    return Boolean(
      window.WebGLRenderingContext &&
        (canvas.getContext("webgl2") || canvas.getContext("webgl"))
    )
  } catch {
    return false
  }
}

export function HeroSceneCanvas({
  isDark,
  reducedMotion,
  pointerRef,
}: HeroSceneCanvasProps) {
  const [viewportMode, setViewportMode] = useState<
    "mobile" | "tablet" | "desktop"
  >("mobile")
  const [webglSupported, setWebglSupported] = useState(false)
  const [isTabHidden, setIsTabHidden] = useState(false)

  useEffect(() => {
    const updateViewport = () => {
      const width = window.innerWidth
      if (width >= 1024) {
        setViewportMode("desktop")
      } else if (width >= 768) {
        setViewportMode("tablet")
      } else {
        setViewportMode("mobile")
      }
    }

    updateViewport()
    setWebglSupported(detectWebGLSupport())
    setIsTabHidden(document.visibilityState === "hidden")

    const handleVisibilityChange = () => {
      setIsTabHidden(document.visibilityState === "hidden")
    }

    window.addEventListener("resize", updateViewport, { passive: true })
    document.addEventListener("visibilitychange", handleVisibilityChange)

    return () => {
      window.removeEventListener("resize", updateViewport)
      document.removeEventListener("visibilitychange", handleVisibilityChange)
    }
  }, [])

  // Disable WebGL completely on mobile, reduced-motion, or unsupported browsers
  const shouldRender3D =
    viewportMode !== "mobile" && !reducedMotion && webglSupported

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      <StaticAtmosphereFallback isDark={isDark} />

      {shouldRender3D && (
        <SceneErrorBoundary fallback={null}>
          <LazyHeroScene3D
            isDark={isDark}
            isTablet={viewportMode === "tablet"}
            paused={isTabHidden}
            pointerRef={pointerRef}
          />
        </SceneErrorBoundary>
      )}
    </div>
  )
}
