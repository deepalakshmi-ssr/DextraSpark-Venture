"use client"

import type React from "react"
import { usePathname } from "next/navigation"
import { AnimatePresence, motion } from "motion/react"

const labelFor = (path: string) => {
  if (path === "/") return "HOME"
  const seg = path.split("/").filter(Boolean)
  return seg[seg.length - 1].replace(/-/g, " ").toUpperCase()
}

export function RouteTransition({ children }: { children: React.ReactNode }) {
  const pathname = usePathname()

  return (
    <AnimatePresence mode="wait">
      <motion.div key={pathname}>
        {/* Cinematic overlay wipe on route change */}
        <motion.div
          className="pointer-events-none fixed inset-0 z-[90] flex items-center justify-center bg-[#040405]"
          initial={{ opacity: 1 }}
          animate={{ opacity: 0 }}
          exit={{ opacity: 1 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="flex flex-col items-center gap-4">
            <motion.div
              className="h-px w-40 gold-hairline"
              initial={{ scaleX: 0.2, opacity: 0.4 }}
              animate={{ scaleX: 1, opacity: 1 }}
              transition={{ duration: 0.5 }}
            />
            <div className="flex items-center gap-2 text-[0.6rem] font-medium tracking-[0.4em] text-gold/70 uppercase">
              <span>DextraSpark</span>
              <span className="text-gold/40">/</span>
              <span>{labelFor(pathname)}</span>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
        >
          {children}
        </motion.div>
      </motion.div>
    </AnimatePresence>
  )
}
