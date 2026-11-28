"use client"

import { useRef } from "react"
import { motion } from "motion/react"
import { ArrowRight, CheckCircle2 } from "lucide-react"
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

const fieldBase =
  "w-full rounded-xl border border-white/10 bg-[#0a0a0c] px-4 py-3.5 text-sm text-foreground placeholder:text-muted-foreground/60 outline-none transition-colors focus:border-gold/60 focus:ring-1 focus:ring-gold/40"

const labelBase = "mb-2 block text-[0.7rem] font-medium tracking-label text-gold/80 uppercase"

export function ContactForm() {
  const formRef = useRef<HTMLFormElement>(null)

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()

    const formData = new FormData(event.currentTarget)

    const name = String(formData.get("name") || "")
    const company = String(formData.get("company") || "")
    const email = String(formData.get("email") || "")
    const phone = String(formData.get("phone") || "")
    const lookingFor = String(formData.get("lookingFor") || "")
    const budget = String(formData.get("budget") || "Not specified")
    const message = String(formData.get("message") || "")

    const subject = encodeURIComponent(`DextraSpark Enquiry - ${lookingFor}`)

    const body = encodeURIComponent(
      `Hello DextraSpark Team,

I would like to make an enquiry.

Name: ${name}
Business / Company: ${company || "Not provided"}
Email: ${email}
Phone: ${phone || "Not provided"}
Service: ${lookingFor}
Budget: ${budget}

Message:
${message}

Regards,
${name}`,
    )

    window.open(
   `https://mail.google.com/mail/?view=cm&fs=1&to=wmahes991@gmail.com&su=${subject}&body=${body}`,
   "_blank",
   )

    formRef.current?.reset()
  }

  return (
    <form ref={formRef} onSubmit={handleSubmit} className="flex flex-col gap-6">
      {/* Honeypot */}
      <input
        type="text"
        name="company_website"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        className="absolute left-[-9999px] h-0 w-0 opacity-0"
      />

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className={labelBase}>
            Full Name *
          </label>
          <input id="name" name="name" required placeholder="Your name" className={fieldBase} />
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
            className={fieldBase}
          />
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
          <select id="lookingFor" name="lookingFor" required defaultValue="" className={cn(fieldBase, "appearance-none")}>
            <option value="" disabled>
              Select a service
            </option>
            {SERVICES.map((s) => (
              <option key={s} value={s} className="bg-[#0a0a0c]">
                {s}
              </option>
            ))}
          </select>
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
          className={cn(fieldBase, "resize-none")}
        />
      </div>

      <div className="mt-2 flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-xs text-muted-foreground">We'll only use your details to respond to your enquiry.</p>

        <button
          type="submit"
          className="group inline-flex items-center justify-center gap-2 rounded-full bg-gold px-8 py-3.5 text-xs font-semibold tracking-label text-black uppercase transition-all duration-300 hover:bg-gold-soft"
        >
          Send Enquiry
          <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
        </button>
      </div>
    </form>
  )
}