"use client"

import { useEffect, useState } from "react"

export function LoadingScreen() {
  const [progress, setProgress] = useState(0)
  const [isComplete, setIsComplete] = useState(false)

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval)
          setTimeout(() => setIsComplete(true), 300)
          return 100
        }
        return prev + Math.random() * 15
      })
    }, 100)

    return () => clearInterval(interval)
  }, [])

  if (isComplete) return null

  return (
    <div
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-background"
      style={{
        opacity: progress >= 100 ? 0 : 1,
        pointerEvents: progress >= 100 ? "none" : "auto",
        transition: "opacity 0.5s ease-out",
      }}
    >
      <div className="mb-8">
        <span className="text-2xl font-bold tracking-tight">
          Build<span className="text-primary">Studio</span>
        </span>
      </div>

      <div className="w-48 h-[2px] bg-border overflow-hidden">
        <div
          className="h-full bg-primary"
          style={{
            width: `${Math.min(progress, 100)}%`,
            transition: "width 0.1s ease-out",
          }}
        />
      </div>

      <div className="mt-4 text-sm text-muted-foreground font-mono">{Math.min(Math.round(progress), 100)}%</div>
    </div>
  )
}
