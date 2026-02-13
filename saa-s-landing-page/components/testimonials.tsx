import { Star } from "lucide-react"

const testimonials = [
  {
    quote:
      "Glowbook completely transformed how I run my salon. Bookings are up 40% and no-shows dropped dramatically. I can finally focus on what I love.",
    name: "Jessica Martinez",
    role: "Salon Owner, Miami",
    initials: "JM",
    rating: 5,
  },
  {
    quote:
      "As a barber, I used to lose hours managing appointments. Now my clients book themselves and I get paid on time, every time. Game changer.",
    name: "Marcus Thompson",
    role: "Master Barber, Chicago",
    initials: "MT",
    rating: 5,
  },
  {
    quote:
      "The marketplace feature brought in 30 new clients in my first month. The analytics help me understand exactly which services are most popular.",
    name: "Sarah Kim",
    role: "Nail Technician, LA",
    initials: "SK",
    rating: 5,
  },
]

export function Testimonials() {
  return (
    <section className="py-20 md:py-28 bg-muted/30">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-widest text-primary">
            Testimonials
          </p>
          <h2 className="mt-3 font-display text-3xl font-bold text-foreground sm:text-4xl text-balance">
            Loved by professionals everywhere
          </h2>
        </div>
        <div className="mt-16 grid grid-cols-1 gap-6 md:grid-cols-3">
          {testimonials.map((t) => (
            <div
              key={t.name}
              className="flex flex-col rounded-2xl border border-border bg-card p-6"
            >
              <div className="mb-4 flex gap-0.5">
                {Array.from({ length: t.rating }).map((_, i) => (
                  <Star
                    key={i}
                    className="h-4 w-4 fill-amber-400 text-amber-400"
                  />
                ))}
              </div>
              <blockquote className="flex-1 text-sm leading-relaxed text-foreground">
                {`"${t.quote}"`}
              </blockquote>
              <div className="mt-6 flex items-center gap-3 border-t border-border pt-6">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10">
                  <span className="text-xs font-bold text-primary">
                    {t.initials}
                  </span>
                </div>
                <div>
                  <p className="text-sm font-semibold text-foreground">
                    {t.name}
                  </p>
                  <p className="text-xs text-muted-foreground">{t.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
