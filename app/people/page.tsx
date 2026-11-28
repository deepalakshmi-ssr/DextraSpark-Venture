import type { Metadata } from "next"
import Image from "next/image"
import { PageHero } from "@/components/site/page-hero"
import { SectionHeader } from "@/components/site/section-header"
import { Reveal } from "@/components/site/reveal"
import { LiveBackground } from "@/components/site/live-background"
import { CTASection } from "@/components/site/cta-section"

export const metadata: Metadata = {
  title: "People",
  description:
    "Meet the people behind DextraSpark, led by founder Deepalakshmi S — driving a problem-first approach to technology and ventures.",
}

const BELIEFS = [
  { title: "Problems Before Products", desc: "The best technology comes from truly understanding a problem first." },
  { title: "Depth and Discipline", desc: "Careful research and honest testing matter more than moving fast for its own sake." },
  { title: "Technology for People", desc: "Every venture should make a real situation genuinely better for real people." },
]

export default function PeoplePage() {
  return (
    <main>
      <PageHero
        label="The People"
        title={
          <>
            The minds behind
            <br />
            <span className="gold-gradient-text">DextraSpark.</span>
          </>
        }
        description="DextraSpark is driven by people who believe technology should begin with a problem worth solving."
        variant="network"
      />

      {/* FOUNDER */}
      <section className="relative border-t border-gold/10 py-24 md:py-32">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <SectionHeader index="01" label="Leadership" title="Founder & Leadership" />
          <div className="mt-14 grid grid-cols-1 items-start gap-12 lg:grid-cols-12">
            {/* Portrait card */}
            <Reveal className="lg:col-span-5">
              <div className="relative overflow-hidden rounded-2xl border border-gold/20 bg-card p-4">
                <div className="relative overflow-hidden rounded-xl bg-gradient-to-b from-[#111114] to-[#0a0a0c]">
                  <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(212,175,55,0.15),transparent_60%)]" />
                  <Image
                    src="/founder-deepalakshmi.png"
                    alt="Deepalakshmi S, Founder of DextraSpark"
                    width={595}
                    height={620}
                    priority
                    className="relative z-10 mx-auto h-auto w-full max-w-md object-cover"
                  />
                </div>
                <div className="px-3 pb-2 pt-6">
                  <p className="text-[0.65rem] font-medium tracking-label text-gold uppercase">
                    DextraSpark — Technology Venture Company
                  </p>
                  <h3 className="mt-3 font-serif text-3xl tracking-tight text-foreground">Deepalakshmi S</h3>
                  <p className="mt-1 text-sm font-medium tracking-label text-muted-foreground uppercase">
                    Founder
                  </p>
                  <div className="mt-5 h-px w-full gold-hairline" />
                  <div className="mt-5 flex items-center gap-2 text-[0.65rem] font-medium tracking-label text-gold/80 uppercase">
                    <span className="h-1.5 w-1.5 rounded-full bg-gold" />
                    Vision & Technology Leadership
                  </div>
                </div>
              </div>
            </Reveal>

            {/* Bio */}
            <div className="lg:col-span-6 lg:col-start-7">
              <Reveal delay={0.1}>
                <p className="font-serif text-3xl leading-snug text-foreground/90 md:text-4xl">
                  &ldquo;We don&apos;t chase technology. We chase problems worth solving — and let the technology
                  follow.&rdquo;
                </p>
              </Reveal>
              <Reveal delay={0.2}>
                <p className="mt-8 leading-relaxed text-muted-foreground">
                  Deepalakshmi S is the founder of DextraSpark, leading its vision to identify real-world problems and
                  transform them into practical, innovative and scalable solutions. Her approach is grounded in a simple
                  conviction: meaningful innovation always starts with a genuine understanding of the problem.
                </p>
              </Reveal>
              <Reveal delay={0.3}>
                <p className="mt-6 leading-relaxed text-muted-foreground">
                  Under her leadership, DextraSpark operates as a venture company — researching problems deeply and
                  growing solutions into focused products and ventures like MOVA, its intelligent mobility system
                  currently in development.
                </p>
              </Reveal>

              <div className="mt-10 flex flex-col gap-6">
                {BELIEFS.map((b, i) => (
                  <Reveal key={b.title} delay={0.35 + i * 0.06}>
                    <div className="flex gap-5">
                      <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-gold" />
                      <div>
                        <h4 className="font-semibold text-foreground">{b.title}</h4>
                        <p className="mt-1.5 leading-relaxed text-muted-foreground">{b.desc}</p>
                      </div>
                    </div>
                  </Reveal>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CULTURE */}
      <section className="relative overflow-hidden border-t border-gold/10 py-24 md:py-32">
        <LiveBackground variant="grid" />
        <div className="relative z-10 mx-auto max-w-5xl px-5 text-center md:px-8">
          <Reveal>
            <span className="text-xs font-medium tracking-label text-gold uppercase">Our Culture</span>
          </Reveal>
          <Reveal delay={0.1}>
            <h2 className="mt-6 font-serif text-4xl leading-tight tracking-tight text-foreground sm:text-5xl md:text-6xl">
              A team built on curiosity and care.
            </h2>
          </Reveal>
          <Reveal delay={0.2}>
            <p className="mx-auto mt-6 max-w-xl leading-relaxed text-muted-foreground">
              As DextraSpark grows, we are bringing together people who share one belief — that thoughtful technology,
              built around real problems, can genuinely improve lives.
            </p>
          </Reveal>
        </div>
      </section>

      <CTASection />
    </main>
  )
}
