import type React from "react"
import { LiveBackground } from "./live-background"
import { Reveal } from "./reveal"

interface PageHeroProps {
  label: string
  title: React.ReactNode
  description?: React.ReactNode
  variant?: "network" | "orbital" | "grid" | "flow"
  children?: React.ReactNode
}

export function PageHero({ label, title, description, variant = "network", children }: PageHeroProps) {
  return (
    <section className="relative flex min-h-[72vh] items-center overflow-hidden pt-28 pb-16">
      <LiveBackground variant={variant} />
      <div className="relative z-10 mx-auto w-full max-w-7xl px-5 md:px-8">
        <div className="max-w-4xl">
          <Reveal>
            <span className="inline-flex items-center gap-3 text-xs font-medium tracking-label text-gold uppercase">
              <span className="h-px w-8 bg-gold/60" />
              {label}
            </span>
          </Reveal>
          <Reveal delay={0.1}>
            <h1 className="mt-6 font-serif text-5xl leading-[1.02] tracking-tight text-foreground sm:text-6xl md:text-7xl lg:text-[5.25rem]">
              {title}
            </h1>
          </Reveal>
          {description && (
            <Reveal delay={0.2}>
              <p className="mt-7 max-w-2xl text-base leading-relaxed text-muted-foreground md:text-lg">
                {description}
              </p>
            </Reveal>
          )}
          {children && (
            <Reveal delay={0.3}>
              <div className="mt-10 flex flex-wrap items-center gap-4">{children}</div>
            </Reveal>
          )}
        </div>
      </div>
    </section>
  )
}
