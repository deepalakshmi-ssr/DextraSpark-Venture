import Link from "next/link"
import { ArrowRight, ArrowUpRight } from "lucide-react"
import { LiveBackground } from "@/components/site/live-background"
import { CinematicScreen } from "@/components/site/cinematic-screen"
import { SectionHeader } from "@/components/site/section-header"
import { Reveal } from "@/components/site/reveal"
import { GoldLink } from "@/components/site/gold-button"
import { CTASection } from "@/components/site/cta-section"

const WHAT_WE_BUILD = [
  { n: "01", title: "Technology Solutions", desc: "Practical systems engineered around specific real-world problems.", href: "/what-we-do" },
  { n: "02", title: "Product Development", desc: "Turning validated ideas into usable, scalable technology products.", href: "/what-we-do" },
  { n: "03", title: "Venture Building", desc: "Growing promising solutions into focused products and ventures.", href: "/ventures" },
  { n: "04", title: "Research & Innovation", desc: "Exploring emerging technologies for difficult problems.", href: "/innovation" },
]

const HOW_WE_WORK = ["Discover", "Understand", "Design", "Build", "Validate", "Scale"]

export default function HomePage() {
  return (
    <main>
      {/* HERO */}
      <section className="relative flex min-h-[92vh] items-center overflow-hidden pt-28 pb-16">
        <LiveBackground variant="network" />
        <div className="relative z-10 mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-12 px-5 md:px-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <Reveal>
              <span className="inline-flex items-center gap-3 text-xs font-medium tracking-label text-gold uppercase">
                <span className="h-px w-8 bg-gold/60" />
                Technology • Products • Ventures
              </span>
            </Reveal>
            <Reveal delay={0.1}>
              <h1 className="mt-6 font-serif text-5xl leading-[1.02] tracking-tight text-foreground sm:text-6xl md:text-7xl lg:text-[5.5rem]">
                We build technology
                <br />
                around <span className="gold-gradient-text">problems</span>
                <br />
                that matter.
              </h1>
            </Reveal>
            <Reveal delay={0.2}>
              <p className="mt-7 max-w-xl text-base leading-relaxed text-muted-foreground md:text-lg">
                DextraSpark identifies real-world problems and transforms them into practical, innovative and scalable
                solutions.
              </p>
            </Reveal>
            <Reveal delay={0.3}>
              <div className="mt-10 flex flex-wrap items-center gap-4">
                <GoldLink href="/about">Explore DextraSpark</GoldLink>
                <GoldLink href="/ventures" variant="outline">
                  See Our Ventures
                </GoldLink>
              </div>
            </Reveal>
          </div>
          <div className="lg:col-span-5">
            <Reveal delay={0.35}>
              <CinematicScreen
                topLabel="DextraSpark / System Core"
                bottomLabel="System Exploration / 01"
                variant="orbital"
                aspect="aspect-square"
                center={
                  <div className="flex flex-col items-center">
                    <div className="relative flex h-40 w-40 items-center justify-center">
                      <span className="absolute inset-0 animate-[spin_18s_linear_infinite] rounded-full border border-gold/30" />
                      <span className="absolute inset-4 animate-[spin_12s_linear_infinite_reverse] rounded-full border border-gold/20" />
                      <span className="absolute inset-8 rounded-full border border-gold/10" />
                      <span className="h-3 w-3 rounded-full bg-gold shadow-[0_0_24px_6px_rgba(212,175,55,0.5)]" />
                    </div>
                  </div>
                }
              />
            </Reveal>
          </div>
        </div>
      </section>

      {/* PHILOSOPHY */}
      <section className="relative border-t border-gold/10 py-24 md:py-32">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <Reveal>
                <span className="text-xs font-medium tracking-label text-gold uppercase">01 / Philosophy</span>
              </Reveal>
              <Reveal delay={0.1}>
                <h2 className="mt-6 font-serif text-4xl leading-tight tracking-tight text-foreground sm:text-5xl">
                  Every meaningful innovation starts with a problem.
                </h2>
              </Reveal>
            </div>
            <div className="lg:col-span-6 lg:col-start-7">
              <Reveal delay={0.15}>
                <p className="font-serif text-3xl leading-snug text-foreground/90 md:text-4xl">
                  &ldquo;The problem comes first.
                  <br />
                  <span className="gold-gradient-text">Technology follows.</span>&rdquo;
                </p>
              </Reveal>
              <Reveal delay={0.25}>
                <p className="mt-8 max-w-lg leading-relaxed text-muted-foreground">
                  We don&apos;t start with a technology looking for a use. We start with a real problem, research it
                  deeply, and let the right technology emerge from understanding.
                </p>
              </Reveal>
              <Reveal delay={0.3}>
                <div className="mt-8">
                  <GoldLink href="/about" variant="ghost">
                    Our Approach
                  </GoldLink>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* WHAT WE BUILD */}
      <section className="relative border-t border-gold/10 py-24 md:py-32">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <SectionHeader
            index="02"
            label="What We Build"
            title="Technology with purpose."
            description="Four connected disciplines that carry a problem from first insight to a living venture."
          />
          <div className="mt-16 grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-gold/15 bg-gold/10 sm:grid-cols-2">
            {WHAT_WE_BUILD.map((item, i) => (
              <Reveal key={item.n} delay={i * 0.08}>
                <Link
                  href={item.href}
                  className="group flex h-full flex-col justify-between bg-card p-8 transition-colors duration-300 hover:bg-[#101114] md:p-10"
                >
                  <div>
                    <span className="font-serif text-3xl text-gold/70">{item.n}</span>
                    <h3 className="mt-6 text-xl font-semibold text-foreground">{item.title}</h3>
                    <p className="mt-3 leading-relaxed text-muted-foreground">{item.desc}</p>
                  </div>
                  <span className="mt-8 inline-flex items-center gap-2 text-xs font-semibold tracking-label text-gold uppercase">
                    Explore
                    <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </span>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* HOW WE WORK */}
      <section className="relative border-t border-gold/10 py-24 md:py-32">
        <LiveBackground variant="grid" />
        <div className="relative z-10 mx-auto max-w-7xl px-5 md:px-8">
          <SectionHeader index="03" label="How We Work" title="A disciplined path from problem to scale." />
          <div className="mt-16 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-gold/15 bg-gold/10 md:grid-cols-3 lg:grid-cols-6">
            {HOW_WE_WORK.map((step, i) => (
              <Reveal key={step} delay={i * 0.06}>
                <div className="group flex h-full flex-col bg-card p-6 transition-colors hover:bg-[#101114] md:p-7">
                  <span className="font-serif text-2xl text-gold">{`0${i + 1}`}</span>
                  <span className="mt-4 text-sm font-semibold tracking-wide text-foreground uppercase">{step}</span>
                </div>
              </Reveal>
            ))}
          </div>
          <Reveal delay={0.2}>
            <div className="mt-10">
              <GoldLink href="/about" variant="ghost">
                Explore Our Approach
              </GoldLink>
            </div>
          </Reveal>
        </div>
      </section>

      {/* CURRENT VENTURE — MOVA */}
      <section className="relative border-t border-gold/10 py-24 md:py-32">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2">
            <Reveal>
              <div>
                <span className="text-xs font-medium tracking-label text-gold uppercase">DextraSpark Venture 01</span>
                <h2 className="mt-5 font-serif text-5xl tracking-tight text-foreground md:text-6xl">MOVA</h2>
                <p className="mt-3 text-sm font-medium tracking-label text-muted-foreground uppercase">
                  Intelligent Mobility System
                </p>
                <span className="mt-5 inline-flex items-center gap-2 rounded-full border border-gold/30 px-4 py-1.5 text-[0.65rem] font-medium tracking-label text-gold uppercase">
                  <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-gold" />
                  Currently in Development
                </span>
                <p className="mt-7 max-w-lg leading-relaxed text-muted-foreground">
                  MOVA is a modular assistive mobility system exploring how sensors, computer vision and intelligent
                  navigation can improve wheelchair safety and accessibility.
                </p>
                <div className="mt-9">
                  <GoldLink href="/ventures/mova">Explore MOVA</GoldLink>
                </div>
              </div>
            </Reveal>
            <Reveal delay={0.15}>
              <CinematicScreen
                topLabel="System / Mobility Intelligence"
                bottomLabel="Status: In Development"
                variant="flow"
                overlays={["01 TERRAIN", "02 OBSTACLE", "03 NAVIGATION", "04 RISK"]}
                center={
                  <span className="font-serif text-5xl text-foreground/15">MOVA</span>
                }
              />
            </Reveal>
          </div>
        </div>
      </section>

      <CTASection />
    </main>
  )
}
