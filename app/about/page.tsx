import type { Metadata } from "next"
import { PageHero } from "@/components/site/page-hero"
import { SectionHeader } from "@/components/site/section-header"
import { Reveal } from "@/components/site/reveal"
import { CinematicScreen } from "@/components/site/cinematic-screen"
import { CTASection } from "@/components/site/cta-section"

export const metadata: Metadata = {
  title: "About",
  description:
    "DextraSpark is a technology venture company built on a simple belief: every meaningful innovation begins with a real problem.",
}

const VALUES = [
  { title: "Problem First", desc: "We refuse to start with a solution in search of a use. We begin with a problem worth solving." },
  { title: "Depth Over Speed", desc: "We research deeply before we build, so what we create actually holds up in the real world." },
  { title: "Practical Innovation", desc: "Innovation only matters if it is usable, reliable and scalable — not just clever." },
  { title: "Long-Term Ventures", desc: "We nurture ideas into products and ventures, not one-off projects." },
]

const PRINCIPLES = [
  { n: "01", title: "Identify", desc: "We find real-world problems that affect real people and systems." },
  { n: "02", title: "Understand", desc: "We study the problem until we understand it better than anyone." },
  { n: "03", title: "Transform", desc: "We convert understanding into practical, scalable technology." },
]

export default function AboutPage() {
  return (
    <main>
      <PageHero
        label="About DextraSpark"
        title={
          <>
            A technology company
            <br />
            that starts with <span className="gold-gradient-text">why.</span>
          </>
        }
        description="DextraSpark is a technology venture company that identifies real-world problems and transforms them into practical, innovative and scalable solutions."
        variant="network"
      />

      {/* MISSION */}
      <section className="relative border-t border-gold/10 py-24 md:py-32">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <div className="grid grid-cols-1 gap-14 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <SectionHeader index="01" label="Who We Are" title="Built around real problems." />
            </div>
            <div className="lg:col-span-6 lg:col-start-7">
              <Reveal delay={0.1}>
                <p className="text-lg leading-relaxed text-foreground/90">
                  DextraSpark exists to bridge the gap between real-world problems and the technology capable of solving
                  them. We are a venture company — meaning we don&apos;t just consult or build on request. We identify
                  problems ourselves, research them, and grow solutions into products and ventures.
                </p>
              </Reveal>
              <Reveal delay={0.2}>
                <p className="mt-6 leading-relaxed text-muted-foreground">
                  Our name reflects our belief: dexterity and spark — skilled execution combined with the spark of an
                  original idea. Every venture we pursue is chosen because it addresses a problem that genuinely matters.
                </p>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* PHILOSOPHY QUOTE */}
      <section className="relative overflow-hidden border-t border-gold/10 py-24 md:py-32">
        <div className="mx-auto max-w-5xl px-5 text-center md:px-8">
          <Reveal>
            <span className="text-xs font-medium tracking-label text-gold uppercase">Our Philosophy</span>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mt-8 font-serif text-4xl leading-tight text-foreground md:text-6xl">
              &ldquo;The problem comes first.
              <br />
              <span className="gold-gradient-text">Technology follows.</span>&rdquo;
            </p>
          </Reveal>
          <Reveal delay={0.2}>
            <p className="mx-auto mt-8 max-w-xl leading-relaxed text-muted-foreground">
              This single idea shapes every decision we make — from the ventures we choose to the way we design, build
              and validate them.
            </p>
          </Reveal>
        </div>
      </section>

      {/* PRINCIPLES */}
      <section className="relative border-t border-gold/10 py-24 md:py-32">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <SectionHeader index="02" label="How We Think" title="Three steps we never skip." />
          <div className="mt-16 grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-gold/15 bg-gold/10 md:grid-cols-3">
            {PRINCIPLES.map((p, i) => (
              <Reveal key={p.n} delay={i * 0.08}>
                <div className="flex h-full flex-col bg-card p-8 md:p-10">
                  <span className="font-serif text-4xl text-gold/70">{p.n}</span>
                  <h3 className="mt-6 text-xl font-semibold text-foreground">{p.title}</h3>
                  <p className="mt-3 leading-relaxed text-muted-foreground">{p.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* VALUES + SCREEN */}
      <section className="relative border-t border-gold/10 py-24 md:py-32">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <div className="grid grid-cols-1 items-center gap-14 lg:grid-cols-2">
            <div>
              <SectionHeader index="03" label="What We Value" title="The standards behind every venture." />
              <div className="mt-12 flex flex-col gap-8">
                {VALUES.map((v, i) => (
                  <Reveal key={v.title} delay={i * 0.06}>
                    <div className="flex gap-5">
                      <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-gold" />
                      <div>
                        <h3 className="text-lg font-semibold text-foreground">{v.title}</h3>
                        <p className="mt-2 leading-relaxed text-muted-foreground">{v.desc}</p>
                      </div>
                    </div>
                  </Reveal>
                ))}
              </div>
            </div>
            <Reveal delay={0.15}>
              <CinematicScreen
                topLabel="DextraSpark / Operating Principles"
                bottomLabel="Foundation / Values Engine"
                variant="orbital"
                center={<span className="font-serif text-5xl text-foreground/15">DS</span>}
              />
            </Reveal>
          </div>
        </div>
      </section>

      <CTASection />
    </main>
  )
}
