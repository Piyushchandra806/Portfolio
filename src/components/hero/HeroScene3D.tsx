"use client"

import { useEffect, useRef, type MutableRefObject } from "react"
import * as THREE from "three"
import { Canvas, useFrame } from "@react-three/fiber"
import { Float, Sparkles } from "@react-three/drei"

export interface HeroPointerTarget {
  x: number
  y: number
}

interface HeroScene3DProps {
  isDark: boolean
  isTablet: boolean
  paused: boolean
  pointerRef: MutableRefObject<HeroPointerTarget>
}

interface AtmosphereRigProps {
  isDark: boolean
  isTablet: boolean
  pointerRef: MutableRefObject<HeroPointerTarget>
}

function HeroAtmosphereRig({ isDark, isTablet, pointerRef }: AtmosphereRigProps) {
  const rigRef = useRef<THREE.Group>(null)
  const primaryRingRef = useRef<THREE.Mesh>(null)
  const accentRingRef = useRef<THREE.Mesh>(null)

  useFrame((_, delta) => {
    const dt = Math.min(delta, 0.05)
    const target = pointerRef.current

    if (rigRef.current) {
      rigRef.current.position.x = THREE.MathUtils.damp(
        rigRef.current.position.x,
        target.x * 0.28,
        3.5,
        dt
      )
      rigRef.current.position.y = THREE.MathUtils.damp(
        rigRef.current.position.y,
        -target.y * 0.18,
        3.5,
        dt
      )
      rigRef.current.rotation.y = THREE.MathUtils.damp(
        rigRef.current.rotation.y,
        target.x * 0.07,
        3.2,
        dt
      )
      rigRef.current.rotation.x = THREE.MathUtils.damp(
        rigRef.current.rotation.x,
        target.y * 0.05,
        3.2,
        dt
      )
    }

    if (primaryRingRef.current) {
      primaryRingRef.current.rotation.z += dt * 0.045
    }
    if (accentRingRef.current) {
      accentRingRef.current.rotation.z -= dt * 0.03
    }
  })

  const ringNeutralColor = isDark ? "#A1A1AA" : "#111111"
  const ringAccentColor = isDark ? "#60A5FA" : "#2563EB"

  return (
    <group ref={rigRef} position={[0, 0.08, 0]}>
      {/* Studio editorial ambient & cool blue rim lighting */}
      <ambientLight intensity={isDark ? 0.55 : 0.85} />
      <directionalLight position={[4, 5, 4]} intensity={isDark ? 1.1 : 1.35} color="#FFFFFF" />
      <pointLight
        position={[-3.2, 2.1, 2.5]}
        intensity={isDark ? 2.4 : 1.4}
        color={ringAccentColor}
      />

      {/* Primary architectural hairline orbital ring */}
      <Float
        speed={1.2}
        rotationIntensity={0.08}
        floatIntensity={0.22}
        floatingRange={[-0.08, 0.08]}
      >
        <mesh
          ref={primaryRingRef}
          rotation={[Math.PI * 0.41, Math.PI * 0.08, 0]}
          position={[0, -0.04, -0.6]}
        >
          <torusGeometry args={[1.66, 0.0085, 16, 96]} />
          <meshStandardMaterial
            color={ringNeutralColor}
            transparent
            opacity={isDark ? 0.24 : 0.14}
            roughness={0.25}
            metalness={0.7}
          />
        </mesh>
      </Float>

      {/* Secondary angled accent halo at deeper depth plane */}
      <Float
        speed={0.95}
        rotationIntensity={0.06}
        floatIntensity={0.28}
        floatingRange={[-0.1, 0.1]}
      >
        <mesh
          ref={accentRingRef}
          rotation={[Math.PI * 0.36, -Math.PI * 0.12, Math.PI * 0.14]}
          position={[0.12, 0.05, -1.1]}
        >
          <torusGeometry args={[2.08, 0.0065, 16, 96]} />
          <meshStandardMaterial
            color={ringAccentColor}
            transparent
            opacity={isDark ? 0.32 : 0.18}
            roughness={0.2}
            metalness={0.6}
          />
        </mesh>
      </Float>

      {/* Subtle architectural micro-nodes framing outer canvas (never overlapping face) */}
      {!isTablet && (
        <>
          <Float speed={1.6} floatIntensity={0.35} floatingRange={[-0.12, 0.12]}>
            <mesh position={[-1.95, 0.85, -0.75]}>
              <sphereGeometry args={[0.042, 24, 24]} />
              <meshStandardMaterial
                color={ringAccentColor}
                roughness={0.18}
                metalness={0.85}
                transparent
                opacity={isDark ? 0.72 : 0.48}
              />
            </mesh>
          </Float>

          <Float speed={1.35} floatIntensity={0.3} floatingRange={[-0.1, 0.1]}>
            <mesh position={[2.05, -0.58, -0.95]}>
              <sphereGeometry args={[0.056, 24, 24]} />
              <meshStandardMaterial
                color={ringNeutralColor}
                roughness={0.2}
                metalness={0.85}
                transparent
                opacity={isDark ? 0.45 : 0.26}
              />
            </mesh>
          </Float>

          <Float speed={1.45} floatIntensity={0.26} floatingRange={[-0.08, 0.08]}>
            <mesh position={[1.72, 1.08, -1.25]}>
              <sphereGeometry args={[0.032, 20, 20]} />
              <meshStandardMaterial
                color={ringAccentColor}
                roughness={0.2}
                metalness={0.8}
                transparent
                opacity={isDark ? 0.52 : 0.36}
              />
            </mesh>
          </Float>
        </>
      )}

      {/* Subtle atmospheric dust particles */}
      <Sparkles
        count={isTablet ? 14 : 26}
        scale={[5.6, 3.6, 2.2]}
        size={isTablet ? 1.4 : 1.7}
        speed={0.22}
        opacity={isDark ? 0.34 : 0.22}
        color={ringAccentColor}
      />
    </group>
  )
}

export default function HeroScene3D({
  isDark,
  isTablet,
  paused,
  pointerRef,
}: HeroScene3DProps) {
  const glCanvasRef = useRef<HTMLCanvasElement | null>(null)

  useEffect(() => {
    const canvas = glCanvasRef.current
    if (!canvas) return

    const handleContextLost = (event: Event) => {
      event.preventDefault()
    }

    canvas.addEventListener("webglcontextlost", handleContextLost, false)
    return () => {
      canvas.removeEventListener("webglcontextlost", handleContextLost)
    }
  }, [])

  return (
    <Canvas
      dpr={isTablet ? 1 : [1, 1.5]}
      frameloop={paused ? "never" : "always"}
      camera={{ position: [0, 0, 5.2], fov: 36 }}
      gl={{
        alpha: true,
        antialias: true,
        powerPreference: "high-performance",
      }}
      onCreated={({ gl }) => {
        glCanvasRef.current = gl.domElement
        gl.setClearColor(0x000000, 0)
      }}
      className="h-full w-full pointer-events-none"
    >
      <HeroAtmosphereRig
        isDark={isDark}
        isTablet={isTablet}
        pointerRef={pointerRef}
      />
    </Canvas>
  )
}
