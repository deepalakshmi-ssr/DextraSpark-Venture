import type React from "react"
import { Reveal } from "./reveal"

interface SectionHeaderProps {
  index?: string
  label?: string
  title: React.ReactNode
  description?: React.ReactNode
  align?: "left" | "center"
  className?: string
}

export function SectionHeader({
  index,
  label,
  title,
  description,
  align = "left",
  className = "",
}: SectionHeaderProps) {
  const alignment = align === "center" ? "items-center text-center mx-auto" : "items-start text-left"
  return (
    <Reveal className={`flex max-w-3xl flex-col ${alignment} ${className}`}>
      {(index || label) && (
        <div className="mb-5 flex items-center gap-3 text-xs font-medium tracking-label text-gold uppercase">
          {index && <span className="tabular-nums">{index}</span>}
          {index && label && <span className="h-px w-8 bg-gold/50" />}
          {label && <span>{label}</span>}
        </div>
      )}
      <h2 className="font-serif text-4xl leading-[1.05] tracking-tight text-foreground sm:text-5xl md:text-6xl">
        {title}
      </h2>
      {description && (
        <p className="mt-6 max-w-2xl text-base leading-relaxed text-muted-foreground md:text-lg">{description}</p>
      )}
    </Reveal>
  )
}
