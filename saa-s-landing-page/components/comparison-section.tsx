import { Check, X, Minus } from "lucide-react"

const comparisonData = [
  {
    feature: "24/7 Online Booking",
    manual: false,
    competitors: true,
    glowbook: true,
  },
  {
    feature: "Built-in Marketplace",
    manual: false,
    competitors: false,
    glowbook: true,
  },
  {
    feature: "Automated Reminders",
    manual: false,
    competitors: true,
    glowbook: true,
  },
  {
    feature: "Integrated Payments",
    manual: false,
    competitors: "partial",
    glowbook: true,
  },
  {
    feature: "Client Analytics",
    manual: false,
    competitors: "partial",
    glowbook: true,
  },
  {
    feature: "No Commission Fees",
    manual: true,
    competitors: false,
    glowbook: true,
  },
  {
    feature: "Multi-Staff Support",
    manual: false,
    competitors: true,
    glowbook: true,
  },
  {
    feature: "Custom Booking Page",
    manual: false,
    competitors: "partial",
    glowbook: true,
  },
]

function StatusIcon({ status }: { status: boolean | string }) {
  if (status === true)
    return (
      <div className="flex h-6 w-6 items-center justify-center rounded-full bg-primary/10">
        <Check className="h-4 w-4 text-primary" />
      </div>
    )
  if (status === "partial")
    return (
      <div className="flex h-6 w-6 items-center justify-center rounded-full bg-amber-100">
        <Minus className="h-4 w-4 text-amber-600" />
      </div>
    )
  return (
    <div className="flex h-6 w-6 items-center justify-center rounded-full bg-destructive/10">
      <X className="h-4 w-4 text-destructive" />
    </div>
  )
}

export function ComparisonSection() {
  return (
    <section className="py-20 md:py-28 bg-background">
      <div className="mx-auto max-w-4xl px-6">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-widest text-primary">
            Comparison
          </p>
          <h2 className="mt-3 font-display text-3xl font-bold text-foreground sm:text-4xl text-balance">
            See how Glowbook stacks up
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
            Stop managing bookings manually. Switch to the platform built for
            beauty professionals.
          </p>
        </div>
        <div className="mt-16 overflow-hidden rounded-2xl border border-border">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="border-b border-border bg-muted/50">
                  <th className="px-6 py-4 font-medium text-muted-foreground">
                    Feature
                  </th>
                  <th className="px-6 py-4 text-center font-medium text-muted-foreground">
                    Manual Booking
                  </th>
                  <th className="px-6 py-4 text-center font-medium text-muted-foreground">
                    Competitors
                  </th>
                  <th className="px-6 py-4 text-center font-medium text-primary">
                    <span className="font-bold">Glowbook</span>
                  </th>
                </tr>
              </thead>
              <tbody>
                {comparisonData.map((row, i) => (
                  <tr
                    key={row.feature}
                    className={
                      i < comparisonData.length - 1
                        ? "border-b border-border"
                        : ""
                    }
                  >
                    <td className="px-6 py-4 font-medium text-foreground">
                      {row.feature}
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex justify-center">
                        <StatusIcon status={row.manual} />
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex justify-center">
                        <StatusIcon status={row.competitors} />
                      </div>
                    </td>
                    <td className="px-6 py-4 bg-primary/[0.03]">
                      <div className="flex justify-center">
                        <StatusIcon status={row.glowbook} />
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  )
}
