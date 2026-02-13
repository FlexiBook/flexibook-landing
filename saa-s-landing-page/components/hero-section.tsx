import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Star, ArrowRight, Calendar, Clock, Users } from "lucide-react"
import Link from "next/link"

function PhoneMockup() {
  return (
    <div className="relative mx-auto w-[280px] md:w-[320px]">
      <div className="rounded-[2.5rem] border-[8px] border-foreground/10 bg-card p-1 shadow-2xl">
        <div className="rounded-[2rem] bg-card overflow-hidden">
          {/* Status bar */}
          <div className="flex items-center justify-between bg-primary/5 px-5 py-2">
            <span className="text-xs font-medium text-foreground">9:41</span>
            <div className="flex gap-1">
              <div className="h-2 w-2 rounded-full bg-foreground/30" />
              <div className="h-2 w-2 rounded-full bg-foreground/30" />
              <div className="h-2 w-2 rounded-full bg-foreground/30" />
            </div>
          </div>
          {/* App content */}
          <div className="px-4 py-3">
            <div className="mb-3 flex items-center justify-between">
              <div>
                <p className="text-xs text-muted-foreground">Welcome back</p>
                <p className="text-sm font-semibold text-foreground">Sarah Johnson</p>
              </div>
              <div className="h-8 w-8 rounded-full bg-primary/10 flex items-center justify-center">
                <span className="text-xs font-bold text-primary">SJ</span>
              </div>
            </div>
            <div className="mb-3 rounded-xl bg-primary p-3">
              <p className="text-xs font-medium text-primary-foreground/80">Today{"'"}s Earnings</p>
              <p className="text-2xl font-bold text-primary-foreground">$1,284</p>
              <p className="text-xs text-primary-foreground/70">+12% from yesterday</p>
            </div>
            <p className="mb-2 text-xs font-semibold text-foreground">Upcoming Appointments</p>
            {[
              { name: "Emma Wilson", service: "Haircut & Color", time: "10:30 AM", icon: Calendar },
              { name: "Lisa Park", service: "Nail Art", time: "11:45 AM", icon: Clock },
              { name: "James Brown", service: "Beard Trim", time: "1:00 PM", icon: Users },
            ].map((appt) => (
              <div
                key={appt.name}
                className="mb-2 flex items-center gap-3 rounded-lg border border-border bg-card p-2.5"
              >
                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary/10">
                  <appt.icon className="h-4 w-4 text-primary" />
                </div>
                <div className="flex-1">
                  <p className="text-xs font-medium text-foreground">{appt.name}</p>
                  <p className="text-[10px] text-muted-foreground">{appt.service}</p>
                </div>
                <span className="text-[10px] font-medium text-muted-foreground">{appt.time}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

export function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-background pt-16 pb-20 md:pt-24 md:pb-28">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,hsl(var(--primary)/0.05),transparent_70%)]" />
      <div className="relative mx-auto max-w-7xl px-6">
        <div className="flex flex-col items-center gap-12 lg:flex-row lg:gap-16">
          {/* Left content */}
          <div className="flex-1 text-center lg:text-left">
            <Badge
              variant="secondary"
              className="mb-6 inline-flex items-center gap-1.5 border-primary/20 bg-primary/5 px-3 py-1.5 text-primary"
            >
              <Star className="h-3.5 w-3.5 fill-primary" />
              <span className="text-xs font-medium">Trusted by 50,000+ professionals</span>
            </Badge>
            <h1 className="font-display text-4xl font-bold leading-tight tracking-tight text-foreground sm:text-5xl md:text-6xl text-balance">
              The booking platform built for beauty pros
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted-foreground lg:max-w-lg">
              Manage appointments, accept payments, and grow your business with
              the all-in-one platform designed for barbers, stylists, and beauty
              professionals.
            </p>
            <div className="mt-8 flex flex-col items-center gap-3 sm:flex-row lg:justify-start">
              <Button size="lg" className="w-full sm:w-auto gap-2" asChild>
                <Link href="#start">
                  Start Free Trial
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="w-full sm:w-auto"
                asChild
              >
                <Link href="#demo">See How It Works</Link>
              </Button>
            </div>
            {/* Social proof */}
            <div className="mt-10 flex flex-wrap items-center justify-center gap-6 lg:justify-start">
              <div className="flex items-center gap-1">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    className="h-4 w-4 fill-amber-400 text-amber-400"
                  />
                ))}
                <span className="ml-1.5 text-sm font-medium text-foreground">
                  4.9/5
                </span>
              </div>
              <div className="h-4 w-px bg-border" />
              <p className="text-sm text-muted-foreground">
                From <span className="font-semibold text-foreground">12,000+</span> reviews
              </p>
            </div>
          </div>
          {/* Right mockup */}
          <div className="flex-shrink-0">
            <PhoneMockup />
          </div>
        </div>
      </div>
    </section>
  )
}
