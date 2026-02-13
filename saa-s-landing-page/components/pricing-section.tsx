"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Check } from "lucide-react"
import { Switch } from "@/components/ui/switch"

const plans = [
  {
    name: "Starter",
    description: "Perfect for solo professionals getting started.",
    monthlyPrice: 0,
    yearlyPrice: 0,
    features: [
      "Up to 50 bookings/month",
      "Basic booking page",
      "Email reminders",
      "1 staff member",
      "Standard support",
    ],
    cta: "Get Started Free",
    highlighted: false,
  },
  {
    name: "Professional",
    description: "For established businesses ready to grow.",
    monthlyPrice: 29,
    yearlyPrice: 24,
    features: [
      "Unlimited bookings",
      "Custom booking page",
      "SMS & email reminders",
      "Up to 5 staff members",
      "Integrated payments",
      "Client management",
      "Analytics dashboard",
      "Priority support",
    ],
    cta: "Start Free Trial",
    highlighted: true,
    badge: "Most Popular",
  },
  {
    name: "Business",
    description: "For multi-location businesses and teams.",
    monthlyPrice: 79,
    yearlyPrice: 66,
    features: [
      "Everything in Professional",
      "Unlimited staff members",
      "Multi-location support",
      "Advanced analytics",
      "API access",
      "Custom integrations",
      "Dedicated account manager",
      "White-label options",
    ],
    cta: "Contact Sales",
    highlighted: false,
  },
]

export function PricingSection() {
  const [yearly, setYearly] = useState(false)

  return (
    <section id="pricing" className="py-20 md:py-28 bg-muted/30">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-widest text-primary">
            Pricing
          </p>
          <h2 className="mt-3 font-display text-3xl font-bold text-foreground sm:text-4xl text-balance">
            Simple, transparent pricing
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
            Start free and upgrade as you grow. No hidden fees, no commission on
            your earnings.
          </p>
          <div className="mt-8 flex items-center justify-center gap-3">
            <span
              className={`text-sm font-medium ${!yearly ? "text-foreground" : "text-muted-foreground"}`}
            >
              Monthly
            </span>
            <Switch checked={yearly} onCheckedChange={setYearly} />
            <span
              className={`text-sm font-medium ${yearly ? "text-foreground" : "text-muted-foreground"}`}
            >
              Yearly
            </span>
            {yearly && (
              <Badge
                variant="secondary"
                className="border-primary/20 bg-primary/5 text-primary text-xs"
              >
                Save 20%
              </Badge>
            )}
          </div>
        </div>
        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
          {plans.map((plan) => (
            <div
              key={plan.name}
              className={`relative flex flex-col rounded-2xl border p-8 ${
                plan.highlighted
                  ? "border-primary bg-card shadow-xl shadow-primary/10"
                  : "border-border bg-card"
              }`}
            >
              {plan.badge && (
                <Badge className="absolute -top-3 left-8 bg-primary text-primary-foreground">
                  {plan.badge}
                </Badge>
              )}
              <h3 className="font-display text-xl font-bold text-foreground">
                {plan.name}
              </h3>
              <p className="mt-1 text-sm text-muted-foreground">
                {plan.description}
              </p>
              <div className="mt-6">
                <span className="font-display text-4xl font-bold text-foreground">
                  ${yearly ? plan.yearlyPrice : plan.monthlyPrice}
                </span>
                <span className="text-sm text-muted-foreground">/month</span>
              </div>
              <ul className="mt-8 flex-1 space-y-3">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-2.5">
                    <Check className="mt-0.5 h-4 w-4 flex-shrink-0 text-primary" />
                    <span className="text-sm text-foreground">{feature}</span>
                  </li>
                ))}
              </ul>
              <Button
                className="mt-8 w-full"
                variant={plan.highlighted ? "default" : "outline"}
              >
                {plan.cta}
              </Button>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
