import { Button } from "@/components/ui/button"
import { ArrowRight } from "lucide-react"
import Link from "next/link"

export function FinalCta() {
  return (
    <section className="py-20 md:py-28 bg-primary">
      <div className="mx-auto max-w-3xl px-6 text-center">
        <h2 className="font-display text-3xl font-bold text-primary-foreground sm:text-4xl md:text-5xl text-balance">
          Ready to grow your beauty business?
        </h2>
        <p className="mt-6 text-lg leading-relaxed text-primary-foreground/80">
          Join 50,000+ professionals who use Glowbook to manage bookings, reduce
          no-shows, and increase revenue. Start your free trial today.
        </p>
        <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <Button
            size="lg"
            variant="secondary"
            className="gap-2 bg-primary-foreground text-primary hover:bg-primary-foreground/90"
            asChild
          >
            <Link href="#start">
              Start Free Trial
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
          <Button
            size="lg"
            variant="ghost"
            className="text-primary-foreground hover:bg-primary-foreground/10 hover:text-primary-foreground"
            asChild
          >
            <Link href="#demo">Talk to Sales</Link>
          </Button>
        </div>
        <p className="mt-6 text-sm text-primary-foreground/60">
          No credit card required. Free plan available forever.
        </p>
      </div>
    </section>
  )
}
