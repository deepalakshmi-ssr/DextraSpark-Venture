"use client"

import { useEffect, useState } from "react"
import { usePathname } from "next/navigation"
import Image from "next/image"
import { AnimatePresence, motion } from "motion/react"

export function CinematicIntro() {
  const pathname = usePathname()
  const [show, setShow] = useState(false)
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
    // Only play on first visit to the home route within a session.
    if (pathname !== "/") return
    const seen = sessionStorage.getItem("ds-intro-seen")
    if (seen) return
    setShow(true)
    document.body.style.overflow = "hidden"
    const t = setTimeout(() => dismiss(), 3200)
    return () => clearTimeout(t)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const dismiss = () => {
    sessionStorage.setItem("ds-intro-seen", "1")
    document.body.style.overflow = ""
    setShow(false)
  }

  if (!mounted) return null

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#040405]"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        >
          {/* Radial gold glow */}
          <motion.div
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(212,175,55,0.14),transparent_60%)]"
            initial={{ opacity: 0 }}
            animate={{ opacity: [0, 1, 0.6] }}
            transition={{ duration: 2.4, ease: "easeInOut" }}
          />

          {/* Expanding technical ring */}
          <motion.div
            className="pointer-events-none absolute rounded-full border border-gold/30"
            initial={{ width: 120, height: 120, opacity: 0 }}
            animate={{ width: 420, height: 420, opacity: [0, 0.6, 0] }}
            transition={{ duration: 2.6, ease: "easeOut" }}
          />
          <motion.div
            className="pointer-events-none absolute rounded-full border border-gold/15"
            initial={{ width: 200, height: 200, opacity: 0 }}
            animate={{ width: 640, height: 640, opacity: [0, 0.4, 0] }}
            transition={{ duration: 3, ease: "easeOut" }}
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.9, filter: "blur(8px)" }}
            animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
            transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 flex flex-col items-center"
          >
            <Image
              src="/dextraspark-logo.png"
              alt="DextraSpark"
              width={420}
              height={190}
              priority
              className="h-auto w-64 object-contain md:w-80"
            />
            <motion.div
              initial={{ scaleX: 0, opacity: 0 }}
              animate={{ scaleX: 1, opacity: 1 }}
              transition={{ duration: 1, delay: 0.9, ease: [0.22, 1, 0.36, 1] }}
              className="mt-6 h-px w-52 gold-hairline md:w-64"
            />
            <motion.p
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 1.2 }}
              className="mt-5 text-[0.7rem] font-medium tracking-[0.4em] text-gold/90 uppercase"
            >
              Innovate. Create. Illuminate.
            </motion.p>
          </motion.div>

          <button
            onClick={dismiss}
            className="absolute bottom-8 right-8 z-10 text-[0.65rem] font-medium tracking-label text-muted-foreground uppercase transition-colors hover:text-gold"
          >
            Skip Intro
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
