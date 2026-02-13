import { UserPlus, CalendarCheck, TrendingUp } from "lucide-react"

const steps = [
  {
    step: "01",
    icon: UserPlus,
    title: "Create Your Profile",
    description:
      "Set up your services, prices, and availability in minutes. Add photos and your custom booking link.",
  },
  {
    step: "02",
    icon: CalendarCheck,
    title: "Accept Bookings",
    description:
      "Clients discover you on the marketplace and book online. You get instant notifications and calendar updates.",
  },
  {
    step: "03",
    icon: TrendingUp,
    title: "Grow Your Business",
    description:
      "Track performance, collect reviews, and use smart insights to fill your schedule and increase revenue.",
  },
]

export function HowItWorks() {
  return (
    <section className="py-20 md:py-28 bg-muted/30">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-widest text-primary">
            How It Works
          </p>
          <h2 className="mt-3 font-display text-3xl font-bold text-foreground sm:text-4xl text-balance">
            Get started in three simple steps
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
            From sign-up to your first booking, it takes less than 10 minutes.
          </p>
        </div>
        <div className="mt-16 grid grid-cols-1 gap-8 md:grid-cols-3">
          {steps.map((step, index) => (
            <div key={step.title} className="relative text-center">
              {index < steps.length - 1 && (
                <div className="absolute right-0 top-12 hidden h-px w-full translate-x-1/2 bg-border md:block" />
              )}
              <div className="relative mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-primary text-primary-foreground shadow-lg shadow-primary/20">
                <step.icon className="h-7 w-7" />
              </div>
              <span className="mb-2 block text-xs font-bold uppercase tracking-widest text-primary">
                Step {step.step}
              </span>
              <h3 className="font-display text-xl font-semibold text-foreground">
                {step.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
