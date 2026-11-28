import type { Metadata } from "next"
import { PageHero } from "@/components/site/page-hero"
import { Reveal } from "@/components/site/reveal"
import { ContactForm } from "@/components/site/contact-form"

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Have a problem worth solving? Tell DextraSpark about it. We start with the problem and build the right technology around it.",
}

const HIGHLIGHTS = [
  { title: "Start with the problem", desc: "Tell us what you're trying to solve. The clearer the problem, the better we can help." },
  { title: "For businesses & individuals", desc: "Whether you're a company, a researcher or an individual with an idea — we're listening." },
  { title: "Ventures & collaboration", desc: "Interested in MOVA or partnering on a venture? Reach out and let's talk." },
]

export default function ContactPage() {
  return (
    <main>
      <PageHero
        label="Contact"
        title={
          <>
            Let&apos;s start with
            <br />
            your <span className="gold-gradient-text">problem.</span>
          </>
        }
        description="Tell us what you're trying to solve. We'll bring the research, the design and the technology to build the right solution around it."
        variant="network"
      />

      <section className="relative border-t border-gold/10 py-24 md:py-32">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <div className="grid grid-cols-1 gap-14 lg:grid-cols-12">
            {/* Left info */}
            <div className="lg:col-span-4">
              <Reveal>
                <span className="text-xs font-medium tracking-label text-gold uppercase">Get in Touch</span>
                <h2 className="mt-5 font-serif text-3xl leading-tight tracking-tight text-foreground md:text-4xl">
                  Every venture begins with a conversation.
                </h2>
              </Reveal>
              <div className="mt-10 flex flex-col gap-8">
                {HIGHLIGHTS.map((h, i) => (
                  <Reveal key={h.title} delay={0.1 + i * 0.08}>
                    <div className="flex gap-4">
                      <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-gold" />
                      <div>
                        <h3 className="font-semibold text-foreground">{h.title}</h3>
                        <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{h.desc}</p>
                      </div>
                    </div>
                  </Reveal>
                ))}
              </div>
              <Reveal delay={0.4}>
                <div className="mt-12 rounded-2xl border border-gold/15 bg-card p-6">
                  <p className="text-[0.7rem] font-medium tracking-label text-gold/80 uppercase">Our Promise</p>
                  <p className="mt-3 font-serif text-xl leading-snug text-foreground/90">
                    &ldquo;The problem comes first. Technology follows.&rdquo;
                  </p>
                </div>
              </Reveal>
            </div>

            {/* Right form */}
            <div className="lg:col-span-7 lg:col-start-6">
              <Reveal delay={0.15}>
                <div className="rounded-2xl border border-gold/15 bg-card p-6 md:p-9">
                  <ContactForm />
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}
