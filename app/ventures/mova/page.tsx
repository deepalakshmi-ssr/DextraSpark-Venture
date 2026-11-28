import type { Metadata } from "next"
import { PageHero } from "@/components/site/page-hero"
import { SectionHeader } from "@/components/site/section-header"
import { Reveal } from "@/components/site/reveal"
import { LiveBackground } from "@/components/site/live-background"
import { CinematicScreen } from "@/components/site/cinematic-screen"
import { GoldLink } from "@/components/site/gold-button"
import { CTASection } from "@/components/site/cta-section"

export const metadata: Metadata = {
  title: "MOVA — Intelligent Mobility System",
  description:
    "MOVA is a modular assistive mobility system exploring how sensing, computer vision and intelligent navigation can make wheelchairs safer and more accessible.",
}

const CAPABILITIES = [
  { n: "01", title: "Terrain Awareness", desc: "Reading surfaces, slopes and edges to keep movement safe and stable." },
  { n: "02", title: "Obstacle Detection", desc: "Sensing objects and hazards in the path before they become a problem." },
  { n: "03", title: "Intelligent Navigation", desc: "Planning safe routes and guiding movement through complex spaces." },
  { n: "04", title: "Risk Assessment", desc: "Continuously evaluating the environment to prevent falls and collisions." },
]

const PILLARS = [
  { title: "Modular by Design", desc: "MOVA is built to adapt — components that can fit different needs, chairs and environments." },
  { title: "Sensing at the Core", desc: "A layered sensing system gives MOVA an accurate, real-time picture of the world." },
  { title: "Human-Centered", desc: "Every decision is shaped around the dignity, comfort and independence of the person using it." },
]

export default function MovaPage() {
  return (
    <main>
      <PageHero
        label="Venture 01 · In Development"
        title={
          <>
            <span className="gold-gradient-text">MOVA</span>
            <br />
            mobility with intelligence.
          </>
        }
        description="A modular assistive mobility system exploring how sensing, computer vision and intelligent navigation can make wheelchairs safer, smarter and more accessible."
        variant="flow"
      >
        <GoldLink href="/contact">Get Involved</GoldLink>
        <span className="inline-flex items-center gap-2 rounded-full border border-gold/30 px-4 py-2.5 text-[0.65rem] font-medium tracking-label text-gold uppercase">
          <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-gold" />
          Currently in Development
        </span>
      </PageHero>

      {/* THE PROBLEM */}
      <section className="relative border-t border-gold/10 py-24 md:py-32">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <div className="grid grid-cols-1 gap-14 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <SectionHeader index="01" label="The Problem" title="Mobility should never mean risk." />
            </div>
            <div className="lg:col-span-6 lg:col-start-7">
              <Reveal delay={0.1}>
                <p className="text-lg leading-relaxed text-foreground/90">
                  For millions of wheelchair users, everyday movement carries hidden risks — uneven terrain, unexpected
                  obstacles and difficult navigation. Standard wheelchairs leave the person to sense and react to all of
                  it alone.
                </p>
              </Reveal>
              <Reveal delay={0.2}>
                <p className="mt-6 leading-relaxed text-muted-foreground">
                  We started with that problem. MOVA is our exploration of how intelligent technology can quietly assist
                  — adding a layer of awareness and safety without taking away control.
                </p>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* SYSTEM VIEW */}
      <section className="relative border-t border-gold/10 py-24 md:py-32">
        <LiveBackground variant="flow" />
        <div className="relative z-10 mx-auto max-w-7xl px-5 md:px-8">
          <SectionHeader
            index="02"
            label="The System"
            title="What MOVA is learning to do."
            description="Four intelligent capabilities working together to understand the environment and keep movement safe."
          />
          <div className="mt-14 grid grid-cols-1 items-center gap-14 lg:grid-cols-2">
            <Reveal>
              <CinematicScreen
                topLabel="MOVA / Mobility Intelligence"
                bottomLabel="Environment: Real-Time Sensing"
                variant="flow"
                overlays={["01 TERRAIN", "02 OBSTACLE", "03 NAVIGATION", "04 RISK"]}
                center={
                  <div className="flex flex-col items-center gap-4">
                    <div className="relative h-28 w-28">
                      <span className="absolute inset-0 animate-[spin_16s_linear_infinite] rounded-full border border-gold/30" />
                      <span className="absolute inset-5 animate-[ping_3s_ease-in-out_infinite] rounded-full border border-gold/20" />
                      <span className="absolute inset-0 flex items-center justify-center font-serif text-2xl text-gold">
                        MOVA
                      </span>
                    </div>
                  </div>
                }
              />
            </Reveal>
            <div className="grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-gold/15 bg-gold/10 sm:grid-cols-2">
              {CAPABILITIES.map((c, i) => (
                <Reveal key={c.n} delay={i * 0.08}>
                  <div className="flex h-full flex-col bg-card p-7">
                    <span className="font-serif text-3xl text-gold/70">{c.n}</span>
                    <h3 className="mt-4 text-base font-semibold text-foreground">{c.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{c.desc}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* PILLARS */}
      <section className="relative border-t border-gold/10 py-24 md:py-32">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <SectionHeader index="03" label="Design Pillars" title="Built on three commitments." />
          <div className="mt-16 grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-gold/15 bg-gold/10 md:grid-cols-3">
            {PILLARS.map((p, i) => (
              <Reveal key={p.title} delay={i * 0.08}>
                <div className="flex h-full flex-col bg-card p-8 md:p-10">
                  <span className="h-2 w-2 rounded-full bg-gold" />
                  <h3 className="mt-6 text-xl font-semibold text-foreground">{p.title}</h3>
                  <p className="mt-3 leading-relaxed text-muted-foreground">{p.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* STATUS */}
      <section className="relative overflow-hidden border-t border-gold/10 py-24 md:py-32">
        <LiveBackground variant="orbital" />
        <div className="relative z-10 mx-auto max-w-4xl px-5 text-center md:px-8">
          <Reveal>
            <span className="text-xs font-medium tracking-label text-gold uppercase">Where MOVA Is Today</span>
          </Reveal>
          <Reveal delay={0.1}>
            <h2 className="mt-6 font-serif text-4xl leading-tight tracking-tight text-foreground sm:text-5xl">
              An active research venture, in development.
            </h2>
          </Reveal>
          <Reveal delay={0.2}>
            <p className="mx-auto mt-6 max-w-xl leading-relaxed text-muted-foreground">
              MOVA is being actively researched and prototyped. If you are a researcher, partner or someone who
              understands this problem firsthand, we would love to hear from you.
            </p>
          </Reveal>
          <Reveal delay={0.3}>
            <div className="mt-10 flex justify-center">
              <GoldLink href="/contact">Get Involved with MOVA</GoldLink>
            </div>
          </Reveal>
        </div>
      </section>

      <CTASection />
    </main>
  )
}
