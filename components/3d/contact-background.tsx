"use client"

import { useRef, useMemo, Suspense } from "react"
import { Canvas, useFrame, useThree } from "@react-three/fiber"
import { Environment, Stars, Sparkles } from "@react-three/drei"
import { EffectComposer, Bloom } from "@react-three/postprocessing"
import * as THREE from "three"

function RotatingGalaxy() {
  const ref = useRef<THREE.Group>(null)

  useFrame((state, delta) => {
    if (ref.current) {
      ref.current.rotation.y -= delta * 0.03
      ref.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.2) * 0.05
    }
  })

  return (
    <group ref={ref}>
      <Stars radius={100} depth={50} count={5000} factor={4} saturation={0} fade speed={1} />
    </group>
  )
}

function Scene() {
  return (
    <>
      <ambientLight intensity={0.2} />
      <directionalLight position={[10, 10, 5]} intensity={0.8} />
      <pointLight position={[-10, -10, -5]} intensity={0.4} color="#a855f7" />

      <RotatingGalaxy />
      <Sparkles count={300} scale={[20, 20, 10]} size={1.5} speed={0.2} opacity={0.5} color="#c084fc" noise={0.5} />
      <Sparkles count={100} scale={[10, 10, 10]} size={3} speed={0.4} opacity={0.8} color="#ffffff" />

      <Environment preset="night" />
    </>
  )
}

export default function ContactBackground() {
  return (
    <div className="fixed inset-0 -z-10 pointer-events-none">
      <Suspense fallback={null}>
        <Canvas camera={{ position: [0, 0, 10], fov: 40 }} dpr={[1, 1.5]} gl={{ antialias: true, alpha: true }}>
          <Scene />
          <EffectComposer>
            <Bloom intensity={0.4} luminanceThreshold={0.2} luminanceSmoothing={0.9} />
          </EffectComposer>
        </Canvas>
      </Suspense>
    </div>
  )
}
