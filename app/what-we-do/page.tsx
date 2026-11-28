import type { Metadata } from "next"
import { PageHero } from "@/components/site/page-hero"
import { LiveBackground } from "@/components/site/live-background"
import { SectionHeader } from "@/components/site/section-header"
import { Reveal } from "@/components/site/reveal"
import { CinematicScreen } from "@/components/site/cinematic-screen"
import { CTASection } from "@/components/site/cta-section"

export const metadata: Metadata = {
  title: "What We Do",
  description:
    "From identifying problems to building and scaling ventures — the disciplines and capabilities behind DextraSpark.",
}

const CAPABILITIES = [
  {
    n: "01",
    title: "Technology Solutions",
    desc: "We engineer practical systems designed around a specific problem — not generic tools, but solutions shaped by deep understanding of the challenge.",
    points: ["Systems & software", "Intelligent automation", "Data-driven tools"],
  },
  {
    n: "02",
    title: "Product Development",
    desc: "We take validated ideas and turn them into usable, reliable products — designed to work in the real world and to scale beyond a prototype.",
    points: ["Prototyping", "Product engineering", "Scalable architecture"],
  },
  {
    n: "03",
    title: "Venture Building",
    desc: "Promising solutions are grown into focused products and standalone ventures, each addressing a problem that genuinely matters.",
    points: ["Idea validation", "Venture incubation", "Growth strategy"],
  },
  {
    n: "04",
    title: "Research & Innovation",
    desc: "We explore emerging technologies — AI, computer vision, sensing and robotics — and apply them to difficult, meaningful problems.",
    points: ["Applied research", "Emerging tech", "Rapid experimentation"],
  },
]

const PROCESS = [
  { step: "Discover", desc: "We surface real problems worth solving." },
  { step: "Understand", desc: "We research until the problem is deeply clear." },
  { step: "Design", desc: "We shape the right approach and architecture." },
  { step: "Build", desc: "We engineer practical, reliable solutions." },
  { step: "Validate", desc: "We test against real-world conditions." },
  { step: "Scale", desc: "We grow what works into a venture." },
]

export default function WhatWeDoPage() {
  return (
    <main>
      <PageHero
        label="What We Do"
        title={
          <>
            From problem
            <br />
            to <span className="gold-gradient-text">venture.</span>
          </>
        }
        description="We work across four connected disciplines — each one carrying an idea further, from the first insight to a living, scalable venture."
        variant="grid"
      />

      {/* CAPABILITIES */}
      <section className="relative border-t border-gold/10 py-24 md:py-32">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <SectionHeader index="01" label="Capabilities" title="Four disciplines, one system." />
          <div className="mt-16 grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-gold/15 bg-gold/10 md:grid-cols-2">
            {CAPABILITIES.map((c, i) => (
              <Reveal key={c.n} delay={i * 0.08}>
                <div className="flex h-full flex-col bg-card p-8 md:p-10">
                  <span className="font-serif text-4xl text-gold/70">{c.n}</span>
                  <h3 className="mt-6 text-xl font-semibold text-foreground">{c.title}</h3>
                  <p className="mt-3 leading-relaxed text-muted-foreground">{c.desc}</p>
                  <ul className="mt-6 flex flex-wrap gap-2">
                    {c.points.map((p) => (
                      <li
                        key={p}
                        className="rounded-full border border-gold/20 px-3 py-1 text-[0.7rem] font-medium tracking-wide text-gold/80"
                      >
                        {p}
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* PROCESS */}
      <section className="relative border-t border-gold/10 py-24 md:py-32">
        <LiveBackground variant="grid" />
        <div className="relative z-10 mx-auto max-w-7xl px-5 md:px-8">
          <SectionHeader
            index="02"
            label="Our Process"
            title="A disciplined path we follow every time."
            description="A repeatable method that keeps every venture grounded in the problem it set out to solve."
          />
          <div className="mt-16 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {PROCESS.map((p, i) => (
              <Reveal key={p.step} delay={i * 0.06}>
                <div className="group relative h-full rounded-xl border border-gold/15 bg-card p-7 transition-colors hover:border-gold/40">
                  <div className="flex items-center gap-4">
                    <span className="font-serif text-3xl text-gold">{`0${i + 1}`}</span>
                    <span className="text-sm font-semibold tracking-label text-foreground uppercase">{p.step}</span>
                  </div>
                  <p className="mt-4 leading-relaxed text-muted-foreground">{p.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* SYSTEM VIEW */}
      <section className="relative border-t border-gold/10 py-24 md:py-32">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <div className="grid grid-cols-1 items-center gap-14 lg:grid-cols-2">
            <div>
              <SectionHeader
                index="03"
                label="How It Connects"
                title="Every capability feeds the next."
                description="Research informs what we build. What we build becomes a product. Products that prove themselves grow into ventures — and each venture teaches us something we carry into the next problem."
              />
            </div>
            <Reveal delay={0.15}>
              <CinematicScreen
                topLabel="DextraSpark / Capability Flow"
                bottomLabel="Pipeline: Problem → Venture"
                variant="flow"
                overlays={["01 RESEARCH", "02 BUILD", "03 PRODUCT", "04 VENTURE"]}
                center={<span className="font-serif text-4xl text-foreground/15">FLOW</span>}
              />
            </Reveal>
          </div>
        </div>
      </section>

      <CTASection />
    </main>
  )
}
