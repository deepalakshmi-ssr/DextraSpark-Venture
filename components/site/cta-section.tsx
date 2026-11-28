import { LiveBackground } from "./live-background"
import { Reveal } from "./reveal"
import { GoldLink } from "./gold-button"

export function CTASection() {
  return (
    <section className="relative overflow-hidden border-t border-gold/10 py-24 md:py-32">
      <LiveBackground variant="orbital" />
      <div className="relative z-10 mx-auto max-w-4xl px-5 text-center md:px-8">
        <Reveal>
          <span className="text-xs font-medium tracking-label text-gold uppercase">Start Here</span>
        </Reveal>
        <Reveal delay={0.1}>
          <h2 className="mt-6 font-serif text-4xl leading-tight tracking-tight text-foreground sm:text-5xl md:text-6xl">
            Have a problem
            <br />
            worth solving?
          </h2>
        </Reveal>
        <Reveal delay={0.2}>
          <p className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-muted-foreground md:text-lg">
            Tell us what you are trying to solve. We will start with the problem.
          </p>
        </Reveal>
        <Reveal delay={0.3}>
          <div className="mt-10 flex justify-center">
            <GoldLink href="/contact">Start a Conversation</GoldLink>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
