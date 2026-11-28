"use server"

import { Resend } from "resend"

const DESTINATION = "wmahes991@gmail.com"

export interface ContactState {
  status: "idle" | "success" | "error"
  message?: string
  errors?: Record<string, string>
}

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

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

function esc(input: string) {
  return input
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
}

export async function submitEnquiry(_prev: ContactState, formData: FormData): Promise<ContactState> {
  // Honeypot — bots fill hidden fields.
  if ((formData.get("company_website") as string)?.trim()) {
    return { status: "success" }
  }

  const name = ((formData.get("name") as string) || "").trim()
  const company = ((formData.get("company") as string) || "").trim()
  const email = ((formData.get("email") as string) || "").trim()
  const phone = ((formData.get("phone") as string) || "").trim()
  const lookingFor = ((formData.get("lookingFor") as string) || "").trim()
  const budget = ((formData.get("budget") as string) || "").trim()
  const message = ((formData.get("message") as string) || "").trim()

  const errors: Record<string, string> = {}
  if (name.length < 2) errors.name = "Please enter your full name."
  if (!EMAIL_RE.test(email)) errors.email = "Please enter a valid email address."
  if (!lookingFor || !SERVICES.includes(lookingFor)) errors.lookingFor = "Please select what you are looking for."
  if (message.length < 10) errors.message = "Please share at least a few details (10+ characters)."
  if (message.length > 4000) errors.message = "Message is too long."
  if (budget && !BUDGETS.includes(budget)) errors.budget = "Invalid budget selection."

  if (Object.keys(errors).length > 0) {
    return { status: "error", message: "Please correct the highlighted fields.", errors }
  }

  const apiKey = process.env.RESEND_API_KEY
  if (!apiKey) {
    return { status: "error", message: "Email service is not configured. Please try again later." }
  }

  const resend = new Resend(apiKey)
  const domain = process.env.RESEND_EMAIL_DOMAIN
  const from = domain ? `DextraSpark Website <enquiries@${domain}>` : "DextraSpark Website <onboarding@resend.dev>"

  const rows: [string, string][] = [
    ["Name", name],
    ["Business / Company", company || "—"],
    ["Email", email],
    ["Phone", phone || "—"],
    ["Looking For", lookingFor],
    ["Budget", budget || "—"],
    ["Project Details", message],
  ]

  const html = `
    <div style="font-family:Arial,Helvetica,sans-serif;background:#060607;padding:28px;color:#ececee;">
      <div style="max-width:620px;margin:0 auto;border:1px solid rgba(212,175,55,0.25);border-radius:14px;overflow:hidden;">
        <div style="background:#0c0d0f;padding:24px 28px;border-bottom:1px solid rgba(212,175,55,0.2);">
          <p style="margin:0;letter-spacing:.28em;font-size:11px;color:#d4af37;text-transform:uppercase;">DextraSpark Enquiry</p>
          <h1 style="margin:8px 0 0;font-size:22px;color:#fff;">New DextraSpark Enquiry</h1>
        </div>
        <table style="width:100%;border-collapse:collapse;background:#060607;">
          ${rows
            .map(
              ([k, v]) => `
            <tr>
              <td style="padding:14px 28px;border-bottom:1px solid rgba(255,255,255,0.06);font-size:11px;letter-spacing:.18em;text-transform:uppercase;color:#d4af37;width:170px;vertical-align:top;">${esc(k)}</td>
              <td style="padding:14px 28px;border-bottom:1px solid rgba(255,255,255,0.06);font-size:14px;color:#ececee;white-space:pre-wrap;">${esc(v)}</td>
            </tr>`,
            )
            .join("")}
        </table>
        <div style="padding:18px 28px;background:#0c0d0f;font-size:12px;color:#9a9aa2;">Submitted through the DextraSpark Website</div>
      </div>
    </div>`

  const text = `New DextraSpark Enquiry\n--------------------------------\n${rows
    .map(([k, v]) => `${k}:\n${v}\n`)
    .join("\n")}\n--------------------------------\nSubmitted through: DextraSpark Website`

  const { error } = await resend.emails.send({
    from,
    to: [DESTINATION],
    replyTo: email,
    subject: `[DextraSpark Enquiry] — ${lookingFor}`,
    html,
    text,
  })

  if (error) {
    console.error("[v0] Resend error:", error.message)
    return {
      status: "error",
      message: "Something went wrong while sending your enquiry. Please try again.",
    }
  }

  return { status: "success" }
}
