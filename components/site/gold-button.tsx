import type React from "react"
import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { cn } from "@/lib/utils"

interface BaseProps {
  children: React.ReactNode
  variant?: "solid" | "outline" | "ghost"
  withArrow?: boolean
  className?: string
}

const styles = {
  base: "group inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-xs font-semibold tracking-label uppercase transition-all duration-300",
  solid:
    "bg-gold text-black hover:bg-gold-soft shadow-[0_0_0_1px_rgba(212,175,55,0.4)] hover:shadow-[0_8px_30px_-8px_rgba(212,175,55,0.6)]",
  outline: "border border-gold/40 text-gold hover:border-gold hover:bg-gold/10",
  ghost: "text-gold/80 hover:text-gold",
} as const

function Inner({ children, withArrow }: { children: React.ReactNode; withArrow?: boolean }) {
  return (
    <>
      <span>{children}</span>
      {withArrow && <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />}
    </>
  )
}

export function GoldLink({
  href,
  children,
  variant = "solid",
  withArrow = true,
  className,
}: BaseProps & { href: string }) {
  return (
    <Link href={href} className={cn(styles.base, styles[variant], className)}>
      <Inner withArrow={withArrow}>{children}</Inner>
    </Link>
  )
}

export function GoldButton({
  children,
  variant = "solid",
  withArrow = false,
  className,
  ...props
}: BaseProps & React.ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button className={cn(styles.base, styles[variant], className)} {...props}>
      <Inner withArrow={withArrow}>{children}</Inner>
    </button>
  )
}
