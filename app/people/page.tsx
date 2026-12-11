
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
    "Meet the founders behind DextraSpark — building technology and ventures through a problem-first approach.",
}

const FOUNDERS = [
  {
    name: "Deepalakshmi S",
    role: "Founder & CEO",
    image: "/founder-deepalakshmi.png",
    alt: "Deepalakshmi S, Founder and CEO of DextraSpark",
    focus: "Vision & Technology Leadership",
  },
  {
    name: "Deepak M S",
    role: "Co-Founder",
    image: "/founder-deepak.png",
    alt: "Deepak M S, Co-Founder of DextraSpark",
    focus: "Co-Founder",
  },
]

const BELIEFS = [
  {
    title: "Problems Before Products",
    desc: "The best technology comes from truly understanding a problem first.",
  },
  {
    title: "Depth and Discipline",
    desc: "Careful research and honest testing matter more than moving fast for its own sake.",
  },
  {
    title: "Technology for People",
    desc: "Every venture should make a real situation genuinely better for real people.",
  },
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

      {/* FOUNDERS */}
      <section className="relative border-t border-gold/10 py-24 md:py-32">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <SectionHeader
            index="01"
            label="Leadership"
            title="Meet Our Founders"
          />

          <div className="mx-auto mt-14 grid max-w-5xl grid-cols-1 gap-8 md:grid-cols-2 md:gap-10">
            {FOUNDERS.map((founder, index) => (
              <Reveal key={founder.name} delay={index * 0.12}>
                <div className="group relative h-full overflow-hidden rounded-2xl border border-gold/20 bg-card p-4 transition-all duration-500 hover:border-gold/50">
                  <div className="relative overflow-hidden rounded-xl bg-gradient-to-b from-[#111114] to-[#0a0a0c]">
                    <div className="pointer-events-none absolute inset-0 z-10 bg-[radial-gradient(circle_at_50%_0%,rgba(212,175,55,0.13),transparent_60%)]" />

                    <Image
                      src={founder.image}
                      alt={founder.alt}
                      width={595}
                      height={850}
                      priority={index === 0}
                      className="relative z-0 mx-auto aspect-[4/5] w-full object-cover object-top transition-transform duration-700 group-hover:scale-[1.03]"
                    />
                  </div>

                  <div className="px-3 pb-3 pt-6">
                    <p className="text-[0.65rem] font-medium tracking-label text-gold uppercase">
                      DextraSpark — Technology Venture Company
                    </p>

                    <h3 className="mt-3 font-serif text-2xl tracking-tight text-foreground md:text-3xl">
                      {founder.name}
                    </h3>

                    <p className="mt-2 text-sm font-medium tracking-label text-gold uppercase">
                      {founder.role}
                    </p>

                    <div className="mt-5 h-px w-full gold-hairline" />

                    <div className="mt-5 flex items-center gap-2 text-[0.65rem] font-medium tracking-label text-muted-foreground uppercase">
                      <span className="h-1.5 w-1.5 rounded-full bg-gold" />
                      {founder.focus}
                    </div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>

          {/* SHARED VISION */}
          <div className="mx-auto mt-24 max-w-4xl">
            <Reveal>
              <p className="text-center font-serif text-3xl leading-snug text-foreground/90 md:text-4xl">
                &ldquo;We don&apos;t chase technology. We chase problems worth solving — and let the technology follow.&rdquo;
              </p>
            </Reveal>

            <Reveal delay={0.15}>
              <p className="mx-auto mt-8 max-w-3xl text-center leading-relaxed text-muted-foreground">
                DextraSpark is built around a problem-first approach to innovation.
                We believe meaningful technology begins with understanding real-world
                challenges and developing practical, thoughtful and scalable solutions.
                Our focus is on researching problems deeply and growing solutions into
                focused products and ventures like MOVA, our intelligent mobility
                system currently in development.
              </p>
            </Reveal>
          </div>

          {/* BELIEFS */}
          <div className="mx-auto mt-20 max-w-3xl">
            {BELIEFS.map((belief, index) => (
              <Reveal key={belief.title} delay={0.2 + index * 0.08}>
                <div className="flex gap-5 border-b border-gold/10 py-6 last:border-b-0">
                  <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-gold" />
                  <div>
                    <h4 className="font-semibold text-foreground">
                      {belief.title}
                    </h4>
                    <p className="mt-1.5 leading-relaxed text-muted-foreground">
                      {belief.desc}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* CULTURE */}
      <section className="relative overflow-hidden border-t border-gold/10 py-24 md:py-32">
        <LiveBackground variant="grid" />
        <div className="relative z-10 mx-auto max-w-5xl px-5 text-center md:px-8">
          <Reveal>
            <span className="text-xs font-medium tracking-label text-gold uppercase">
              Our Culture
            </span>
          </Reveal>

          <Reveal delay={0.1}>
            <h2 className="mt-6 font-serif text-4xl leading-tight tracking-tight text-foreground sm:text-5xl md:text-6xl">
              A team built on curiosity and care.
            </h2>
          </Reveal>

          <Reveal delay={0.2}>
            <p className="mx-auto mt-6 max-w-xl leading-relaxed text-muted-foreground">
              As DextraSpark grows, we are bringing together people who share one belief
              — that thoughtful technology, built around real problems, can genuinely
              improve lives.
            </p>
          </Reveal>
        </div>
      </section>

      <CTASection />
    </main>
  )
}
