"use client"

import { useEffect, useRef } from "react"

type Variant = "network" | "orbital" | "grid" | "flow"

interface LiveBackgroundProps {
  variant?: Variant
  className?: string
}

/**
 * Canvas-based living technology background. Subtle gold particles, connective
 * lines and drifting motion. Respects prefers-reduced-motion by rendering a
 * single static frame.
 */
export function LiveBackground({ variant = "network", className = "" }: LiveBackgroundProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext("2d")
    if (!ctx) return

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    let width = 0
    let height = 0
    let dpr = Math.min(window.devicePixelRatio || 1, 2)
    let raf = 0

    const count = variant === "grid" ? 46 : 60
    const particles: {
      x: number
      y: number
      vx: number
      vy: number
      r: number
      a: number
    }[] = []

    const rand = (min: number, max: number) => Math.random() * (max - min) + min

    const seed = () => {
      particles.length = 0
      for (let i = 0; i < count; i++) {
        particles.push({
          x: Math.random() * width,
          y: Math.random() * height,
          vx: rand(-0.18, 0.18),
          vy: rand(-0.18, 0.18),
          r: rand(0.6, 1.9),
          a: rand(0.25, 0.9),
        })
      }
    }

    const resize = () => {
      const parent = canvas.parentElement
      width = parent ? parent.clientWidth : window.innerWidth
      height = parent ? parent.clientHeight : window.innerHeight
      dpr = Math.min(window.devicePixelRatio || 1, 2)
      canvas.width = width * dpr
      canvas.height = height * dpr
      canvas.style.width = `${width}px`
      canvas.style.height = `${height}px`
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      seed()
    }

    const linkDist = variant === "orbital" ? 150 : 130

    const draw = () => {
      ctx.clearRect(0, 0, width, height)

      // connective lines
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i]
        for (let j = i + 1; j < particles.length; j++) {
          const q = particles[j]
          const dx = p.x - q.x
          const dy = p.y - q.y
          const dist = Math.hypot(dx, dy)
          if (dist < linkDist) {
            const o = (1 - dist / linkDist) * 0.16
            ctx.strokeStyle = `rgba(212, 175, 55, ${o})`
            ctx.lineWidth = 0.6
            ctx.beginPath()
            ctx.moveTo(p.x, p.y)
            ctx.lineTo(q.x, q.y)
            ctx.stroke()
          }
        }
      }

      // nodes
      for (const p of particles) {
        ctx.beginPath()
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(232, 207, 143, ${p.a * 0.7})`
        ctx.fill()

        if (!reduceMotion) {
          p.x += p.vx
          p.y += p.vy
          if (p.x < 0 || p.x > width) p.vx *= -1
          if (p.y < 0 || p.y > height) p.vy *= -1
        }
      }
    }

    const loop = () => {
      draw()
      raf = requestAnimationFrame(loop)
    }

    resize()
    window.addEventListener("resize", resize)

    if (reduceMotion) {
      draw()
    } else {
      loop()
    }

    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener("resize", resize)
    }
  }, [variant])

  return (
    <div className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`} aria-hidden="true">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_-10%,rgba(212,175,55,0.10),transparent_55%)]" />
      <canvas ref={canvasRef} className="absolute inset-0 h-full w-full opacity-70" />
      <div className="noise-veil absolute inset-0 opacity-40" />
      <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-background to-transparent" />
    </div>
  )
}
