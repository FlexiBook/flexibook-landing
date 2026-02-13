import { Star, CalendarCheck, Store } from "lucide-react"

const stats = [
  {
    icon: Star,
    value: "4.9",
    label: "Average rating",
    description: "from 12,000+ reviews",
  },
  {
    icon: CalendarCheck,
    value: "2M+",
    label: "Bookings completed",
    description: "and counting every day",
  },
  {
    icon: Store,
    value: "50K+",
    label: "Service providers",
    description: "across 30+ countries",
  },
]

export function TrustIndicators() {
  return (
    <section className="border-y border-border bg-muted/30 py-16">
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="flex flex-col items-center text-center"
            >
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10">
                <stat.icon className="h-6 w-6 text-primary" />
              </div>
              <p className="font-display text-4xl font-bold text-foreground">
                {stat.value}
              </p>
              <p className="mt-1 text-sm font-semibold text-foreground">
                {stat.label}
              </p>
              <p className="text-sm text-muted-foreground">
                {stat.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
