import type React from "react"
import { LiveBackground } from "./live-background"

interface CinematicScreenProps {
  topLabel: string
  bottomLabel: string
  variant?: "network" | "orbital" | "grid" | "flow"
  center?: React.ReactNode
  overlays?: string[]
  className?: string
  aspect?: string
}

/**
 * A large cinematic technology display panel with corner UI markers,
 * a live animated environment and top/bottom status labels.
 */
export function CinematicScreen({
  topLabel,
  bottomLabel,
  variant = "orbital",
  center,
  overlays = ["01 SYSTEM VIEW", "02 ENVIRONMENT", "03 ANALYSIS", "04 EXPLORATION"],
  className = "",
  aspect = "aspect-[16/10]",
}: CinematicScreenProps) {
  return (
    <div
      className={`relative w-full overflow-hidden rounded-2xl border border-gold/20 bg-card ${aspect} ${className}`}
    >
      <LiveBackground variant={variant} />

      {/* Corner markers */}
      <span className="absolute left-4 top-4 h-4 w-4 border-l border-t border-gold/50" />
      <span className="absolute right-4 top-4 h-4 w-4 border-r border-t border-gold/50" />
      <span className="absolute bottom-4 left-4 h-4 w-4 border-b border-l border-gold/50" />
      <span className="absolute bottom-4 right-4 h-4 w-4 border-b border-r border-gold/50" />

      {/* Top label */}
      <div className="absolute inset-x-0 top-0 flex items-center justify-between px-6 py-5">
        <span className="text-[0.6rem] font-medium tracking-label text-gold/90 uppercase">{topLabel}</span>
        <span className="flex items-center gap-2 text-[0.6rem] font-medium tracking-label text-muted-foreground uppercase">
          <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-gold" />
          Live
        </span>
      </div>

      {/* Center content */}
      {center && (
        <div className="absolute inset-0 flex items-center justify-center p-8 text-center">{center}</div>
      )}

      {/* Overlays row */}
      <div className="absolute inset-x-0 bottom-0 flex flex-col gap-3 px-6 py-5">
        <div className="hidden flex-wrap gap-x-6 gap-y-1 sm:flex">
          {overlays.map((o) => (
            <span key={o} className="text-[0.58rem] font-medium tracking-label text-muted-foreground/70 uppercase">
              {o}
            </span>
          ))}
        </div>
        <span className="text-[0.6rem] font-medium tracking-label text-gold/80 uppercase">{bottomLabel}</span>
      </div>
    </div>
  )
}
