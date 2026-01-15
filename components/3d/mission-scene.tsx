"use client"

import { useRef, useMemo, Suspense } from "react"
import { Canvas, useFrame } from "@react-three/fiber"
import { Float, Sphere, Environment } from "@react-three/drei"
import { EffectComposer, Bloom } from "@react-three/postprocessing"
import * as THREE from "three"

function ConnectedNodes() {
  const groupRef = useRef<THREE.Group>(null)

  const nodes = useMemo(
    () => [
      { pos: [0, 0, 0] as [number, number, number], size: 0.3 },
      { pos: [1.5, 1, 0.5] as [number, number, number], size: 0.2 },
      { pos: [-1.5, 0.8, -0.5] as [number, number, number], size: 0.25 },
      { pos: [0.5, -1.2, 0.3] as [number, number, number], size: 0.2 },
      { pos: [-1, -0.5, 1] as [number, number, number], size: 0.15 },
      { pos: [1.2, -0.3, -1] as [number, number, number], size: 0.18 },
      { pos: [-0.5, 1.5, -0.8] as [number, number, number], size: 0.22 },
    ],
    [],
  )

  const connections = useMemo(() => {
    const lines: [number, number][] = [
      [0, 1],
      [0, 2],
      [0, 3],
      [0, 4],
      [0, 5],
      [0, 6],
      [1, 2],
      [2, 6],
      [3, 4],
      [4, 5],
      [5, 1],
      [3, 5],
    ]
    return lines
  }, [])

  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.y = state.clock.elapsedTime * 0.15
      groupRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.1) * 0.1
    }
  })

  return (
    <group ref={groupRef}>
      {nodes.map((node, i) => (
        <Float key={i} speed={1.5} rotationIntensity={0.2} floatIntensity={0.5}>
          <Sphere args={[node.size, 32, 32]} position={node.pos}>
            <meshStandardMaterial
              color={i === 0 ? "#a855f7" : "#c084fc"}
              emissive={i === 0 ? "#a855f7" : "#c084fc"}
              emissiveIntensity={0.5}
              roughness={0.2}
              metalness={0.8}
            />
          </Sphere>
        </Float>
      ))}

      {connections.map(([start, end], i) => {
        const startPos = new THREE.Vector3(...nodes[start].pos)
        const endPos = new THREE.Vector3(...nodes[end].pos)
        const midPoint = new THREE.Vector3().addVectors(startPos, endPos).multiplyScalar(0.5)
        const direction = new THREE.Vector3().subVectors(endPos, startPos)
        const length = direction.length()

        const quaternion = new THREE.Quaternion()
        quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), direction.clone().normalize())

        return (
          <mesh key={i} position={midPoint} quaternion={quaternion}>
            <cylinderGeometry args={[0.02, 0.02, length, 8]} />
            <meshStandardMaterial
              color="#a855f7"
              emissive="#a855f7"
              emissiveIntensity={0.3}
              transparent
              opacity={0.6}
            />
          </mesh>
        )
      })}
    </group>
  )
}

function OrbitingRing({ radius, speed, color }: { radius: number; speed: number; color: string }) {
  const ringRef = useRef<THREE.Mesh>(null)

  useFrame((state) => {
    if (ringRef.current) {
      ringRef.current.rotation.z = state.clock.elapsedTime * speed
    }
  })

  return (
    <mesh ref={ringRef} rotation={[Math.PI / 2, 0, 0]}>
      <torusGeometry args={[radius, 0.02, 16, 100]} />
      <meshStandardMaterial color={color} emissive={color} emissiveIntensity={0.5} transparent opacity={0.4} />
    </mesh>
  )
}

function Scene() {
  return (
    <>
      <ambientLight intensity={0.3} />
      <pointLight position={[5, 5, 5]} intensity={1} color="#a855f7" />
      <pointLight position={[-5, -5, -5]} intensity={0.5} color="#e879f9" />

      <ConnectedNodes />
      <OrbitingRing radius={2.5} speed={0.2} color="#a855f7" />
      <OrbitingRing radius={3} speed={-0.15} color="#c084fc" />

      <Environment preset="night" />
    </>
  )
}

function LoadingFallback() {
  return (
    <div className="absolute inset-0 flex items-center justify-center">
      <div className="w-32 h-32 bg-gradient-to-r from-primary/30 to-accent/30 rounded-full blur-2xl animate-pulse" />
    </div>
  )
}

export default function MissionScene() {
  return (
    <div className="absolute inset-0">
      <Suspense fallback={<LoadingFallback />}>
        <Canvas camera={{ position: [0, 0, 6], fov: 45 }} dpr={[1, 2]} gl={{ antialias: true, alpha: true }}>
          <Scene />
          <EffectComposer>
            <Bloom intensity={0.4} luminanceThreshold={0.3} luminanceSmoothing={0.9} />
          </EffectComposer>
        </Canvas>
      </Suspense>
    </div>
  )
}
