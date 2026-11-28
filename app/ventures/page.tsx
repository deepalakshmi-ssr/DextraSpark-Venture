import type { Metadata } from "next"
import Link from "next/link"
import { ArrowUpRight } from "lucide-react"
import { PageHero } from "@/components/site/page-hero"
import { SectionHeader } from "@/components/site/section-header"
import { Reveal } from "@/components/site/reveal"
import { CinematicScreen } from "@/components/site/cinematic-screen"
import { GoldLink } from "@/components/site/gold-button"
import { CTASection } from "@/components/site/cta-section"

export const metadata: Metadata = {
  title: "Ventures",
  description:
    "DextraSpark ventures are focused products born from real problems. Explore MOVA, our intelligent mobility system currently in development.",
}

export default function VenturesPage() {
  return (
    <main>
      <PageHero
        label="Our Ventures"
        title={
          <>
            Ideas grown into
            <br />
            <span className="gold-gradient-text">ventures.</span>
          </>
        }
        description="Each DextraSpark venture begins as a real problem and grows into a focused product. Here is what we are building right now."
        variant="orbital"
      />

      {/* FEATURED VENTURE — MOVA */}
      <section className="relative border-t border-gold/10 py-24 md:py-32">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <SectionHeader index="01" label="Active Venture" title="MOVA" />
          <div className="mt-14 grid grid-cols-1 items-center gap-14 lg:grid-cols-2">
            <Reveal>
              <CinematicScreen
                topLabel="Venture / MOVA"
                bottomLabel="Status: In Development"
                variant="flow"
                overlays={["01 TERRAIN", "02 OBSTACLE", "03 NAVIGATION", "04 RISK"]}
                center={<span className="font-serif text-6xl text-foreground/15">MOVA</span>}
              />
            </Reveal>
            <div>
              <Reveal delay={0.1}>
                <span className="inline-flex items-center gap-2 rounded-full border border-gold/30 px-4 py-1.5 text-[0.65rem] font-medium tracking-label text-gold uppercase">
                  <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-gold" />
                  Currently in Development
                </span>
              </Reveal>
              <Reveal delay={0.15}>
                <h3 className="mt-6 font-serif text-4xl tracking-tight text-foreground md:text-5xl">
                  Intelligent mobility, reimagined.
                </h3>
              </Reveal>
              <Reveal delay={0.2}>
                <p className="mt-6 max-w-lg leading-relaxed text-muted-foreground">
                  MOVA is a modular assistive mobility system exploring how sensing, computer vision and intelligent
                  navigation can make wheelchairs safer, smarter and more accessible — adapting to the world around the
                  person using it.
                </p>
              </Reveal>
              <Reveal delay={0.3}>
                <div className="mt-9">
                  <GoldLink href="/ventures/mova">Explore MOVA</GoldLink>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* THE MODEL */}
      <section className="relative border-t border-gold/10 py-24 md:py-32">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <SectionHeader
            index="02"
            label="How Ventures Begin"
            title="Every venture earns its place."
            description="We don't launch ventures on a whim. Each one passes through the same disciplined path before it becomes real."
          />
          <div className="mt-16 grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-gold/15 bg-gold/10 md:grid-cols-3">
            {[
              { n: "01", t: "Rooted in a Problem", d: "A venture only starts when there is a real, meaningful problem behind it." },
              { n: "02", t: "Researched Deeply", d: "We study the problem and the technology until a real solution takes shape." },
              { n: "03", t: "Built to Scale", d: "We grow it into a focused product designed to work far beyond a prototype." },
            ].map((m, i) => (
              <Reveal key={m.n} delay={i * 0.08}>
                <div className="flex h-full flex-col bg-card p-8 md:p-10">
                  <span className="font-serif text-4xl text-gold/70">{m.n}</span>
                  <h3 className="mt-6 text-lg font-semibold text-foreground">{m.t}</h3>
                  <p className="mt-3 leading-relaxed text-muted-foreground">{m.d}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* MORE TO COME */}
      <section className="relative border-t border-gold/10 py-24 md:py-32">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <Reveal>
            <Link
              href="/contact"
              className="group flex flex-col items-start justify-between gap-6 rounded-2xl border border-dashed border-gold/25 bg-card p-10 transition-colors hover:border-gold/50 md:flex-row md:items-center"
            >
              <div>
                <span className="text-xs font-medium tracking-label text-gold uppercase">More Ventures Ahead</span>
                <h3 className="mt-4 font-serif text-3xl text-foreground md:text-4xl">
                  New problems are always on our radar.
                </h3>
                <p className="mt-3 max-w-xl leading-relaxed text-muted-foreground">
                  Have a problem worth solving? It might just become the next DextraSpark venture.
                </p>
              </div>
              <span className="inline-flex items-center gap-2 text-xs font-semibold tracking-label text-gold uppercase">
                Talk to Us
                <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </span>
            </Link>
          </Reveal>
        </div>
      </section>

      <CTASection />
    </main>
  )
}
