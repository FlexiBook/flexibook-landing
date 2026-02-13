import { Star, MapPin, Clock } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"

const services = [
  {
    name: "Elite Cuts Barbershop",
    category: "Barbershop",
    rating: 4.9,
    reviews: 328,
    location: "Manhattan, NY",
    services: ["Haircut", "Beard Trim", "Hot Towel Shave"],
    price: "From $35",
    availability: "Next available: Today",
    initials: "EC",
    color: "bg-emerald-100 text-emerald-700",
  },
  {
    name: "Luxe Nail Studio",
    category: "Nail Salon",
    rating: 4.8,
    reviews: 215,
    location: "Brooklyn, NY",
    services: ["Gel Manicure", "Pedicure", "Nail Art"],
    price: "From $45",
    availability: "Next available: Tomorrow",
    initials: "LN",
    color: "bg-rose-100 text-rose-700",
  },
  {
    name: "Serenity Spa & Wellness",
    category: "Spa",
    rating: 5.0,
    reviews: 412,
    location: "SoHo, NY",
    services: ["Deep Tissue", "Facial", "Aromatherapy"],
    price: "From $80",
    availability: "Next available: Today",
    initials: "SS",
    color: "bg-sky-100 text-sky-700",
  },
]

export function MarketplacePreview() {
  return (
    <section id="customers" className="py-20 md:py-28 bg-background">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-widest text-primary">
            Marketplace
          </p>
          <h2 className="mt-3 font-display text-3xl font-bold text-foreground sm:text-4xl text-balance">
            Discover top-rated professionals near you
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
            Browse thousands of verified beauty and wellness providers with real
            reviews and instant booking.
          </p>
        </div>
        <div className="mt-16 grid grid-cols-1 gap-6 md:grid-cols-3">
          {services.map((service) => (
            <div
              key={service.name}
              className="group flex flex-col rounded-2xl border border-border bg-card overflow-hidden transition-all hover:border-primary/30 hover:shadow-lg hover:shadow-primary/5"
            >
              <div className="flex items-center gap-4 p-6 pb-4">
                <div
                  className={`flex h-14 w-14 flex-shrink-0 items-center justify-center rounded-xl ${service.color} font-display text-lg font-bold`}
                >
                  {service.initials}
                </div>
                <div>
                  <h3 className="font-display text-base font-semibold text-foreground">
                    {service.name}
                  </h3>
                  <div className="mt-0.5 flex items-center gap-2">
                    <Badge
                      variant="secondary"
                      className="text-xs font-medium px-2 py-0"
                    >
                      {service.category}
                    </Badge>
                    <div className="flex items-center gap-1">
                      <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
                      <span className="text-xs font-semibold text-foreground">
                        {service.rating}
                      </span>
                      <span className="text-xs text-muted-foreground">
                        ({service.reviews})
                      </span>
                    </div>
                  </div>
                </div>
              </div>
              <div className="flex-1 px-6">
                <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                  <MapPin className="h-3.5 w-3.5" />
                  {service.location}
                </div>
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {service.services.map((s) => (
                    <span
                      key={s}
                      className="rounded-md bg-muted px-2 py-1 text-xs text-muted-foreground"
                    >
                      {s}
                    </span>
                  ))}
                </div>
              </div>
              <div className="flex items-center justify-between border-t border-border p-6 mt-4">
                <div>
                  <p className="text-sm font-semibold text-foreground">
                    {service.price}
                  </p>
                  <div className="flex items-center gap-1 text-xs text-primary">
                    <Clock className="h-3 w-3" />
                    {service.availability}
                  </div>
                </div>
                <Button size="sm" variant="outline">
                  Book Now
                </Button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
