"use client"

import { useActionState, useEffect, useRef } from "react"
import { useFormStatus } from "react-dom"
import { motion } from "motion/react"
import { ArrowRight, CheckCircle2, Loader2 } from "lucide-react"
import { submitEnquiry, type ContactState } from "@/app/actions/contact"
import { cn } from "@/lib/utils"

const SERVICES = [
  "Technology Solution",
  "Product Development",
  "Venture Development",
  "Research & Innovation",
  "Website / Digital Platform",
  "AI / Machine Learning",
  "Computer Vision",
  "IoT / Connected System",
  "Robotics / Automation",
  "Other",
]

const BUDGETS = [
  "Not decided yet",
  "Under ₹5,000",
  "₹5,000 – ₹25,000",
  "₹25,000 – ₹1,00,000",
  "₹1,00,000+",
  "Discuss with us",
]

const initialState: ContactState = { status: "idle" }

const fieldBase =
  "w-full rounded-xl border border-white/10 bg-[#0a0a0c] px-4 py-3.5 text-sm text-foreground placeholder:text-muted-foreground/60 outline-none transition-colors focus:border-gold/60 focus:ring-1 focus:ring-gold/40"

const labelBase = "mb-2 block text-[0.7rem] font-medium tracking-label text-gold/80 uppercase"

function SubmitButton() {
  const { pending } = useFormStatus()
  return (
    <button
      type="submit"
      disabled={pending}
      className="group inline-flex items-center justify-center gap-2 rounded-full bg-gold px-8 py-3.5 text-xs font-semibold tracking-label text-black uppercase transition-all duration-300 hover:bg-gold-soft disabled:cursor-not-allowed disabled:opacity-60"
    >
      {pending ? (
        <>
          <Loader2 className="h-4 w-4 animate-spin" />
          Sending
        </>
      ) : (
        <>
          Send Enquiry
          <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
        </>
      )}
    </button>
  )
}

export function ContactForm() {
  const [state, formAction] = useActionState(submitEnquiry, initialState)
  const formRef = useRef<HTMLFormElement>(null)

  useEffect(() => {
    if (state.status === "success") {
      formRef.current?.reset()
    }
  }, [state.status])

  if (state.status === "success") {
    return (
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col items-center justify-center rounded-2xl border border-gold/25 bg-card p-12 text-center"
      >
        <div className="flex h-16 w-16 items-center justify-center rounded-full border border-gold/40 bg-gold/10">
          <CheckCircle2 className="h-8 w-8 text-gold" />
        </div>
        <h3 className="mt-6 font-serif text-3xl text-foreground">Enquiry received.</h3>
        <p className="mt-3 max-w-md leading-relaxed text-muted-foreground">
          Thank you for reaching out to DextraSpark. Your enquiry has been sent to our team and we will get back to you
          shortly.
        </p>
      </motion.div>
    )
  }

  const errors = state.errors ?? {}

  return (
    <form ref={formRef} action={formAction} className="flex flex-col gap-6">
      {/* Honeypot */}
      <input
        type="text"
        name="company_website"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        className="absolute left-[-9999px] h-0 w-0 opacity-0"
      />

      {state.status === "error" && state.message && (
        <div className="rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-300">
          {state.message}
        </div>
      )}

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className={labelBase}>
            Full Name *
          </label>
          <input id="name" name="name" required placeholder="Your name" className={cn(fieldBase, errors.name && "border-red-500/50")} />
          {errors.name && <p className="mt-1.5 text-xs text-red-400">{errors.name}</p>}
        </div>
        <div>
          <label htmlFor="company" className={labelBase}>
            Business / Company
          </label>
          <input id="company" name="company" placeholder="Company name (optional)" className={fieldBase} />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
        <div>
          <label htmlFor="email" className={labelBase}>
            Email *
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            placeholder="you@example.com"
            className={cn(fieldBase, errors.email && "border-red-500/50")}
          />
          {errors.email && <p className="mt-1.5 text-xs text-red-400">{errors.email}</p>}
        </div>
        <div>
          <label htmlFor="phone" className={labelBase}>
            Phone
          </label>
          <input id="phone" name="phone" type="tel" placeholder="Phone number (optional)" className={fieldBase} />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
        <div>
          <label htmlFor="lookingFor" className={labelBase}>
            What are you looking for? *
          </label>
          <select
            id="lookingFor"
            name="lookingFor"
            required
            defaultValue=""
            className={cn(fieldBase, "appearance-none", errors.lookingFor && "border-red-500/50")}
          >
            <option value="" disabled>
              Select a service
            </option>
            {SERVICES.map((s) => (
              <option key={s} value={s} className="bg-[#0a0a0c]">
                {s}
              </option>
            ))}
          </select>
          {errors.lookingFor && <p className="mt-1.5 text-xs text-red-400">{errors.lookingFor}</p>}
        </div>
        <div>
          <label htmlFor="budget" className={labelBase}>
            Budget Range
          </label>
          <select id="budget" name="budget" defaultValue="" className={cn(fieldBase, "appearance-none")}>
            <option value="" disabled>
              Select a range
            </option>
            {BUDGETS.map((b) => (
              <option key={b} value={b} className="bg-[#0a0a0c]">
                {b}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <label htmlFor="message" className={labelBase}>
          Tell us about the problem *
        </label>
        <textarea
          id="message"
          name="message"
          required
          rows={5}
          placeholder="Describe the problem you're trying to solve, what you need, and any details that help us understand it."
          className={cn(fieldBase, "resize-none", errors.message && "border-red-500/50")}
        />
        {errors.message && <p className="mt-1.5 text-xs text-red-400">{errors.message}</p>}
      </div>

      <div className="mt-2 flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-xs text-muted-foreground">We&apos;ll only use your details to respond to your enquiry.</p>
        <SubmitButton />
      </div>
    </form>
  )
}
