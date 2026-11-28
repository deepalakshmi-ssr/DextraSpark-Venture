import type { Metadata } from "next"
import { PageHero } from "@/components/site/page-hero"
import { SectionHeader } from "@/components/site/section-header"
import { Reveal } from "@/components/site/reveal"
import { LiveBackground } from "@/components/site/live-background"
import { CinematicScreen } from "@/components/site/cinematic-screen"
import { CTASection } from "@/components/site/cta-section"

export const metadata: Metadata = {
  title: "Innovation & Research",
  description:
    "We explore emerging technologies — AI, computer vision, sensing and robotics — and apply them to real, difficult problems.",
}

const DOMAINS = [
  { title: "Artificial Intelligence", desc: "Learning systems that turn raw data into understanding and decisions." },
  { title: "Computer Vision", desc: "Teaching machines to perceive and interpret the physical world." },
  { title: "Sensing & IoT", desc: "Connected sensors that capture the real world in real time." },
  { title: "Robotics & Automation", desc: "Systems that act on the world safely and reliably." },
  { title: "Intelligent Navigation", desc: "Mapping, routing and spatial reasoning for autonomous movement." },
  { title: "Human-Centered Design", desc: "Technology shaped around the people who actually use it." },
]

const APPROACH = [
  { n: "01", title: "Explore", desc: "We investigate emerging technologies before they become mainstream." },
  { n: "02", title: "Apply", desc: "We connect those technologies to real problems worth solving." },
  { n: "03", title: "Prove", desc: "We validate ideas through rapid prototypes and honest testing." },
]

export default function InnovationPage() {
  return (
    <main>
      <PageHero
        label="Innovation & Research"
        title={
          <>
            Exploring what&apos;s
            <br />
            <span className="gold-gradient-text">next.</span>
          </>
        }
        description="Innovation at DextraSpark is never technology for its own sake. We explore emerging fields and apply them to problems that genuinely matter."
        variant="network"
      />

      {/* INTRO */}
      <section className="relative border-t border-gold/10 py-24 md:py-32">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <div className="grid grid-cols-1 gap-14 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <SectionHeader index="01" label="Our Stance" title="Research with a reason." />
            </div>
            <div className="lg:col-span-6 lg:col-start-7">
              <Reveal delay={0.1}>
                <p className="text-lg leading-relaxed text-foreground/90">
                  We treat research as the engine of everything we build. Emerging technologies open new possibilities —
                  but possibility alone isn&apos;t enough. We only pursue a direction when it can meaningfully improve a
                  real situation.
                </p>
              </Reveal>
              <Reveal delay={0.2}>
                <p className="mt-6 leading-relaxed text-muted-foreground">
                  This keeps our innovation grounded. Every experiment traces back to a problem, and every breakthrough
                  is measured by whether it makes something genuinely better.
                </p>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* DOMAINS */}
      <section className="relative border-t border-gold/10 py-24 md:py-32">
        <LiveBackground variant="orbital" />
        <div className="relative z-10 mx-auto max-w-7xl px-5 md:px-8">
          <SectionHeader index="02" label="Focus Areas" title="The technologies we explore." />
          <div className="mt-16 grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-gold/15 bg-gold/10 sm:grid-cols-2 lg:grid-cols-3">
            {DOMAINS.map((d, i) => (
              <Reveal key={d.title} delay={i * 0.06}>
                <div className="group flex h-full flex-col bg-card p-8 transition-colors hover:bg-[#101114]">
                  <span className="h-2 w-2 rounded-full bg-gold" />
                  <h3 className="mt-6 text-lg font-semibold text-foreground">{d.title}</h3>
                  <p className="mt-3 leading-relaxed text-muted-foreground">{d.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* APPROACH */}
      <section className="relative border-t border-gold/10 py-24 md:py-32">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <div className="grid grid-cols-1 items-center gap-14 lg:grid-cols-2">
            <Reveal delay={0.1}>
              <CinematicScreen
                topLabel="DextraSpark / Research Lab"
                bottomLabel="Mode: Applied Exploration"
                variant="network"
                overlays={["01 EXPLORE", "02 APPLY", "03 PROVE", "04 SCALE"]}
                center={<span className="font-serif text-4xl text-foreground/15">R&D</span>}
              />
            </Reveal>
            <div>
              <SectionHeader index="03" label="How We Innovate" title="From curiosity to conviction." />
              <div className="mt-12 flex flex-col gap-8">
                {APPROACH.map((a, i) => (
                  <Reveal key={a.n} delay={i * 0.08}>
                    <div className="flex gap-5">
                      <span className="font-serif text-3xl text-gold/70">{a.n}</span>
                      <div>
                        <h3 className="text-lg font-semibold text-foreground">{a.title}</h3>
                        <p className="mt-2 leading-relaxed text-muted-foreground">{a.desc}</p>
                      </div>
                    </div>
                  </Reveal>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <CTASection />
    </main>
  )
}
