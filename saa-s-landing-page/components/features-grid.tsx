import {
  Calendar,
  RefreshCw,
  CreditCard,
  Bell,
  Users,
  BarChart3,
} from "lucide-react"

const features = [
  {
    icon: Calendar,
    title: "Online Booking",
    description:
      "Let clients book 24/7 from your custom booking page. No phone calls, no back-and-forth.",
  },
  {
    icon: RefreshCw,
    title: "Calendar Sync",
    description:
      "Sync with Google Calendar, Apple Calendar, and Outlook so you never double-book.",
  },
  {
    icon: CreditCard,
    title: "Secure Payments",
    description:
      "Accept deposits, process payments, and manage invoices all in one place.",
  },
  {
    icon: Bell,
    title: "Automated Reminders",
    description:
      "Reduce no-shows by up to 70% with automatic SMS and email reminders.",
  },
  {
    icon: Users,
    title: "Client Management",
    description:
      "Track client history, preferences, and notes to deliver a personalized experience.",
  },
  {
    icon: BarChart3,
    title: "Analytics Dashboard",
    description:
      "Monitor revenue, bookings, and client retention with real-time insights.",
  },
]

export function FeaturesGrid() {
  return (
    <section id="businesses" className="py-20 md:py-28 bg-background">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-widest text-primary">
            Features
          </p>
          <h2 className="mt-3 font-display text-3xl font-bold text-foreground sm:text-4xl text-balance">
            Everything you need to run your business
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
            From booking to payments, Glowbook gives you the tools to manage
            and grow your beauty business effortlessly.
          </p>
        </div>
        <div className="mt-16 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feature) => (
            <div
              key={feature.title}
              className="group rounded-2xl border border-border bg-card p-6 transition-all hover:border-primary/30 hover:shadow-lg hover:shadow-primary/5"
            >
              <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 transition-colors group-hover:bg-primary/15">
                <feature.icon className="h-5 w-5 text-primary" />
              </div>
              <h3 className="font-display text-lg font-semibold text-foreground">
                {feature.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
