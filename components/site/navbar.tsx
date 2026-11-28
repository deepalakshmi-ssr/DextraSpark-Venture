"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import Image from "next/image"
import { usePathname } from "next/navigation"
import { AnimatePresence, motion } from "motion/react"
import { ArrowRight, ChevronDown, Menu, X } from "lucide-react"
import { NAV_LINKS, VENTURE_LINKS } from "@/lib/site"
import { cn } from "@/lib/utils"

export function Navbar() {
  const pathname = usePathname()
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const [venturesOpen, setVenturesOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  useEffect(() => {
    setOpen(false)
  }, [pathname])

  const isActive = (href: string) => pathname === href || (href !== "/" && pathname.startsWith(href))

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-500",
        scrolled
          ? "border-b border-gold/15 bg-background/80 backdrop-blur-xl"
          : "border-b border-transparent bg-transparent",
      )}
    >
      <nav className="mx-auto flex h-18 max-w-7xl items-center justify-between px-5 py-4 md:px-8">
        <Link href="/" className="flex items-center gap-3" aria-label="DextraSpark home">
          <Image
            src="/dextraspark-logo.png"
            alt="DextraSpark"
            width={160}
            height={72}
            priority
            className="h-9 w-auto object-contain md:h-10"
          />
        </Link>

        {/* Desktop nav */}
        <div className="hidden items-center gap-1 lg:flex">
          {NAV_LINKS.map((link) =>
            link.label === "Ventures" ? (
              <div
                key={link.href}
                className="relative"
                onMouseEnter={() => setVenturesOpen(true)}
                onMouseLeave={() => setVenturesOpen(false)}
              >
                <Link
                  href={link.href}
                  className={cn(
                    "flex items-center gap-1 rounded-full px-4 py-2 text-xs font-medium tracking-label uppercase transition-colors",
                    isActive(link.href) ? "text-gold" : "text-muted-foreground hover:text-foreground",
                  )}
                >
                  {link.label}
                  <ChevronDown className="h-3 w-3" />
                </Link>
                <AnimatePresence>
                  {venturesOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 8 }}
                      transition={{ duration: 0.2 }}
                      className="absolute left-1/2 top-full w-48 -translate-x-1/2 pt-3"
                    >
                      <div className="overflow-hidden rounded-xl border border-gold/15 bg-card/95 p-1.5 backdrop-blur-xl">
                        {VENTURE_LINKS.map((v) => (
                          <Link
                            key={v.href}
                            href={v.href}
                            className={cn(
                              "block rounded-lg px-3 py-2 text-xs font-medium tracking-wide transition-colors",
                              isActive(v.href)
                                ? "bg-gold/10 text-gold"
                                : "text-muted-foreground hover:bg-white/5 hover:text-foreground",
                            )}
                          >
                            {v.label}
                          </Link>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ) : (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "relative rounded-full px-4 py-2 text-xs font-medium tracking-label uppercase transition-colors",
                  isActive(link.href) ? "text-gold" : "text-muted-foreground hover:text-foreground",
                )}
              >
                {link.label}
                {isActive(link.href) && (
                  <motion.span
                    layoutId="nav-active"
                    className="absolute inset-x-4 -bottom-0.5 h-px bg-gold"
                  />
                )}
              </Link>
            ),
          )}
        </div>

        <div className="flex items-center gap-3">
          <Link
            href="/contact"
            className="hidden items-center gap-2 rounded-full border border-gold/40 px-5 py-2.5 text-xs font-semibold tracking-label text-gold uppercase transition-all hover:bg-gold hover:text-black sm:inline-flex"
          >
            Let&apos;s Build
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>

          <button
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-gold/20 text-foreground lg:hidden"
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </nav>

      {/* Mobile menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden border-t border-gold/10 bg-background/95 backdrop-blur-xl lg:hidden"
          >
            <div className="flex flex-col px-5 py-4">
              {[...NAV_LINKS, { label: "MOVA", href: "/ventures/mova" }].map((link, i) => (
                <motion.div
                  key={link.href}
                  initial={{ opacity: 0, x: -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.05 * i }}
                >
                  <Link
                    href={link.href}
                    className={cn(
                      "block border-b border-white/5 py-3.5 text-sm font-medium tracking-wide",
                      isActive(link.href) ? "text-gold" : "text-foreground",
                    )}
                  >
                    {link.label}
                  </Link>
                </motion.div>
              ))}
              <Link
                href="/contact"
                className="mt-5 inline-flex items-center justify-center gap-2 rounded-full bg-gold px-5 py-3 text-xs font-semibold tracking-label text-black uppercase"
              >
                Let&apos;s Build
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
