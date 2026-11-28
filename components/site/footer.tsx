import Link from "next/link"
import Image from "next/image"
import { FOOTER_LINKS } from "@/lib/site"

export function Footer() {
  return (
    <footer className="relative border-t border-gold/10 bg-background">
      <div className="mx-auto max-w-7xl px-5 py-16 md:px-8 md:py-20">
        <div className="flex flex-col gap-12 md:flex-row md:justify-between">
          <div className="max-w-sm">
            <Image
              src="/dextraspark-logo.png"
              alt="DextraSpark"
              width={200}
              height={90}
              className="h-11 w-auto object-contain"
            />
            <p className="mt-5 text-xs font-medium tracking-label text-gold uppercase">
              Innovate. Create. Illuminate.
            </p>
            <p className="mt-6 font-serif text-2xl leading-snug text-foreground/90">
              &ldquo;The problem comes first.
              <br />
              Technology follows.&rdquo;
            </p>
          </div>

          <nav className="grid grid-cols-2 gap-x-12 gap-y-3 sm:grid-cols-2" aria-label="Footer">
            {FOOTER_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-sm text-muted-foreground transition-colors hover:text-gold"
              >
                {link.label}
              </Link>
            ))}
          </nav>
        </div>

        <div className="mt-14 h-px w-full gold-hairline" />

        <div className="mt-8 flex flex-col items-start justify-between gap-3 text-xs text-muted-foreground sm:flex-row sm:items-center">
          <p>© 2026 DextraSpark. All rights reserved.</p>
          <p className="tracking-label uppercase">Technology · Products · Ventures</p>
        </div>
      </div>
    </footer>
  )
}
