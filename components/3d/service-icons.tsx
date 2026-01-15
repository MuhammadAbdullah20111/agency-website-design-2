"use client"

import { useRef, Suspense } from "react"
import { Canvas, useFrame } from "@react-three/fiber"
import { Float, MeshDistortMaterial, RoundedBox } from "@react-three/drei"
import type * as THREE from "three"

function WebDevIcon() {
  const groupRef = useRef<THREE.Group>(null)

  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.y = state.clock.elapsedTime * 0.5
    }
  })

  return (
    <Float speed={2} rotationIntensity={0.3} floatIntensity={0.5}>
      <group ref={groupRef}>
        <RoundedBox args={[1.2, 1.2, 1.2]} radius={0.1} smoothness={4}>
          <MeshDistortMaterial color="#a855f7" roughness={0.2} metalness={0.8} distort={0.2} speed={2} />
        </RoundedBox>
        <mesh position={[0, 0, 0.65]}>
          <planeGeometry args={[0.8, 0.8]} />
          <meshStandardMaterial color="#1a1a1a" />
        </mesh>
      </group>
    </Float>
  )
}

function MobileIcon() {
  const groupRef = useRef<THREE.Group>(null)

  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.8) * 0.3
    }
  })

  return (
    <Float speed={2} rotationIntensity={0.3} floatIntensity={0.5}>
      <group ref={groupRef}>
        <RoundedBox args={[0.7, 1.4, 0.1]} radius={0.08} smoothness={4}>
          <meshStandardMaterial color="#c084fc" roughness={0.1} metalness={0.9} />
        </RoundedBox>
        <mesh position={[0, 0, 0.06]}>
          <planeGeometry args={[0.55, 1.1]} />
          <meshStandardMaterial color="#1a1a1a" emissive="#a855f7" emissiveIntensity={0.1} />
        </mesh>
      </group>
    </Float>
  )
}

function DesignIcon() {
  const meshRef = useRef<THREE.Mesh>(null)

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.z = state.clock.elapsedTime * 0.3
      meshRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.5) * 0.2
    }
  })

  return (
    <Float speed={2} rotationIntensity={0.4} floatIntensity={0.5}>
      <mesh ref={meshRef}>
        <torusKnotGeometry args={[0.5, 0.2, 128, 32, 2, 3]} />
        <MeshDistortMaterial color="#e879f9" roughness={0.15} metalness={0.85} distort={0.15} speed={3} />
      </mesh>
    </Float>
  )
}

function SaasIcon() {
  const groupRef = useRef<THREE.Group>(null)

  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.y = state.clock.elapsedTime * 0.4
    }
  })

  return (
    <Float speed={2} rotationIntensity={0.3} floatIntensity={0.5}>
      <group ref={groupRef}>
        <mesh position={[0, 0.3, 0]}>
          <torusGeometry args={[0.6, 0.08, 16, 32]} />
          <meshStandardMaterial color="#d946ef" roughness={0.2} metalness={0.8} />
        </mesh>
        <mesh position={[0, 0, 0]}>
          <torusGeometry args={[0.5, 0.06, 16, 32]} />
          <meshStandardMaterial color="#a855f7" roughness={0.2} metalness={0.8} />
        </mesh>
        <mesh position={[0, -0.3, 0]}>
          <torusGeometry args={[0.4, 0.05, 16, 32]} />
          <meshStandardMaterial color="#c084fc" roughness={0.2} metalness={0.8} />
        </mesh>
        <mesh position={[0, 0, 0]}>
          <cylinderGeometry args={[0.1, 0.1, 0.8, 16]} />
          <meshStandardMaterial color="#a855f7" roughness={0.2} metalness={0.8} />
        </mesh>
      </group>
    </Float>
  )
}

function Scene({ type }: { type: "web" | "mobile" | "design" | "saas" }) {
  return (
    <>
      <ambientLight intensity={0.5} />
      <pointLight position={[3, 3, 3]} intensity={1} color="#a855f7" />
      <pointLight position={[-3, -3, -3]} intensity={0.5} color="#e879f9" />

      {type === "web" && <WebDevIcon />}
      {type === "mobile" && <MobileIcon />}
      {type === "design" && <DesignIcon />}
      {type === "saas" && <SaasIcon />}
    </>
  )
}

export default function ServiceIcon({ type }: { type: "web" | "mobile" | "design" | "saas" }) {
  return (
    <div className="w-16 h-16">
      <Suspense fallback={<div className="w-full h-full bg-primary/20 rounded-lg animate-pulse" />}>
        <Canvas camera={{ position: [0, 0, 3], fov: 45 }} dpr={[1, 2]} gl={{ antialias: true, alpha: true }}>
          <Scene type={type} />
        </Canvas>
      </Suspense>
    </div>
  )
}
